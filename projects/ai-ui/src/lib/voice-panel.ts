import { AiUiLocale, aiUiMessages } from './i18n';
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { MzButton } from '@hugomenz/foundations';
import { VoiceState } from './contracts';

@Component({
  selector: 'mz-voice-panel',
  imports: [MzButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<section [attr.aria-label]="copy().voiceLabel">
    <div class="voice-visual" [attr.data-state]="state()" aria-hidden="true">
      <span class="voice-ring voice-ring-outer"></span>
      <span class="voice-ring voice-ring-inner"></span>
      <span class="voice-body"></span>
      <span class="voice-core"></span>
    </div>
    <p role="status">{{ copy().voice[state()] }}</p>
    @if (transcript()) {
      <blockquote>{{ transcript() }}</blockquote>
    }
    @if (state() === 'listening') {
      <button type="button" mzButton variant="secondary" (click)="stopped.emit()">
        {{ copy().stopVoice }}
      </button>
    } @else {
      <button type="button" mzButton [disabled]="state() === 'processing'" (click)="started.emit()">
        {{ startLabel() ?? copy().startVoice }}
      </button>
    }
  </section>`,
  styles: [
    `
      section {
        text-align: center;
        padding: 1.2rem;
      }
      .voice-visual {
        position: relative;
        width: 140px;
        height: 110px;
        display: grid;
        place-items: center;
        margin-inline: auto;
      }
      .voice-visual span {
        position: absolute;
        display: block;
      }
      .voice-ring {
        width: 88px;
        height: 88px;
        border: 1px solid var(--mz-muted, #b7bdca);
        border-radius: 50%;
        opacity: 0.32;
      }
      .voice-ring-outer {
        width: 108px;
        height: 108px;
        opacity: 0.17;
      }
      .voice-body {
        width: 72px;
        height: 72px;
        border-radius: 48% 52% 56% 44% / 45% 50% 50% 55%;
        background: var(--mz-muted, #b7bdca);
        opacity: 0.22;
      }
      .voice-core {
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: var(--mz-muted, #b7bdca);
        opacity: 0.75;
      }
      .voice-visual[data-state='listening'] .voice-body {
        background: var(--mz-accent, #c1ff80);
        opacity: 0.75;
        animation: voice-morph 2.2s ease-in-out infinite alternate;
      }
      .voice-visual[data-state='listening'] .voice-core {
        background: var(--mz-panel, #202020);
        opacity: 1;
      }
      .voice-visual[data-state='listening'] .voice-ring {
        border-color: var(--mz-accent, #c1ff80);
        animation: voice-ripple 2s ease-out infinite;
      }
      .voice-visual[data-state='listening'] .voice-ring-outer {
        animation-delay: 1s;
      }
      .voice-visual[data-state='processing'] .voice-ring-inner {
        border: 2px dashed var(--mz-accent, #c1ff80);
        opacity: 0.8;
        animation: voice-spin 1.6s linear infinite;
      }
      .voice-visual[data-state='processing'] .voice-core,
      .voice-visual[data-state='complete'] .voice-core {
        background: var(--mz-accent, #c1ff80);
      }
      .voice-visual[data-state='denied'] .voice-core,
      .voice-visual[data-state='error'] .voice-core {
        background: var(--mz-danger, #ffaaaa);
      }
      p {
        color: var(--mz-muted, #b7bdca);
        font-size: 0.9rem;
      }
      blockquote {
        margin: 1rem 0;
        font-size: 1.1rem;
        line-height: 1.6;
      }
      @keyframes voice-morph {
        from {
          transform: rotate(-12deg) scale(0.9);
          border-radius: 48% 52% 56% 44% / 45% 50% 50% 55%;
        }
        to {
          transform: rotate(12deg) scale(1.08);
          border-radius: 60% 40% 43% 57% / 58% 42% 60% 40%;
        }
      }
      @keyframes voice-ripple {
        from {
          transform: scale(0.72);
          opacity: 0.5;
        }
        to {
          transform: scale(1.14);
          opacity: 0;
        }
      }
      @keyframes voice-spin {
        to {
          transform: rotate(360deg);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .voice-visual span {
          animation: none !important;
        }
      }
    `,
  ],
})
export class MzVoicePanel {
  readonly locale = input<AiUiLocale>('en');
  readonly copy = computed(() => aiUiMessages(this.locale()));
  readonly state = input<VoiceState>('idle');
  readonly transcript = input('');
  readonly startLabel = input<string>();
  readonly started = output<void>();
  readonly stopped = output<void>();
  readonly labels: Record<VoiceState, string> = {
    idle: 'Ready for voice input',
    listening: 'Listening',
    processing: 'Processing audio',
    complete: 'Transcript ready',
    denied: 'Microphone permission denied. You can use text instead.',
    error: 'Voice input failed. Try again or use text.',
  };
}
