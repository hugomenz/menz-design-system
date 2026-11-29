import { AiUiLocale, aiUiMessages } from './i18n';
import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { MzButton } from '@hugomenz/foundations';

@Component({
  selector: 'mz-prompt-composer',
  imports: [MzButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<form (submit)="submit($event)">
    <label
      ><span>{{ label() ?? copy().message }}</span
      ><textarea
        rows="2"
        [placeholder]="placeholder() ?? copy().placeholder"
        [value]="draft()"
        [disabled]="disabled() || busy()"
        [attr.maxlength]="maxLength()"
        (input)="draft.set($any($event.target).value)"
        (keydown)="onKey($event)"
      ></textarea>
    </label>
    <div class="footer">
      <span>{{ busy() ? copy().generating : copy().keyboard }}</span>
      @if (busy()) {
        <button mzButton variant="secondary" type="button" (click)="cancelled.emit()">
          {{ copy().stop }}
        </button>
      } @else {
        <button mzButton type="submit" [disabled]="disabled() || !draft().trim()">
          {{ copy().send }}
        </button>
      }
    </div>
  </form>`,
  styles: [
    `
      form {
        border: 1px solid var(--mz-line, #3b424f);
        background: var(--mz-raised, #242832);
        border-radius: var(--mz-radius, 16px);
        padding: 0.8rem;
      }
      label > span {
        display: block;
        font-size: 0.8rem;
        color: var(--mz-muted, #b7bdca);
        margin-bottom: 0.5rem;
      }
      textarea {
        width: 100%;
        box-sizing: border-box;
        resize: vertical;
        min-height: 3.25rem;
        max-height: 220px;
        background: var(--mz-panel, #1a1d25);
        border: 1px solid var(--mz-control-line, var(--mz-muted, #b7bdca));
        padding: 0.5rem;
        border-radius: calc(var(--mz-radius, 16px) / 2);
        color: var(--mz-text, #f3f4f6);
        font: inherit;
        line-height: 1.5;
      }
      textarea::placeholder {
        color: var(--mz-muted, #b7bdca);
        opacity: 1;
      }
      textarea:focus-visible {
        outline: 2px solid var(--mz-secondary, #b7a5ff);
        outline-offset: 4px;
      }
      .footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 0.5rem 1rem;
        margin-top: 0.5rem;
      }
      .footer > span {
        font-size: 0.75rem;
        color: var(--mz-muted, #b7bdca);
      }
      @media (max-width: 500px) {
        .footer > span {
          max-width: 130px;
        }
      }
    `,
  ],
})
export class MzPromptComposer {
  readonly locale = input<AiUiLocale>('en');
  readonly copy = computed(() => aiUiMessages(this.locale()));
  readonly label = input<string>();
  readonly placeholder = input<string>();
  readonly busy = input(false);
  readonly disabled = input(false);
  readonly maxLength = input(4000);
  readonly submitted = output<string>();
  readonly cancelled = output<void>();
  readonly draft = signal('');
  submit(event: Event) {
    event.preventDefault();
    const value = this.draft().trim();
    if (!value || this.busy() || this.disabled() || value.length > this.maxLength()) return;
    this.submitted.emit(value);
    this.draft.set('');
  }
  onKey(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
      this.submit(event);
    }
  }
}
