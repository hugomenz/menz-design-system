import assert from 'node:assert/strict';
import { once } from 'node:events';
import { resolve } from 'node:path';
import express from 'express';
import { chromium } from 'playwright';

const app = express();
app.use('/menz-design-system', express.static(resolve('dist/studio/browser')));
const server = app.listen(0, '127.0.0.1');
await once(server, 'listening');
const base = `http://127.0.0.1:${server.address().port}/menz-design-system/`;
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env['CHROMIUM_PATH'] });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    colorScheme: 'light',
    reducedMotion: 'reduce',
    permissions: ['clipboard-read', 'clipboard-write'],
  });
  const page = await context.newPage();
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  const button = (name) => page.getByRole('button', { name, exact: true });
  const text = (label) => page.getByText(label, { exact: true });
  const heading = (name) => page.getByRole('heading', { name, level: 1 });
  const checkFocus = (selector) =>
    page.waitForFunction((value) => document.activeElement.matches(value), selector);
  const go = async (path) => {
    const response = await page.goto(base + path);
    assert.equal(response?.status(), 200, path);
  };

  await go('');
  await heading('Angular components').waitFor();
  await page.keyboard.press('Tab');
  await checkFocus('.skip-link');
  await page.keyboard.press('Enter');
  await checkFocus('#main');
  await page.getByRole('link', { name: 'Browse components' }).click();
  await heading('Components').waitFor();
  await checkFocus('#main');

  const search = page.getByRole('searchbox', { name: 'Filter components' });
  await search.fill('mz-prompt');
  await text('Components found: 1').waitFor();
  await search.fill('xyzxyzxyz');
  await text('No matching components.').waitFor();
  await button('Clear').click();
  await text('Components found: 9').waitFor();
  await page.locator('.component-index a').filter({ hasText: 'Prompt composer' }).click();
  await heading('Prompt composer').waitFor();
  await page.getByLabel('Preview variant').selectOption('disabled');
  assert.equal(await page.getByRole('textbox', { name: 'Your message' }).isEnabled(), false);
  await page.getByLabel('Preview variant').selectOption('ready');
  await page.getByRole('textbox', { name: 'Your message' }).fill('Test prompt');
  await button('Send message').click();
  await text('submitted(Test prompt)').waitFor();
  await button('Stop').click();
  await text('cancelled()').waitFor();
  await button('Copy TypeScript').click();
  await text('Copied to clipboard.').waitFor();
  assert.match(
    await page.evaluate(() => navigator.clipboard.readText()),
    /import \{ MzPromptComposer \}/,
  );
  await page.getByRole('link', { name: 'API', exact: true }).click();
  await page.waitForURL((url) => url.hash === '#api');
  assert.ok(await page.getByRole('table', { name: 'Inputs' }).getByText('maxLength').isVisible());

  await page.locator('.language-menu summary').click();
  await page.getByRole('link', { name: 'Deutsch', exact: true }).click();
  await heading('Nachrichteneingabe').waitFor();
  assert.equal(await page.locator('html').getAttribute('lang'), 'de');
  assert.match(page.url(), /\/de\/components\/composer\/?#api$/);
  await page.getByLabel('Designmodus').selectOption('dark');
  await page.reload();
  await heading('Nachrichteneingabe').waitFor();
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
  await page.locator('.language-menu summary').click();
  await page.getByRole('link', { name: 'Español', exact: true }).click();
  await heading('Editor de mensajes').waitFor();
  assert.equal(await page.locator('html').getAttribute('lang'), 'es');
  assert.match(page.url(), /\/es\/components\/composer\/?#api$/);
  await page.getByLabel('Tema', { exact: true }).selectOption('system');

  await go('playground/');
  const message = page.getByRole('textbox', { name: 'Your message' });
  await message.fill('Retain my prompt');
  await message.press('Enter');
  await button('Stop').waitFor();
  await checkFocus('mz-prompt-composer button');
  await page.locator('mz-chat-message').nth(1).waitFor();
  await button('Stop').click();
  await text('Response stopped').waitFor();
  await checkFocus('textarea');
  const partial = await page.locator('mz-chat-message').nth(1).innerText();
  await button('Simulate error').click();
  await text('Demo provider timed out. Your prompt is retained for retry.').waitFor();
  await text('Retain my prompt').waitFor();
  await button('Retry response').click();
  await text('Response complete').waitFor();
  const complete = await page.locator('mz-chat-message').nth(1).innerText();
  assert.ok(complete.length > partial.length);
  await text('Retain my prompt').waitFor();

  await button('Tool approval').click();
  await button('Approve action').click();
  await text('Approval recorded.').last().waitFor();
  await checkFocus('#reset-approval');
  await button('Reset approval').click();
  await button('Reject').click();
  await text('Action rejected.').last().waitFor();

  await button('Voice').click();
  await button('Show permission denied').click();
  await text('Microphone permission denied. You can use text instead.').waitFor();
  await button('Use text instead').click();
  await checkFocus('textarea');
  await button('Voice').click();
  await button('Run voice demo').click();
  await text('Listening').waitFor();
  const voiceBody = page.locator('mz-voice-panel .voice-body');
  assert.equal(
    await voiceBody.evaluate((element) => getComputedStyle(element).animationName),
    'none',
  );
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  assert.notEqual(
    await voiceBody.evaluate((element) => getComputedStyle(element).animationName),
    'none',
  );
  await button('Stop listening').click();
  await text('Processing audio').waitFor();
  const voiceProcessing = page.locator('mz-voice-panel .voice-ring-inner');
  assert.notEqual(
    await voiceProcessing.evaluate((element) => getComputedStyle(element).animationName),
    'none',
  );
  await text('Transcript ready').waitFor();
  await page.emulateMedia({ reducedMotion: 'reduce' });

  await button('Image').click();
  await button('Run image demo').click();
  await text('Creating image…').waitFor();
  const renderScan = page.locator('mz-image-result .render-scan');
  assert.equal(await renderScan.evaluate((element) => getComputedStyle(element).display), 'none');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  assert.notEqual(
    await renderScan.evaluate((element) => getComputedStyle(element).animationName),
    'none',
  );
  await page.emulateMedia({ reducedMotion: 'reduce' });
  assert.equal(await renderScan.evaluate((element) => getComputedStyle(element).display), 'none');
  await button('Simulate error').click();
  await text('Image unavailable. Try again.').waitFor();
  await button('Retry image').click();
  const sample = page.getByRole('img', {
    name: 'Screenshot of support ticket DEMO-42 with a document attached',
  });
  await sample.waitFor();
  await sample.evaluate((element) => element.decode());

  await page.setViewportSize({ width: 320, height: 760 });
  await go('de/components/tool-approval/');
  await heading('Aktionsfreigabe').waitFor();
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
  await page.locator('.mobile-nav summary').press('Enter');
  await page
    .getByRole('navigation', { name: 'Hauptnavigation' })
    .getByRole('link', { name: 'Playground' })
    .click();
  await heading('Playground').waitFor();
  assert.match(page.url(), /\/de\/playground\/?$/);

  await page.setViewportSize({ width: 375, height: 667 });
  await page.emulateMedia({ colorScheme: 'dark' });
  await go('');
  const sampleCode = page.locator('#demo pre code');
  assert.match(await sampleCode.textContent(), /^<mz-prompt-composer/);
  const codeBox = await sampleCode.boundingBox();
  const composerBox = await message.boundingBox();
  assert.ok(codeBox && codeBox.y + 20 < 667, 'Start of the example is in the first viewport');
  assert.ok(composerBox && composerBox.y + composerBox.height < 667, 'Composer is in view');
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 375);
  await button('Copy Angular template').click();
  await text('Copied to clipboard.').waitFor();
  assert.equal(
    (await page.evaluate(() => navigator.clipboard.readText())).replace(/\r\n/g, '\n'),
    (await sampleCode.textContent())?.replace(/\r\n/g, '\n'),
  );

  const background = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const waitForBackground = (color) =>
    page.waitForFunction(
      (expected) => getComputedStyle(document.body).backgroundColor === expected,
      color,
    );
  const systemDark = await background();
  await page.getByLabel('Theme', { exact: true }).selectOption('light');
  await page.waitForFunction(
    (previous) => getComputedStyle(document.body).backgroundColor !== previous,
    systemDark,
  );
  const light = await background();
  await page.reload();
  await waitForBackground(light);
  await page.getByLabel('Theme', { exact: true }).selectOption('system');
  await waitForBackground(systemDark);
  await page.emulateMedia({ colorScheme: 'light' });
  await waitForBackground(light);

  assert.deepEqual(errors, [], 'Unexpected browser errors');
  console.log(
    'Verified Studio keyboard, catalog, clipboard, locale, system theme, playground and mobile layout.',
  );
} finally {
  await browser?.close();
  await new Promise((done) => server.close(done));
}
