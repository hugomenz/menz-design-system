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
        <div class="empty">
          @if (state() === 'generating') {
            <div class="render-canvas" aria-hidden="true">
              <span class="render-sun"></span>
              <span class="render-ridge render-ridge-left"></span>
              <span class="render-ridge render-ridge-right"></span>
              <span class="render-scan"></span>
            </div>
          } @else {
            <span class="empty-icon" aria-hidden="true">▧</span>
          }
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
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 0.65rem;
        text-align: center;
      }
      .empty-icon {
        font-size: 3rem;
        color: var(--mz-muted, #b7bdca);
      }
      .render-canvas {
        position: relative;
        width: min(280px, 66%);
        aspect-ratio: 8 / 5;
        overflow: hidden;
        border: 1px solid var(--mz-line, #3b424f);
        border-radius: calc(var(--mz-radius, 16px) / 2);
        background: var(--mz-panel, #202020);
      }
      .render-canvas span {
        position: absolute;
        display: block;
      }
      .render-sun,
      .render-ridge {
        background: var(--mz-accent, #c1ff80);
        opacity: var(--piece-opacity);
        animation: render-resolve 2.4s ease-in-out infinite alternate;
      }
      .render-sun {
        --piece-opacity: 0.74;
        top: 16%;
        right: 17%;
        width: 18%;
        aspect-ratio: 1;
        border-radius: 50%;
      }
      .render-ridge {
        bottom: -1px;
        height: 68%;
      }
      .render-ridge-left {
        --piece-opacity: 0.3;
        left: -1%;
        width: 88%;
        clip-path: polygon(0 100%, 41% 15%, 64% 57%, 100% 100%);
        animation-delay: 0.25s;
      }
      .render-ridge-right {
        --piece-opacity: 0.17;
        right: -1%;
        width: 72%;
        clip-path: polygon(0 100%, 50% 30%, 100% 100%);
        animation-delay: 0.5s;
      }
      .render-scan {
        inset: 0 auto 0 -35%;
        width: 35%;
        background: linear-gradient(90deg, transparent, var(--mz-accent, #c1ff80), transparent);
        opacity: 0.2;
        animation: render-scan 2.4s linear infinite;
      }
      p {
        margin: 0;
        font-size: 0.9rem;
        color: var(--mz-muted, #b7bdca);
      }
      figcaption {
        font-size: 0.8rem;
        color: var(--mz-muted, #b7bdca);
        line-height: 1.5;
        padding: 0.75rem 0;
      }
      @keyframes render-resolve {
        from {
          transform: translateY(8px) scale(0.94);
          opacity: 0.06;
        }
        to {
          transform: translateY(0) scale(1);
          opacity: var(--piece-opacity);
        }
      }
      @keyframes render-scan {
        to {
          transform: translateX(390%);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .render-canvas span {
          animation: none;
        }
        .render-canvas .render-scan {
          display: none;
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
