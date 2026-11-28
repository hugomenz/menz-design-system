import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { MzBadge, MzButton } from '@hugomenz/foundations';
import {
  ApprovalState,
  ChatMessage,
  ImageState,
  MzActivity,
  MzChatMessage,
  MzImageResult,
  MzPromptComposer,
  MzSources,
  MzToolApproval,
  MzVoicePanel,
  RunSnapshot,
  ToolDecision,
  VoiceState,
  reduceRun,
} from '@hugomenz/ai-ui';

@Component({
  selector: 'studio-demo',
  imports: [
    MzBadge,
    MzButton,
    MzActivity,
    MzChatMessage,
    MzImageResult,
    MzPromptComposer,
    MzSources,
    MzToolApproval,
    MzVoicePanel,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<section class="demo-shell" aria-label="Interactive AI component demo">
    <header class="demo-top">
      <div>
        <span class="demo-symbol" aria-hidden="true">✳</span><strong>Workspace assistant</strong>
      </div>
      <mz-badge>Mocked adapter</mz-badge>
    </header>
    <nav class="demo-switch" aria-label="Demo type">
      @for (item of modes; track item.id) {
        <button [attr.aria-pressed]="mode() === item.id" (click)="mode.set(item.id)">
          {{ item.label }}
        </button>
      }
    </nav>
    <div class="demo-body">
      @switch (mode()) {
        @case ('chat') {
          <div class="conversation">
            @for (message of messages(); track message.id) {
              <mz-chat-message [message]="message" />
            }
            @if (run().text) {
              <mz-chat-message [message]="response()" />
            }
          </div>
          <mz-activity
            [state]="run().state"
            [error]="run().error || ''"
            (retried)="send(lastPrompt)"
          />
          @if (run().state === 'complete') {
            <mz-sources [sources]="sources" />
          }
          <mz-prompt-composer
            [busy]="run().state === 'streaming'"
            placeholder="How do I design a reliable AI interface?"
            (submitted)="send($event)"
            (cancelled)="stop()"
          />
          <div class="demo-foot">
            <button (click)="send('Show me a component contract')">Try a prompt</button
            ><button (click)="fail()">Simulate failure</button>
          </div>
        }
        @case ('tools') {
          <mz-tool-approval
            actionId="demo-42"
            title="Update a support ticket"
            description="The agent proposes a change. You decide what happens next."
            [payload]="toolPayload"
            [state]="approval()"
            notice="Synthetic request. Approval changes local UI only. No ticket is updated."
            (decided)="decide($event)"
          /><button class="text-button" (click)="approval.set('pending')">Reset approval</button>
        }
        @case ('voice') {
          <mz-voice-panel
            [state]="voice()"
            [transcript]="transcript()"
            startLabel="Run voice demo"
            (started)="startVoice()"
            (stopped)="finishVoice()"
          />
          <p class="demo-notice">Simulated audio states. This demo never opens your microphone.</p>
          <div class="scenario-actions">
            <button mzButton variant="quiet" (click)="denyVoice()">Show permission denied</button
            ><button mzButton variant="quiet" (click)="resetVoice()">Reset</button>
          </div>
        }
        @case ('images') {
          <mz-image-result
            [state]="imageState()"
            src="./sample-art.svg"
            alt="Abstract lime and lilac geometric illustration"
            caption="Local SVG illustration. No image model is connected."
            (retried)="generateImage()"
          />
          <div class="scenario-actions">
            <button mzButton (click)="generateImage()" [disabled]="imageState() === 'generating'">
              Run image demo</button
            ><button mzButton variant="quiet" (click)="imageFailure()">Simulate failure</button>
          </div>
        }
      }
    </div>
  </section>`,
  styles: [
    `
      :host {
        display: block;
        min-width: 0;
      }
      .demo-shell {
        border: 1px solid var(--mz-line);
        border-radius: 20px;
        overflow: hidden;
        background: var(--mz-panel);
        box-shadow: 0 24px 100px #0002;
      }
      .demo-top {
        padding: 1.15rem 1.4rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        border-bottom: 1px solid var(--mz-line);
      }
      .demo-top > div {
        display: flex;
        align-items: center;
        gap: 0.7rem;
        font-size: 0.85rem;
      }
      .demo-symbol {
        font-size: 1.5rem;
        color: var(--mz-accent);
      }
      .demo-switch {
        display: flex;
        border-bottom: 1px solid var(--mz-line);
        padding: 0 0.7rem;
      }
      .demo-switch button {
        flex: 1;
        border: 0;
        background: none;
        color: var(--mz-muted);
        padding: 0.95rem 0.4rem;
        cursor: pointer;
        font: 500 0.8rem var(--mz-font);
        border-bottom: 2px solid transparent;
      }
      .demo-switch button[aria-pressed='true'] {
        color: var(--mz-accent);
        border-color: var(--mz-accent);
      }
      .demo-body {
        padding: 1.2rem 1.4rem;
      }
      .conversation {
        min-height: 125px;
        max-height: 350px;
        overflow: auto;
      }
      .demo-foot {
        display: flex;
        justify-content: space-between;
        gap: 0.5rem;
        margin-top: 1rem;
      }
      .demo-foot button,
      .text-button {
        color: var(--mz-muted);
        background: none;
        border: 0;
        padding: 0.5rem 0;
        text-decoration: underline;
        text-underline-offset: 4px;
        cursor: pointer;
        font: 0.8rem var(--mz-font);
      }
      .scenario-actions {
        display: flex;
        gap: 0.7rem;
        flex-wrap: wrap;
        justify-content: center;
        margin-top: 0.7rem;
      }
      .demo-notice {
        text-align: center;
        font-size: 0.8rem;
        color: var(--mz-muted);
        line-height: 1.5;
      }
      @media (max-width: 500px) {
        .demo-top {
          padding: 1rem;
        }
        .demo-body {
          padding: 1rem;
        }
        .demo-top strong {
          max-width: 120px;
        }
      }
    `,
  ],
})
export class Demo {
  readonly modes = [
    { id: 'chat', label: 'Conversation' },
    { id: 'tools', label: 'Tool approval' },
    { id: 'voice', label: 'Voice' },
    { id: 'images', label: 'Image' },
  ];
  readonly mode = signal('chat');
  readonly messages = signal<ChatMessage[]>([
    {
      id: 'hello',
      role: 'assistant',
      text: 'Good interfaces make uncertainty visible. Try a prompt, interrupt a response, or explore a different state.',
    },
  ]);
  readonly run = signal<RunSnapshot>({ state: 'idle', text: '' });
  readonly response = computed<ChatMessage>(() => ({
    id: 'response',
    role: 'assistant',
    text: this.run().text,
  }));
  readonly approval = signal<ApprovalState>('pending');
  readonly voice = signal<VoiceState>('idle');
  readonly transcript = signal('');
  readonly imageState = signal<ImageState>('idle');
  readonly sources = [
    { title: 'Angular component inputs', url: 'https://angular.dev/guide/components/inputs' },
  ];
  readonly toolPayload = JSON.stringify(
    {
      tool: 'tickets.update',
      ticketId: 'DEMO-42',
      changes: { priority: 'normal' },
      requiresApproval: true,
    },
    null,
    2,
  );
  lastPrompt = 'Show me a component contract';
  private chatTimer: ReturnType<typeof setInterval> | undefined;
  private voiceTimer: ReturnType<typeof setTimeout> | undefined;
  private imageTimer: ReturnType<typeof setTimeout> | undefined;
  constructor() {
    inject(DestroyRef).onDestroy(() => {
      clearInterval(this.chatTimer);
      clearTimeout(this.voiceTimer);
      clearTimeout(this.imageTimer);
    });
  }
  send(prompt: string) {
    clearInterval(this.chatTimer);
    this.lastPrompt = prompt;
    this.messages.set([{ id: 'prompt', role: 'user', text: prompt }]);
    this.run.set(reduceRun(this.run(), { type: 'start' }));
    const words =
      'Start with explicit states: idle, generating, complete, cancelled and error. Keep the transport in your application, give people a stop control, and require server-side approval before any consequential action. These components expose typed inputs and events so you own that boundary.'.split(
        ' ',
      );
    let i = 0;
    this.chatTimer = setInterval(() => {
      if (i < words.length)
        this.run.update((r) => reduceRun(r, { type: 'chunk', text: (i ? ' ' : '') + words[i++] }));
      else {
        clearInterval(this.chatTimer);
        this.run.update((r) => reduceRun(r, { type: 'complete' }));
      }
    }, 40);
  }
  stop() {
    clearInterval(this.chatTimer);
    this.run.update((r) => reduceRun(r, { type: 'cancel' }));
  }
  fail() {
    clearInterval(this.chatTimer);
    this.run.set(
      reduceRun(
        { state: 'streaming', text: this.run().text },
        { type: 'fail', message: 'Demo provider timed out. Your prompt is retained for retry.' },
      ),
    );
  }
  decide(event: ToolDecision) {
    this.approval.set(event.decision);
  }
  startVoice() {
    clearTimeout(this.voiceTimer);
    this.voice.set('listening');
    this.transcript.set('');
  }
  finishVoice() {
    this.voice.set('processing');
    this.voiceTimer = setTimeout(() => {
      this.transcript.set('Create a draft ticket and ask me before saving it.');
      this.voice.set('complete');
    }, 650);
  }
  denyVoice() {
    clearTimeout(this.voiceTimer);
    this.voice.set('denied');
    this.transcript.set('');
  }
  resetVoice() {
    clearTimeout(this.voiceTimer);
    this.voice.set('idle');
    this.transcript.set('');
  }
  generateImage() {
    clearTimeout(this.imageTimer);
    this.imageState.set('generating');
    this.imageTimer = setTimeout(() => this.imageState.set('complete'), 900);
  }
  imageFailure() {
    clearTimeout(this.imageTimer);
    this.imageState.set('error');
  }
}
