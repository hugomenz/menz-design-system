import type { CatalogEntry, ComponentSlug } from '../../../../docs/catalog';
import type { DocLocale } from '../../../../docs/content';
import { demoCopy } from './demo-copy';
import { siteCopy } from './site-copy';

export const sampleImage = 'sample-art.svg';
export const toolId = 'DEMO-42';
export const toolPayload = JSON.stringify(
  {
    tool: 'tickets.update',
    ticketId: toolId,
    changes: { priority: 'normal' },
  },
  null,
  2,
);

const examples = {
  chat: {
    template: '<mz-chat-message locale="{locale}" [message]="message" />',
    classBody: '  readonly message: ChatMessage = { id: "1", role: "assistant", text: {hello} };',
    types: 'ChatMessage',
  },
  composer: {
    template:
      '<mz-prompt-composer\n  locale="{locale}"\n  [busy]="busy()"\n  (submitted)="send($event)"\n  (cancelled)="busy.set(false)"\n/>\n<p role="status">{{ lastPrompt() }}</p>',
    classBody:
      '  readonly busy = signal(false);\n  readonly lastPrompt = signal("");\n\n  send(prompt: string) {\n    this.lastPrompt.set(prompt);\n    this.busy.set(true);\n  }',
  },
  activity: {
    template:
      '<mz-activity\n  locale="{locale}"\n  [state]="state()"\n  [error]="error"\n  (retried)="state.set(\'idle\')"\n/>',
    classBody: '  readonly state = signal<RunState>("error");\n  readonly error = {error};',
    types: 'RunState',
  },
  'tool-approval': {
    template:
      '<mz-tool-approval\n  locale="{locale}"\n  actionId="DEMO-42"\n  [payload]="payload"\n  [state]="state()"\n  (decided)="state.set($event.decision)"\n/>',
    classBody:
      '  readonly state = signal<ApprovalState>("pending");\n  readonly payload = \'{"ticketId":"DEMO-42","priority":"normal"}\';',
    types: 'ApprovalState',
  },
  voice: {
    template:
      '<mz-voice-panel\n  locale="{locale}"\n  [state]="state()"\n  [transcript]="state() === \'complete\' ? transcript : \'\'"\n  (started)="state.set(\'listening\')"\n  (stopped)="state.set(\'complete\')"\n/>',
    classBody:
      '  readonly state = signal<VoiceState>("idle");\n  readonly transcript = {transcript};',
    types: 'VoiceState',
  },
  image: {
    template:
      '<mz-image-result\n  locale="{locale}"\n  [state]="state()"\n  src="sample-art.svg"\n  [alt]="alt"\n  (retried)="state.set(\'complete\')"\n/>',
    classBody: '  readonly state = signal<ImageState>("error");\n  readonly alt = {imageAlt};',
    types: 'ImageState',
  },
  sources: {
    template: '<mz-sources locale="{locale}" [sources]="references" />',
    classBody:
      '  readonly references: readonly SourceReference[] = [\n    { title: {source}, url: "https://angular.dev/guide/components/inputs" },\n  ];',
    types: 'SourceReference',
  },
  button: {
    template:
      '<button mzButton type="button" (click)="saved.set(true)">{submit}</button>\n<p role="status">{{ saved() ? savedLabel : "" }}</p>',
    classBody: '  readonly saved = signal(false);\n  readonly savedLabel = {saved};',
  },
  badge: {
    template: '<mz-badge tone="warning">{badge}</mz-badge>',
    classBody: '',
  },
} satisfies Record<ComponentSlug, { template: string; classBody: string; types?: string }>;

export function componentExample(entry: CatalogEntry, locale: DocLocale) {
  const example = examples[entry.slug];
  const template = example.template
    .replace('{locale}', locale)
    .replace('{submit}', siteCopy[locale].submit)
    .replace('{badge}', siteCopy[locale].badge);
  const values = { ...demoCopy[locale], saved: siteCopy[locale].saved };
  const classBody = example.classBody.replace(
    /\{(hello|error|transcript|source|imageAlt|saved)\}/g,
    (_, key: 'hello' | 'error' | 'transcript' | 'source' | 'imageAlt' | 'saved') =>
      JSON.stringify(values[key]),
  );
  const types = 'types' in example ? ', type ' + example.types : '';
  const core = classBody.includes('signal') ? 'Component, signal' : 'Component';
  return [
    `import { ${core} } from '@angular/core';`,
    `import { ${entry.symbol}${types} } from '@hugomenz/${entry.package}';`,
    '',
    '@Component({',
    "  selector: 'app-example',",
    `  imports: [${entry.symbol}],`,
    '  template: `',
    ...template.split('\n').map((line) => '    ' + line),
    '  `,',
    '})',
    'export class Example {' + (classBody ? '\n' + classBody + '\n' : '') + '}',
  ].join('\n');
}
