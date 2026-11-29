const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { setTimeout: delay } = require('node:timers/promises');

const label = 'deploy-preview';
const marker = '<!-- menz-pr-preview -->';
const basePath = '/menz-design-system/';

function labeled(pr) {
  return pr.labels.some((item) => item.name === label);
}

function eligible(pr, repository) {
  return (
    pr.state === 'open' &&
    pr.base.repo.id === repository.id &&
    pr.base.ref === repository.default_branch &&
    labeled(pr)
  );
}

function pull(github, context, number) {
  return github.rest.pulls.get({ ...context.repo, pull_number: number }).then(({ data }) => data);
}

function matchesHead(pr, preview) {
  return (
    pr.head.sha === preview.sha &&
    pr.head.repo?.id === preview.repository &&
    pr.head.ref === preview.branch
  );
}

async function plan(github, context) {
  const { repository, workflow_run: run } = context.payload;
  if (context.eventName === 'pull_request_target') {
    const pr = context.payload.pull_request;
    if (pr.base.repo.id !== repository.id || pr.base.ref !== repository.default_branch) return;
    if (
      (context.payload.action === 'unlabeled' && context.payload.label?.name === label) ||
      (context.payload.action === 'closed' && labeled(pr))
    ) {
      return { action: 'remove', number: pr.number };
    }
    return;
  }

  if (
    !run ||
    run.repository.id !== repository.id ||
    run.path !== '.github/workflows/ci.yml' ||
    run.event !== 'pull_request' ||
    run.conclusion !== 'success' ||
    !Number.isSafeInteger(run.run_attempt) ||
    !/^[a-f0-9]{40}$/.test(run.head_sha) ||
    !run.head_repository
  )
    return;

  // Fork runs can have an empty pull_requests array. The artifact name identifies a
  // candidate, which must match the head recorded by GitHub and the current labeled PR.
  const pattern = new RegExp(`^studio-preview-pr-([1-9][0-9]*)-attempt-${run.run_attempt}$`);
  const artifacts = await github.paginate(github.rest.actions.listWorkflowRunArtifacts, {
    ...context.repo,
    run_id: run.id,
    per_page: 100,
  });
  const candidates = artifacts.filter((item) => !item.expired && pattern.test(item.name));
  if (candidates.length !== 1) return;
  const [artifact] = candidates;
  const number = Number(artifact.name.match(pattern)[1]);
  if (!Number.isSafeInteger(number) || !Number.isSafeInteger(artifact.id)) return;
  if (run.pull_requests?.length && !run.pull_requests.some((item) => item.number === number))
    return;

  const preview = {
    action: 'deploy',
    number,
    artifact: artifact.id,
    sha: run.head_sha,
    repository: run.head_repository.id,
    branch: run.head_branch,
  };
  const pr = await pull(github, context, number).catch((error) => {
    if (error.status !== 404) throw error;
  });
  if (pr && eligible(pr, repository) && matchesHead(pr, preview)) return preview;
}

async function current(github, context, preview) {
  const pr = await pull(github, context, preview.number);
  if (preview.action === 'remove') return pr.state !== 'open' || !labeled(pr) ? 'remove' : 'skip';
  return eligible(pr, context.payload.repository) && matchesHead(pr, preview) ? 'deploy' : 'skip';
}

async function updateComment(github, context, preview, url) {
  const params = { ...context.repo, issue_number: preview.number };
  const comments = await github.paginate(github.rest.issues.listComments, {
    ...params,
    per_page: 100,
  });
  const previous = comments.find(
    (item) => item.user?.login === 'github-actions[bot]' && item.body?.startsWith(marker + '\n'),
  );
  const body = url
    ? `${marker}\n[Open Studio preview](${url}) · commit \`${preview.sha.slice(0, 7)}\`\n\n[Storybook](${url}storybook/)`
    : `${marker}\nPreview removed.`;
  if (previous) {
    if (previous.body !== body) {
      await github.rest.issues.updateComment({ ...context.repo, comment_id: previous.id, body });
    }
  } else if (url) {
    await github.rest.issues.createComment({ ...params, body });
  }
}

function hostingConfig(number, env = process.env) {
  const account = env.CLOUDFLARE_ACCOUNT_ID;
  const token = env.CLOUDFLARE_API_TOKEN;
  if (!account || !/^[a-f0-9]{32}$/i.test(account) || !token) {
    throw new Error(
      'Configure CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN in the pr-preview environment.',
    );
  }
  if (!Number.isSafeInteger(number) || number < 1) throw new Error('Invalid pull request number.');
  return { account, token, worker: `menz-design-system-preview-pr-${number}` };
}

async function cloudflare(config, endpoint, method = 'GET') {
  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${config.account}/workers/${endpoint}`,
    {
      method,
      headers: { Authorization: `Bearer ${config.token}` },
      signal: AbortSignal.timeout(15000),
    },
  );
  if (method === 'DELETE' && (response.ok || response.status === 404)) return;
  const result = response.ok ? await response.json() : null;
  if (!result?.success) {
    throw new Error(`Cloudflare ${method} failed (HTTP ${response.status}).`);
  }
  return result.result;
}

function prepareAssets(directory, worker, sha) {
  const assets = path.join(directory, 'assets');
  const site = path.join(assets, 'menz-design-system');
  if (
    !fs.lstatSync(site).isDirectory() ||
    fs
      .readdirSync(site, { recursive: true, withFileTypes: true })
      .some((entry) => !entry.isFile() && !entry.isDirectory())
  ) {
    throw new Error('The build artifact must contain regular files and directories.');
  }
  if (
    !fs.statSync(path.join(site, 'index.html')).isFile() ||
    !fs.statSync(path.join(site, 'storybook/index.html')).isFile()
  ) {
    throw new Error('The build artifact is missing Studio or Storybook.');
  }
  fs.writeFileSync(
    path.join(assets, '_headers'),
    '/*\n  X-Robots-Tag: noindex, nofollow\n' +
      `${basePath}preview-commit.txt\n  Cache-Control: no-store\n`,
    { flag: 'wx' },
  );
  fs.writeFileSync(path.join(assets, '_redirects'), `/ ${basePath} 302\n`, { flag: 'wx' });
  fs.writeFileSync(path.join(site, 'preview-commit.txt'), sha + '\n', { flag: 'wx' });
  const file = path.join(directory, 'wrangler.json');
  // The upload directory is data. Use only the configuration generated here.
  fs.writeFileSync(
    file,
    JSON.stringify({
      name: worker,
      compatibility_date: '2026-11-29',
      workers_dev: true,
      preview_urls: false,
      assets: { directory: './assets', not_found_handling: '404-page' },
    }),
    { flag: 'wx' },
  );
  return file;
}

async function publish(config, sha) {
  const { subdomain } = await cloudflare(config, 'subdomain');
  if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(subdomain ?? '')) {
    throw new Error('Set up a workers.dev subdomain in the Cloudflare account.');
  }

  const temp = process.env.RUNNER_TEMP;
  const directory = path.join(temp, 'pr-preview');
  const file = prepareAssets(directory, config.worker, sha);
  execFileSync(
    path.join(temp, 'preview-cli/node_modules/.bin/wrangler'),
    ['deploy', '--config', file],
    {
      cwd: directory,
      stdio: 'inherit',
      env: {
        PATH: process.env.PATH,
        HOME: process.env.HOME,
        CI: 'true',
        CLOUDFLARE_ACCOUNT_ID: config.account,
        CLOUDFLARE_API_TOKEN: config.token,
        WRANGLER_SEND_METRICS: 'false',
      },
    },
  );

  const url = `https://${config.worker}.${subdomain}.workers.dev${basePath}`;
  for (let attempt = 0; attempt < 8; attempt++) {
    if (attempt) await delay(5000);
    const response = await fetch(url + 'preview-commit.txt', {
      redirect: 'error',
      signal: AbortSignal.timeout(5000),
    }).catch(() => null);
    if (response?.ok && (await response.text()).trim() === sha) return url;
  }
  throw new Error('The preview URL did not serve the expected commit.');
}

async function reconcile(github, context, preview, core) {
  // Check again after waiting for the PR's hosting lock and after downloading the artifact.
  const operation = await current(github, context, preview);
  if (operation === 'skip') {
    core.info('The pull request has changed. Skipping this operation.');
    return;
  }
  const config = hostingConfig(preview.number);
  if (operation === 'remove') {
    await cloudflare(config, `scripts/${config.worker}`, 'DELETE');
    if ((await current(github, context, preview)) === 'remove') {
      await updateComment(github, context, preview);
    }
    return;
  }
  const url = await publish(config, preview.sha);
  if ((await current(github, context, preview)) === 'deploy') {
    await updateComment(github, context, preview, url);
  }
}

module.exports = { plan, current, reconcile, updateComment, prepareAssets, hostingConfig };
