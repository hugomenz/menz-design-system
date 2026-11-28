import { AiUiLocale, aiUiMessages } from './i18n';
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { MzButton } from '@hugomenz/foundations';
import { VoiceState } from './contracts';

@Component({
  selector: 'mz-voice-panel',
  imports: [MzButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<section [attr.aria-label]="copy().voiceLabel">
    <div class="wave" [class.listening]="state() === 'listening'" aria-hidden="true">
      @for (height of bars; track $index) {
        <i [style.height.px]="height" [style.animation-delay.ms]="$index * 40"></i>
      }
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
      .wave {
        height: 110px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
      }
      .wave i {
        display: block;
        width: 5px;
        border-radius: 5px;
        background: linear-gradient(var(--mz-secondary, #b7a5ff), var(--mz-accent, #c1ff80));
        opacity: 0.6;
      }
      .wave.listening i {
        animation: voice 0.75s ease-in-out infinite alternate;
        opacity: 1;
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
      @keyframes voice {
        to {
          transform: scaleY(0.35);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .wave.listening i {
          animation: none;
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
  readonly bars = [12, 22, 40, 28, 65, 42, 87, 56, 100, 67, 91, 50, 75, 32, 58, 24, 38, 18, 10];
  readonly labels: Record<VoiceState, string> = {
    idle: 'Ready for voice input',
    listening: 'Listening',
    processing: 'Processing audio',
    complete: 'Transcript ready',
    denied: 'Microphone permission denied. You can use text instead.',
    error: 'Voice input failed. Try again or use text.',
  };
}
