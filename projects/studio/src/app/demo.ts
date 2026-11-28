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
  AiUiLocale,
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
import { demoCopy } from './demo-copy';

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
  template: `<section class="demo-shell" [attr.aria-label]="c().label">
    <header class="demo-top">
      <div>
        <span class="demo-symbol" aria-hidden="true">✳</span><strong>{{ c().assistant }}</strong>
      </div>
      <mz-badge>Mocked adapter</mz-badge>
    </header>
    <nav class="demo-switch" [attr.aria-label]="c().type">
      @for (item of modes; track item; let i = $index) {
        <button [attr.aria-pressed]="mode() === item" (click)="mode.set(item)">
          {{ c().modes[i] }}
        </button>
      }
    </nav>
    <div class="demo-body">
      @switch (mode()) {
        @case ('chat') {
          <div class="conversation">
            @for (message of visibleMessages(); track message.id) {
              <mz-chat-message [locale]="locale()" [message]="message" />
            }
            @if (run().text) {
              <mz-chat-message [locale]="locale()" [message]="response()" />
            }
          </div>
          <mz-activity
            [locale]="locale()"
            [state]="run().state"
            [error]="run().error || ''"
            (retried)="send(lastPrompt)"
          />
          @if (run().state === 'complete') {
            <mz-sources [locale]="locale()" [sources]="sources()" />
          }
          <mz-prompt-composer
            [locale]="locale()"
            [busy]="run().state === 'streaming'"
            [placeholder]="c().placeholder"
            (submitted)="send($event)"
            (cancelled)="stop()"
          />
          <div class="demo-foot">
            <button (click)="send(c().prompt)">{{ c().try }}</button><button (click)="fail()">
              {{ c().fail }}
            </button>
          </div>
        }
        @case ('tools') {
          <mz-tool-approval
            [locale]="locale()"
            actionId="demo-42"
            [title]="c().toolTitle"
            [description]="c().toolDescription"
            [payload]="toolPayload"
            [state]="approval()"
            [notice]="c().toolNotice"
            (decided)="decide($event)"
          /><button class="text-button" (click)="approval.set('pending')">
            {{ c().resetApproval }}
          </button>
        }
        @case ('voice') {
          <mz-voice-panel
            [locale]="locale()"
            [state]="voice()"
            [transcript]="transcript()"
            [startLabel]="c().startVoice"
            (started)="startVoice()"
            (stopped)="finishVoice()"
          />
          <p class="demo-notice">{{ c().voiceNotice }}</p>
          <div class="scenario-actions">
            <button mzButton variant="quiet" (click)="denyVoice()">{{ c().denied }}</button><button
              mzButton
              variant="quiet"
              (click)="resetVoice()"
            >
              {{ c().reset }}
            </button>
          </div>
        }
        @case ('images') {
          <mz-image-result
            [locale]="locale()"
            [state]="imageState()"
            src="./sample-art.svg"
            [alt]="c().imageAlt"
            [caption]="c().imageCaption"
            (retried)="generateImage()"
          />
          <div class="scenario-actions">
            <button mzButton (click)="generateImage()" [disabled]="imageState() === 'generating'">
              {{ c().startImage }}</button><button
              mzButton
              variant="quiet"
              (click)="imageFailure()"
            >
              {{ c().fail }}
            </button>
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
  readonly locale = input<AiUiLocale>('en');
  readonly c = computed(() => demoCopy[this.locale()]);
  readonly modes = ['chat', 'tools', 'voice', 'images'];
  readonly mode = signal('chat');
  readonly messages = signal<ChatMessage[]>([]);
  readonly visibleMessages = computed<ChatMessage[]>(() =>
    this.messages().length
      ? this.messages()
      : [{ id: 'hello', role: 'assistant', text: this.c().hello }],
  );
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
  readonly sources = computed(() => [
    { title: this.c().source, url: 'https://angular.dev/guide/components/inputs' },
  ]);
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
  private previousPrompt = '';
  get lastPrompt() {
    return this.previousPrompt || this.c().prompt;
  }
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
    this.previousPrompt = prompt;
    this.messages.set([{ id: 'prompt', role: 'user', text: prompt }]);
    this.run.set(reduceRun(this.run(), { type: 'start' }));
    const words = this.c().answer.split(' ');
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
        { type: 'fail', message: this.c().error },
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
      this.transcript.set(this.c().transcript);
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
