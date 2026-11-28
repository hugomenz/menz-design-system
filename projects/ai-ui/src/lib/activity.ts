import { AiUiLocale, aiUiMessages } from './i18n';
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { MzButton } from '@hugomenz/foundations';
import { RunState } from './contracts';

@Component({
  selector: 'mz-activity',
  imports: [MzButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="activity" [attr.data-state]="state()">
    <span role="status" aria-live="polite"
      >{{ copy().run[state()] }}
      @if (state() === 'streaming') {
        <span class="progress" aria-hidden="true"></span>
      }
    </span>
    @if (state() === 'error') {
      <p>{{ error() ?? copy().responseError }}</p>
      <button mzButton variant="secondary" type="button" (click)="retried.emit()">
        {{ copy().retryResponse }}
      </button>
    }
  </div>`,
  styles: [
    `
      .activity {
        font-size: 0.85rem;
        color: var(--mz-muted, #b7bdca);
        padding: 0.7rem 0;
      }
      .activity[data-state='error'] {
        color: var(--mz-danger, #ffb0b4);
      }
      .progress {
        display: inline-block;
        width: 28px;
        height: 3px;
        vertical-align: middle;
        margin-left: 12px;
        background: linear-gradient(90deg, var(--mz-accent, #c1ff80), var(--mz-secondary, #b7a5ff));
        animation: progress 1s ease-in-out infinite alternate;
      }
      @keyframes progress {
        to {
          width: 52px;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .progress {
          animation: none;
        }
      }
    `,
  ],
})
export class MzActivity {
  readonly locale = input<AiUiLocale>('en');
  readonly copy = computed(() => aiUiMessages(this.locale()));
  readonly state = input<RunState>('idle');
  readonly error = input<string>();
  readonly retried = output<void>();
  readonly labels: Record<RunState, string> = {
    idle: 'Ready when you are',
    streaming: 'Generating',
    complete: 'Response complete',
    cancelled: 'Response stopped',
    error: 'Something went wrong',
  };
}
