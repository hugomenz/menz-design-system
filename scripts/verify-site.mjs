import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';

const root = 'dist/studio/browser';
const site = 'https://hugomenz.github.io/menz-design-system/';
const languages = ['en', 'de', 'es'];
const keys = [
  '',
  'foundations',
  'components',
  'playground',
  'docs',
  'changelog',
  ...[
    'chat',
    'composer',
    'activity',
    'tool-approval',
    'voice',
    'image',
    'sources',
    'button',
    'badge',
  ].map((slug) => 'components/' + slug),
];
const articles = [
  'ai-components-are-state-machines',
  'angular-component-contracts',
  'motion-with-a-purpose',
];
const legacy = ['about', 'blog', ...articles.map((slug) => 'blog/' + slug)];
const routePath = (key, lang) =>
  (key === 'docs' || key === 'changelog' ? [key, lang] : [lang === 'en' ? '' : lang, key])
    .filter(Boolean)
    .join('/');
const routeUrl = (route) => site + (route ? route + '/' : '');
const routes = [];

function openIndex(route) {
  return new JSDOM(fs.readFileSync(path.join(root, route, 'index.html'), 'utf8'), {
    url: routeUrl(route),
  }).window;
}

function verifyPage(document, route) {
  assert.equal(document.querySelectorAll('main h1').length, 1, route + ' primary heading');
  assert.equal(
    document.querySelector('link[rel="canonical"]')?.href,
    routeUrl(route),
    route + ' canonical',
  );
  assert.ok(document.querySelector('meta[name="description"]')?.content, route + ' description');
  assert.doesNotMatch(
    document.querySelector('main').textContent,
    /Hello, studio/,
    route + ' starter content',
  );
  for (const element of document.querySelectorAll('[href], [src]')) {
    const url = element.getAttribute('href') ?? element.getAttribute('src');
    assert.doesNotMatch(
      url,
      /^https?:\/\/(?:localhost|127\.0\.0\.1|\[::1\])(?=[:/]|$)/i,
      route + ' local URL',
    );
  }
}

for (const lang of languages) {
  for (const key of keys) {
    const route = routePath(key, lang);
    routes.push(route);
    const window = openIndex(route);
    const { document } = window;
    verifyPage(document, route);
    assert.equal(document.documentElement.lang, lang, route + ' language');

    const schema = JSON.parse(document.getElementById('page-structured-data').textContent);
    assert.equal(schema.inLanguage, lang, route + ' structured data language');
    assert.equal(schema.url, routeUrl(route), route + ' structured data URL');

    for (const other of [...languages, 'x-default']) {
      const expected = routeUrl(routePath(key, other === 'x-default' ? 'en' : other));
      assert.equal(
        document.querySelector(`[rel="alternate"][hreflang="${other}"]`)?.href,
        expected,
        route + ' alternate',
      );
    }

    const renderedHeader = document.querySelector('.site-header');
    assert.ok(
      renderedHeader?.querySelector(`a[href$="/docs/${lang}"]`),
      route + ' prerendered navigation',
    );
    if (key === '' || key === 'playground') {
      assert.ok(
        document.querySelector('main studio-demo mz-prompt-composer textarea'),
        route + ' rendered demo',
      );
      assert.equal(document.querySelector('main iframe'), null, route + ' embedded Angular demo');
    }
    if (key === '' || key === 'docs')
      assert.ok(document.getElementById('demo'), route + ' legacy demo anchor');
    if (key.startsWith('components/')) {
      for (const id of ['preview', 'usage', 'api', 'accessibility']) {
        assert.ok(document.getElementById(id)?.textContent.trim(), route + ' ' + id);
      }
      assert.ok(document.querySelector('#preview studio-component-preview'));
      assert.ok(document.querySelector('#usage pre code')?.textContent.includes('@hugomenz/'));
      assert.ok(document.querySelector('#api table tbody tr'));
    }
    window.close();
  }
}

for (const route of legacy) {
  routes.push(route);
  const window = openIndex(route);
  verifyPage(window.document, route);
  window.close();
}
const redirect = openIndex('getting-started');
assert.match(redirect.document.querySelector('[http-equiv="refresh"]').content, /\/docs\/en/);
redirect.close();

fs.writeFileSync(
  path.join(root, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    routes.map((route) => `  <url><loc>${routeUrl(route)}</loc></url>`).join('\n') +
    '\n</urlset>\n',
);
fs.writeFileSync(
  path.join(root, 'robots.txt'),
  `User-agent: *\nAllow: /\nSitemap: ${site}sitemap.xml\n`,
);
fs.writeFileSync(
  path.join(root, '404.html'),
  '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Page not found | Menz UI</title><style>body{background:#fafbf8;color:#17221c;font:20px/1.6 system-ui;max-width:700px;padding:12vh 24px;margin:auto}a{color:#245139}h1{font-size:clamp(32px,8vw,48px)}</style><main><h1>Page not found</h1><a href="/menz-design-system/">Return to Menz UI</a></main></html>',
);
console.log(`Verified ${routes.length} prerendered pages; wrote sitemap, robots and 404.`);
