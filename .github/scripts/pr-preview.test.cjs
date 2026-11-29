const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const {
  plan,
  current,
  reconcile,
  updateComment,
  prepareAssets,
  hostingConfig,
} = require('./pr-preview.cjs');

const sha = 'a'.repeat(40);
const marker = '<!-- menz-pr-preview -->';
const number = 123;
const baseRepo = { id: 12, default_branch: 'main' };
const base = { repo: baseRepo, ref: 'main' };
const head = { sha, ref: 'feature', repo: { id: 43 } };

function fixture() {
  const pr = {
    number,
    state: 'open',
    labels: [{ name: 'deploy-preview' }],
    head: { ...head },
    base,
  };
  const context = {
    eventName: 'workflow_run',
    repo: { owner: 'hugomenz', repo: 'menz-design-system' },
    payload: {
      repository: baseRepo,
      workflow_run: {
        id: 32,
        repository: baseRepo,
        head_repository: head.repo,
        head_branch: head.ref,
        head_sha: sha,
        event: 'pull_request',
        conclusion: 'success',
        path: '.github/workflows/ci.yml',
        run_attempt: 2,
        pull_requests: [],
      },
    },
  };
  const artifacts = [{ id: 55, name: 'studio-preview-pr-123-attempt-2' }];
  const comments = [];
  const writes = [];
  const listArtifacts = async () => artifacts;
  const listComments = async () => comments;
  const github = {
    paginate: (method, args) => method(args),
    rest: {
      actions: { listWorkflowRunArtifacts: listArtifacts },
      pulls: {
        async get({ pull_number }) {
          assert.equal(pull_number, pr.number);
          return { data: pr };
        },
      },
      issues: {
        listComments,
        async createComment(payload) {
          const id = comments.length + 1;
          comments.push({ id, body: payload.body, user: { login: 'github-actions[bot]' } });
          writes.push({ action: 'create', id });
        },
        async updateComment({ comment_id, body }) {
          comments.find(({ id }) => id === comment_id).body = body;
          writes.push({ action: 'update', id: comment_id });
        },
      },
    },
  };
  return { github, context, pr, artifacts, comments, writes };
}

test('accepts an opted-in fork artifact and skips a stale commit', async () => {
  const { github, context, pr } = fixture();
  const preview = await plan(github, context);
  assert.deepEqual(preview, {
    action: 'deploy',
    number,
    artifact: 55,
    sha,
    repository: 43,
    branch: 'feature',
  });
  assert.equal(await current(github, context, preview), 'deploy');
  pr.head.sha = 'b'.repeat(40);
  assert.equal(await plan(github, context), undefined);
  assert.equal(await current(github, context, preview), 'skip');
});

test('skips unlabeled, closed, and unrelated pull requests', async () => {
  const cases = [
    (pr) => {
      pr.labels = [{ name: 'documentation' }];
    },
    (pr) => {
      pr.state = 'closed';
    },
    (pr) => {
      pr.head.ref = 'another-pr';
    },
    (pr) => {
      pr.head.repo = { id: 99 };
    },
    (pr) => {
      pr.base = { ...base, ref: 'another-base' };
    },
  ];
  for (const change of cases) {
    const { github, context, pr } = fixture();
    change(pr);
    assert.equal(await plan(github, context), undefined);
  }
});

test('rejects another workflow, a different linked PR, and an ambiguous artifact', async () => {
  for (const change of [
    ({ context }) => {
      context.payload.workflow_run.path = '.github/workflows/unrelated.yml';
    },
    ({ context }) => {
      context.payload.workflow_run.pull_requests = [{ number: 999 }];
    },
    ({ artifacts }) => {
      artifacts.push({ id: 76, name: 'studio-preview-pr-456-attempt-2' });
    },
    ({ artifacts }) => {
      artifacts[0].name = 'studio-preview-pr-123-attempt-1';
    },
  ]) {
    const input = fixture();
    change(input);
    assert.equal(await plan(input.github, input.context), undefined);
  }
});

test('cleanup follows unlabel and close and stops if the preview is requested again', async () => {
  const { github, context, pr } = fixture();
  context.eventName = 'pull_request_target';
  context.payload.pull_request = pr;
  context.payload.action = 'unlabeled';
  context.payload.label = { name: 'documentation' };
  assert.equal(await plan(github, context), undefined);
  context.payload.label = { name: 'deploy-preview' };
  pr.labels = [];
  const preview = await plan(github, context);
  assert.deepEqual(preview, { action: 'remove', number });
  assert.equal(await current(github, context, preview), 'remove');
  pr.labels = [{ name: 'deploy-preview' }];
  assert.equal(await current(github, context, preview), 'skip');
  context.payload.action = 'closed';
  pr.state = 'closed';
  assert.deepEqual(await plan(github, context), preview);
  assert.equal(await current(github, context, preview), 'remove');
});

test('creates one bot comment, updates it and removes its stale URL', async () => {
  const { github, context, comments, writes } = fixture();
  const preview = { number, sha };
  const url = 'https://menz-design-system-preview-pr-123.account.workers.dev/menz-design-system/';
  comments.push({ id: 1, user: { login: 'octocat' }, body: marker + '\nKeep this comment.' });
  await updateComment(github, context, preview);
  assert.deepEqual(writes, []);
  await updateComment(github, context, preview, url);
  assert.match(comments[1].body, /Storybook/);
  await updateComment(github, context, { ...preview, sha: 'b'.repeat(40) }, url);
  await updateComment(github, context, preview);
  await updateComment(github, context, preview);
  assert.deepEqual(writes, [
    { action: 'create', id: 2 },
    { action: 'update', id: 2 },
    { action: 'update', id: 2 },
  ]);
  assert.equal(comments[1].body, marker + '\nPreview removed.');
  assert.match(comments[0].body, /Keep this comment/);
});

test('stages the unchanged Pages base path as static assets and rejects symlinks', (t) => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'menz-preview-'));
  t.after(() => fs.rmSync(temp, { recursive: true, force: true }));
  const site = path.join(temp, 'assets/menz-design-system');
  fs.mkdirSync(path.join(site, 'storybook'), { recursive: true });
  fs.writeFileSync(path.join(site, 'index.html'), 'Studio');
  fs.writeFileSync(path.join(site, 'storybook/index.html'), 'Storybook');
  const link = path.join(site, 'linked-test.txt');
  fs.symlinkSync(path.join(site, 'index.html'), link);
  assert.throws(() => prepareAssets(temp, 'preview-pr-123', sha), /regular files/);
  fs.unlinkSync(link);
  const config = JSON.parse(fs.readFileSync(prepareAssets(temp, 'preview-pr-123', sha), 'utf8'));
  assert.equal(config.name, 'preview-pr-123');
  assert.equal(config.main, undefined);
  assert.equal(config.preview_urls, false);
  assert.match(
    fs.readFileSync(path.join(temp, 'assets/_headers'), 'utf8'),
    /X-Robots-Tag: noindex/,
  );
  assert.equal(fs.readFileSync(path.join(site, 'preview-commit.txt'), 'utf8').trim(), sha);
});

test('targets a separate Worker for each PR and requires credentials', () => {
  const env = { CLOUDFLARE_ACCOUNT_ID: 'a'.repeat(32), CLOUDFLARE_API_TOKEN: 'stub' };
  assert.notEqual(hostingConfig(123, env).worker, hostingConfig(124, env).worker);
  assert.throws(() => hostingConfig(123, {}), /Configure/);
  assert.throws(() => hostingConfig(0, env), /Invalid pull request/);
});

test('cleanup deletes only the PR Worker and treats a missing Worker as removed', async (t) => {
  const { github, context, pr, comments, writes } = fixture();
  const previous = {
    id: 1,
    user: { login: 'github-actions[bot]' },
    body: marker + '\n[Open Studio preview](https://example.test/)',
  };
  comments.push(previous);
  pr.labels = [];
  let status = 204;
  t.mock.method(global, 'fetch', async (url, options) => {
    assert.equal(
      url,
      'https://api.cloudflare.com/client/v4/accounts/' +
        'a'.repeat(32) +
        '/workers/scripts/menz-design-system-preview-pr-123',
    );
    assert.equal(options.method, 'DELETE');
    return new Response(null, { status });
  });
  const before = {
    CLOUDFLARE_ACCOUNT_ID: process.env.CLOUDFLARE_ACCOUNT_ID,
    CLOUDFLARE_API_TOKEN: process.env.CLOUDFLARE_API_TOKEN,
  };
  t.after(() => {
    for (const [key, value] of Object.entries(before)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });
  Object.assign(process.env, {
    CLOUDFLARE_ACCOUNT_ID: 'a'.repeat(32),
    CLOUDFLARE_API_TOKEN: 'stub',
  });
  await reconcile(github, context, { action: 'remove', number }, console);
  assert.equal(previous.body, marker + '\nPreview removed.');
  status = 404;
  await reconcile(github, context, { action: 'remove', number }, console);
  assert.deepEqual(writes, [{ action: 'update', id: 1 }]);
});
