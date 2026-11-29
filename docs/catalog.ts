import type { DocLocale } from './content';

type Translation = readonly [en: string, de: string, es: string];
export const translate = (text: Translation, locale: DocLocale) =>
  text[locale === 'en' ? 0 : locale === 'de' ? 1 : 2];

interface ApiMember {
  name: string;
  type: string;
  defaultValue?: string;
}

interface ComponentReference {
  slug: string;
  selector: string;
  symbol: string;
  source: string;
  story: string;
  options: string[];
  inputs: ApiMember[];
  outputs?: ApiMember[];
}

const localeInput: ApiMember = { name: 'locale', type: 'AiUiLocale', defaultValue: "'en'" };

export const aiComponents = [
  {
    slug: 'chat',
    selector: 'mz-chat-message',
    symbol: 'MzChatMessage',
    source: 'message.ts',
    story: 'ai-ui-chat-message--assistant',
    options: ['assistant', 'user', 'plainText'],
    inputs: [
      { name: 'message', type: 'ChatMessage' },
      { name: 'assistantName', type: 'string', defaultValue: 'undefined' },
    ],
  },
  {
    slug: 'composer',
    selector: 'mz-prompt-composer',
    symbol: 'MzPromptComposer',
    source: 'composer.ts',
    story: 'ai-ui-prompt-composer--ready',
    options: ['ready', 'busy', 'disabled'],
    inputs: [
      { name: 'label', type: 'string', defaultValue: 'undefined' },
      { name: 'placeholder', type: 'string', defaultValue: 'undefined' },
      { name: 'busy', type: 'boolean', defaultValue: 'false' },
      { name: 'disabled', type: 'boolean', defaultValue: 'false' },
      { name: 'maxLength', type: 'number', defaultValue: '4000' },
    ],
    outputs: [
      { name: 'submitted', type: 'string' },
      { name: 'cancelled', type: 'void' },
    ],
  },
  {
    slug: 'activity',
    selector: 'mz-activity',
    symbol: 'MzActivity',
    source: 'activity.ts',
    story: 'ai-ui-response-activity--streaming',
    options: ['idle', 'streaming', 'cancelled', 'error', 'complete'],
    inputs: [
      { name: 'state', type: 'RunState', defaultValue: "'idle'" },
      { name: 'error', type: 'string', defaultValue: 'undefined' },
    ],
    outputs: [{ name: 'retried', type: 'void' }],
  },
  {
    slug: 'tool-approval',
    selector: 'mz-tool-approval',
    symbol: 'MzToolApproval',
    source: 'tool-approval.ts',
    story: 'ai-ui-tool-approval--pending',
    options: ['pending', 'approved', 'rejected'],
    inputs: [
      { name: 'actionId', type: 'string' },
      { name: 'state', type: 'ApprovalState', defaultValue: "'pending'" },
      { name: 'title', type: 'string', defaultValue: 'undefined' },
      { name: 'description', type: 'string', defaultValue: 'undefined' },
      { name: 'payload', type: 'string', defaultValue: "'{}'" },
      { name: 'notice', type: 'string', defaultValue: 'undefined' },
    ],
    outputs: [{ name: 'decided', type: 'ToolDecision' }],
  },
  {
    slug: 'voice',
    selector: 'mz-voice-panel',
    symbol: 'MzVoicePanel',
    source: 'voice-panel.ts',
    story: 'ai-ui-voice-panel--permission-denied',
    options: ['idle', 'listening', 'processing', 'complete', 'denied', 'error'],
    inputs: [
      { name: 'state', type: 'VoiceState', defaultValue: "'idle'" },
      { name: 'transcript', type: 'string', defaultValue: "''" },
      { name: 'startLabel', type: 'string', defaultValue: 'undefined' },
    ],
    outputs: [
      { name: 'started', type: 'void' },
      { name: 'stopped', type: 'void' },
    ],
  },
  {
    slug: 'image',
    selector: 'mz-image-result',
    symbol: 'MzImageResult',
    source: 'image-result.ts',
    story: 'ai-ui-image-result--complete',
    options: ['complete', 'idle', 'generating', 'error'],
    inputs: [
      { name: 'state', type: 'ImageState', defaultValue: "'idle'" },
      { name: 'src', type: 'string', defaultValue: "''" },
      { name: 'alt', type: 'string', defaultValue: 'undefined' },
      { name: 'caption', type: 'string', defaultValue: "''" },
    ],
    outputs: [{ name: 'retried', type: 'void' }],
  },
  {
    slug: 'sources',
    selector: 'mz-sources',
    symbol: 'MzSources',
    source: 'message.ts',
    story: 'ai-ui-source-references--safe-and-unsupported',
    options: ['links', 'empty', 'mixed'],
    inputs: [{ name: 'sources', type: 'readonly SourceReference[]', defaultValue: '[]' }],
  },
] as const satisfies readonly ComponentReference[];

const foundations = [
  {
    slug: 'button',
    selector: 'button[mzButton]',
    symbol: 'MzButton',
    source: 'button.ts',
    story: 'foundations-buttons-and-badges--native-controls',
    options: ['primary', 'secondary', 'quiet', 'disabled'],
    inputs: [
      { name: 'variant', type: "'primary' | 'secondary' | 'quiet'", defaultValue: "'primary'" },
    ],
    outputs: [{ name: 'click', type: 'MouseEvent' }],
  },
  {
    slug: 'badge',
    selector: 'mz-badge',
    symbol: 'MzBadge',
    source: 'badge.ts',
    story: 'foundations-buttons-and-badges--native-controls',
    options: ['neutral', 'accent', 'warning'],
    inputs: [{ name: 'tone', type: "'neutral' | 'accent' | 'warning'", defaultValue: "'neutral'" }],
  },
] as const satisfies readonly ComponentReference[];

export const catalog = [
  ...aiComponents.map((entry) => ({
    ...entry,
    package: 'ai-ui' as const,
    inputs: [localeInput, ...entry.inputs] as readonly ApiMember[],
    outputs: 'outputs' in entry ? entry.outputs : [],
  })),
  ...foundations.map((entry) => ({
    ...entry,
    package: 'foundations' as const,
    inputs: entry.inputs as readonly ApiMember[],
    outputs: 'outputs' in entry ? entry.outputs : [],
  })),
];

export type CatalogEntry = (typeof catalog)[number];
export type ComponentSlug = CatalogEntry['slug'];
export type PreviewOption = CatalogEntry['options'][number];

export const optionLabels: Record<PreviewOption, Translation> = {
  assistant: ['Assistant', 'Assistent', 'Asistente'],
  user: ['User', 'Nutzer', 'Usuario'],
  plainText: ['Plain text', 'Klartext', 'Texto plano'],
  ready: ['Ready', 'Bereit', 'Listo'],
  busy: ['Busy', 'Beschäftigt', 'Ocupado'],
  disabled: ['Disabled', 'Deaktiviert', 'Desactivado'],
  idle: ['Idle', 'Inaktiv', 'En reposo'],
  streaming: ['Streaming', 'Streaming', 'Streaming'],
  complete: ['Completed', 'Abgeschlossen', 'Completado'],
  cancelled: ['Cancelled', 'Abgebrochen', 'Cancelado'],
  error: ['Error', 'Fehler', 'Error'],
  pending: ['Pending', 'Ausstehend', 'Pendiente'],
  approved: ['Approved', 'Freigegeben', 'Aprobado'],
  rejected: ['Rejected', 'Abgelehnt', 'Rechazado'],
  listening: ['Listening', 'Hört zu', 'Escuchando'],
  processing: ['Processing', 'Verarbeitung', 'Procesando'],
  denied: ['Permission denied', 'Berechtigung verweigert', 'Permiso denegado'],
  generating: ['Generating', 'Generierung', 'Generando'],
  links: ['Valid links', 'Gültige Links', 'Enlaces válidos'],
  empty: ['Empty', 'Leer', 'Vacío'],
  mixed: ['Mixed URLs', 'Gemischte URLs', 'URLs mixtas'],
  primary: ['Primary', 'Primär', 'Principal'],
  secondary: ['Secondary', 'Sekundär', 'Secundario'],
  quiet: ['Quiet', 'Dezent', 'Discreto'],
  neutral: ['Neutral', 'Neutral', 'Neutro'],
  accent: ['Accent', 'Akzent', 'Acento'],
  warning: ['Warning', 'Warnung', 'Advertencia'],
};

export const apiUnions: Partial<Record<ComponentSlug, string>> = {
  activity: "type RunState = 'idle' | 'streaming' | 'complete' | 'cancelled' | 'error';",
  'tool-approval':
    "type ApprovalState = 'pending' | 'approved' | 'rejected';\ninterface ToolDecision {\n  readonly id: string;\n  readonly decision: 'approved' | 'rejected';\n}",
  voice: "type VoiceState = 'idle' | 'listening' | 'processing' | 'complete' | 'denied' | 'error';",
  image: "type ImageState = 'idle' | 'generating' | 'complete' | 'error';",
  chat: "interface ChatMessage {\n  readonly id: string;\n  readonly role: 'user' | 'assistant';\n  readonly text: string;\n}",
  sources: 'interface SourceReference {\n  readonly title: string;\n  readonly url: string;\n}',
};
