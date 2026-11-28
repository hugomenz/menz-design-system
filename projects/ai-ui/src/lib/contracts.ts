/** Display state only. Never send provider credentials to this library. */
export type RunState = 'idle' | 'streaming' | 'complete' | 'cancelled' | 'error';
export type VoiceState = 'idle' | 'listening' | 'processing' | 'complete' | 'denied' | 'error';
export type ImageState = 'idle' | 'generating' | 'complete' | 'error';
export type ApprovalState = 'pending' | 'approved' | 'rejected';
export interface ChatMessage {
  readonly id: string;
  readonly role: 'user' | 'assistant';
  readonly text: string;
}
export interface SourceReference {
  readonly title: string;
  readonly url: string;
}
export interface ToolDecision {
  readonly id: string;
  readonly decision: 'approved' | 'rejected';
}
export interface RunSnapshot {
  readonly state: RunState;
  readonly text: string;
  readonly error?: string;
}
export type RunEvent =
  | { type: 'start' }
  | { type: 'chunk'; text: string }
  | { type: 'complete' }
  | { type: 'cancel' }
  | { type: 'fail'; message: string }
  | { type: 'reset' };

/** Terminal runs reject late chunks: the consumer must also cancel its transport. */
export function reduceRun(run: RunSnapshot, event: RunEvent): RunSnapshot {
  if (event.type === 'reset') return { state: 'idle', text: '' };
  if (event.type === 'start') return { state: 'streaming', text: '' };
  if (run.state !== 'streaming') return run;
  switch (event.type) {
    case 'chunk':
      return { ...run, text: run.text + event.text };
    case 'complete':
      return { ...run, state: 'complete' };
    case 'cancel':
      return { ...run, state: 'cancelled' };
    case 'fail':
      return { ...run, state: 'error', error: event.message };
  }
}

/** Only explicit HTTP(S) source/image URLs are linked. Relative image assets are allowed. */
export function safeHttpUrl(value: string): string | null {
  try {
    const u = new URL(value);
    return ['https:', 'http:'].includes(u.protocol) ? u.href : null;
  } catch {
    return null;
  }
}
export function safeImageUrl(value: string): string | null {
  const candidate = value.trim();
  if (!candidate || /[\u0000-\u001f\u007f\\]/.test(candidate) || candidate.startsWith('//'))
    return null;
  if (/^[a-z][a-z0-9+.-]*:/i.test(candidate)) return safeHttpUrl(candidate);
  return candidate;
}
