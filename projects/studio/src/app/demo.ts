import { DOCUMENT } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  Injector,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { MzButton } from '@hugomenz/foundations';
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
import { RouterLink } from '@angular/router';
import { demoCopy } from './demo-copy';
import { sampleImage, toolId, toolPayload } from './examples';
import { siteCopy } from './site-copy';
import { sitePath } from './site-links';

export const demoModes = ['chat', 'tools', 'voice', 'images'] as const;
export type DemoMode = (typeof demoModes)[number];

@Component({
  selector: 'studio-demo',
  imports: [
    MzButton,
    RouterLink,
    MzActivity,
    MzChatMessage,
    MzImageResult,
    MzPromptComposer,
    MzSources,
    MzToolApproval,
    MzVoicePanel,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './demo.html',
  styleUrl: './demo.css',
})
export class Demo {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly doc = inject(DOCUMENT);
  private readonly injector = inject(Injector);

  readonly locale = input<AiUiLocale>('en');
  readonly compact = input(false);
  readonly initialMode = input<DemoMode>('chat');
  readonly c = computed(() => demoCopy[this.locale()]);
  readonly ui = computed(() => siteCopy[this.locale()]);
  readonly modes = demoModes;
  readonly mode = linkedSignal(() => this.initialMode());
  readonly prompt = signal('');
  readonly run = signal<RunSnapshot>({ state: 'idle', text: '' });
  readonly busy = computed(() => this.run().state === 'streaming');
  readonly messages = computed<ChatMessage[]>(() => {
    const prompt = this.prompt();
    if (prompt) return [{ id: 'prompt', role: 'user', text: prompt }];
    return this.compact() ? [] : [{ id: 'hello', role: 'assistant', text: this.c().hello }];
  });
  readonly response = computed<ChatMessage>(() => ({
    id: 'response',
    role: 'assistant',
    text: this.run().text,
  }));
  readonly approval = signal<ApprovalState>('pending');
  readonly voice = signal<VoiceState>('idle');
  readonly imageState = signal<ImageState>('idle');
  readonly sources = computed(() => [
    { title: this.c().source, url: 'https://angular.dev/guide/components/inputs' },
  ]);
  readonly related = computed(() =>
    sitePath(
      'components/' +
        {
          chat: 'composer',
          tools: 'tool-approval',
          voice: 'voice',
          images: 'image',
        }[this.mode()],
      this.locale(),
    ),
  );
  readonly toolId = toolId;
  readonly toolPayload = toolPayload;
  readonly sampleImage = sampleImage;

  private chatTimer?: ReturnType<typeof setInterval>;
  private voiceTimer?: ReturnType<typeof setTimeout>;
  private imageTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      clearInterval(this.chatTimer);
      clearTimeout(this.voiceTimer);
      clearTimeout(this.imageTimer);
    });
  }

  startSample() {
    this.send(this.c().prompt);
  }

  send(prompt: string) {
    if (this.busy()) return;
    this.restoreFocusFrom('mz-prompt-composer, mz-activity', 'mz-prompt-composer button');
    this.prompt.set(prompt);
    this.run.update((run) => reduceRun(run, { type: 'start' }));
    const chunks = this.c().answer.match(/\S+\s*/g) ?? [];
    let index = 0;
    this.chatTimer = setInterval(() => {
      const text = chunks[index++];
      if (text !== undefined) {
        this.run.update((run) => reduceRun(run, { type: 'chunk', text }));
      } else {
        this.stopStreaming('complete');
      }
    }, 75);
  }

  stopStreaming(type: 'cancel' | 'complete' = 'cancel') {
    this.restoreFocusFrom('mz-prompt-composer', 'mz-prompt-composer textarea');
    clearInterval(this.chatTimer);
    this.run.update((run) => reduceRun(run, { type }));
  }

  fail() {
    clearInterval(this.chatTimer);
    if (!this.busy()) {
      if (!this.prompt()) this.prompt.set(this.c().prompt);
      this.run.update((run) => reduceRun(run, { type: 'start' }));
    }
    this.run.update((run) => reduceRun(run, { type: 'fail', message: this.c().error }));
  }

  decide(event: ToolDecision) {
    this.restoreFocusFrom('mz-tool-approval', '#reset-approval');
    this.approval.set(event.decision);
  }

  startVoice() {
    clearTimeout(this.voiceTimer);
    this.restoreFocusFrom('mz-voice-panel', 'mz-voice-panel button');
    this.voice.set('listening');
  }

  finishVoice() {
    this.restoreFocusFrom('mz-voice-panel', '#deny-voice');
    this.voice.set('processing');
    this.voiceTimer = setTimeout(() => this.voice.set('complete'), 1400);
  }

  setVoice(state: 'idle' | 'denied') {
    clearTimeout(this.voiceTimer);
    this.voice.set(state);
  }

  useText() {
    this.mode.set('chat');
    afterNextRender(
      { write: () => this.host.nativeElement.querySelector('textarea')?.focus() },
      {
        injector: this.injector,
      },
    );
  }

  generateImage() {
    this.restoreFocusFrom('mz-image-result, #generate-image', '#fail-image');
    clearTimeout(this.imageTimer);
    this.imageState.set('generating');
    this.imageTimer = setTimeout(() => this.imageState.set('complete'), 2600);
  }

  imageFailure() {
    clearTimeout(this.imageTimer);
    this.imageState.set('error');
  }

  private restoreFocusFrom(previousSelector: string, targetSelector: string) {
    const previous = this.doc.activeElement;
    if (!previous?.closest(previousSelector) || !this.host.nativeElement.contains(previous)) return;
    afterNextRender(
      {
        mixedReadWrite: () => {
          const active = this.doc.activeElement;
          if (active === previous || active === this.doc.body) {
            this.host.nativeElement.querySelector<HTMLElement>(targetSelector)?.focus();
          }
        },
      },
      { injector: this.injector },
    );
  }
}
