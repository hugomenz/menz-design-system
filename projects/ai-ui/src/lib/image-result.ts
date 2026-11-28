import { AiUiLocale, aiUiMessages } from './i18n';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  input,
  output,
  signal,
} from '@angular/core';
import { MzButton } from '@hugomenz/foundations';
import { ImageState, safeImageUrl } from './contracts';

@Component({
  selector: 'mz-image-result',
  imports: [MzButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<figure>
    <div class="frame">
      @if (state() === 'complete' && safeSrc() && !loadFailed()) {
        <img
          [src]="safeSrc()"
          [alt]="alt() ?? copy().imageAlt"
          width="640"
          height="400"
          loading="lazy"
          (error)="loadFailed.set(true)"
        />
      } @else {
        <div class="empty" [class.generating]="state() === 'generating'">
          <span aria-hidden="true">▧</span>
          <p role="status">
            {{
              state() === 'generating'
                ? copy().creatingImage
                : displayError()
                  ? copy().imageError
                  : state() === 'complete'
                    ? copy().imageUnavailable
                    : copy().imageIdle
            }}
          </p>
        </div>
      }
    </div>
    <figcaption>{{ caption() }}</figcaption>
    @if (displayError()) {
      <button type="button" mzButton variant="secondary" (click)="retry()">
        {{ copy().retryImage }}
      </button>
    }
  </figure>`,
  styles: [
    `
      figure {
        margin: 0;
      }
      .frame {
        border: 1px solid var(--mz-line, #3b424f);
        border-radius: var(--mz-radius, 16px);
        overflow: hidden;
        background: var(--mz-bg, #111318);
        aspect-ratio: 8/5;
      }
      img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .empty {
        height: 100%;
        display: grid;
        place-content: center;
        text-align: center;
        background: radial-gradient(ellipse at 30% 0%, #7056a52a, transparent 70%);
      }
      .empty span {
        font-size: 3rem;
        color: var(--mz-secondary, #b7a5ff);
      }
      p {
        font-size: 0.9rem;
        color: var(--mz-muted, #b7bdca);
      }
      figcaption {
        font-size: 0.8rem;
        color: var(--mz-muted, #b7bdca);
        line-height: 1.5;
        padding: 0.75rem 0;
      }
      .generating {
        background-size: 200% 200%;
        animation: shift 3s ease-in-out infinite alternate;
      }
      @keyframes shift {
        to {
          background-position: 100% 100%;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .generating {
          animation: none;
        }
      }
    `,
  ],
})
export class MzImageResult {
  readonly locale = input<AiUiLocale>('en');
  readonly copy = computed(() => aiUiMessages(this.locale()));
  readonly state = input<ImageState>('idle');
  readonly src = input('');
  readonly alt = input<string>();
  readonly caption = input('');
  readonly retried = output<void>();
  readonly safeSrc = computed(() => safeImageUrl(this.src()));
  readonly loadFailed = signal(false);
  readonly displayError = computed(
    () =>
      this.state() === 'error' ||
      (this.state() === 'complete' && (!this.safeSrc() || this.loadFailed())),
  );
  constructor() {
    effect(() => {
      this.src();
      this.state();
      this.loadFailed.set(false);
    });
  }
  retry() {
    this.loadFailed.set(false);
    this.retried.emit();
  }
}
