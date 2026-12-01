import fs from 'node:fs';
import path from 'node:path';
const studio = 'dist/studio/browser';
const storybook = 'dist/storybook';
const titles = {
  en: 'Install and integrate Menz UI',
  de: 'Menz UI installieren und integrieren',
  es: 'Instalar e integrar Menz UI',
};
for (const lang of ['en', 'de', 'es']) {
  for (const section of ['docs', 'changelog']) {
    const html = fs.readFileSync(path.join(studio, section, lang, 'index.html'), 'utf8');
    const canonical = `https://hugomenz.github.io/menz-design-system/${section}/${lang}/`;
    if (!html.includes(`lang="${lang}"`) || !html.includes(canonical))
      throw Error(`Language/canonical missing: ${section}/${lang}`);
    for (const other of ['en', 'de', 'es', 'x-default'])
      if (!html.includes(`hreflang="${other}"`)) throw Error(`Missing alternate ${other}`);
    if (section === 'docs' && !html.includes(titles[lang]))
      throw Error(`Untranslated content: ${lang}`);
    if (!html.includes(`globals=locale:${lang}`))
      throw Error(`Storybook language link missing: ${lang}`);
  }
}
for (const file of ['index.html', 'iframe.html', 'index.json'])
  if (!fs.existsSync(path.join(storybook, file))) throw Error(`Missing Storybook ${file}`);
const index = JSON.parse(fs.readFileSync(path.join(storybook, 'index.json'), 'utf8'));
const required = [
  'documentation-guide--overview',
  'documentation-guide--changelog',
  'ai-ui-chat-message--assistant',
  'ai-ui-prompt-composer--ready',
  'ai-ui-response-activity--error',
  'ai-ui-tool-approval--rejected',
  'ai-ui-voice-panel--permission-denied',
  'ai-ui-image-result--unsafe-url',
  'ai-ui-source-references--safe-and-unsupported',
  'foundations-buttons-and-badges--native-controls',
];
for (const id of required) if (!index.entries[id]) throw Error(`Missing story: ${id}`);
fs.cpSync(storybook, path.join(studio, 'storybook'), { recursive: true });
const count = Object.values(index.entries).filter((entry) => entry.type === 'story').length;
console.log(
  `Verified 6 localized routes and ${count} stories; assembled Studio + Storybook Pages artifact.`,
);
