import { AiUiLocale, aiUiMessages } from './i18n';
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { MzButton, MzBadge } from '@hugomenz/foundations';
import { ApprovalState, ToolDecision } from './contracts';

@Component({
  selector: 'mz-tool-approval',
  imports: [MzButton, MzBadge],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<section [attr.aria-label]="copy().approvalLabel">
    <header>
      <span class="glyph" aria-hidden="true">⌘</span>
      <div>
        <h3>{{ title() ?? copy().review }}</h3>
        <p>{{ description() ?? copy().reviewDescription }}</p>
      </div>
      <mz-badge [tone]="state() === 'pending' ? 'warning' : 'neutral'">{{
        copy().approval[state()]
      }}</mz-badge>
    </header>
    <pre>{{ payload() }}</pre>
    <p class="note">{{ notice() ?? copy().notice }}</p>
    @if (state() === 'pending') {
      <div class="actions">
        <button mzButton type="button" (click)="decide('approved')">
          {{ copy().approve }}</button><button
          mzButton
          variant="secondary"
          type="button"
          (click)="decide('rejected')"
        >
          {{ copy().reject }}
        </button>
      </div>
    } @else {
      <p role="status">{{ copy().approval[state()] }}</p>
    }
  </section>`,
  styles: [
    `
      section {
        border: 1px solid var(--mz-line, #3b424f);
        border-radius: var(--mz-radius, 16px);
        padding: 1.2rem;
        background: var(--mz-panel, #1a1d25);
      }
      header {
        display: flex;
        gap: 0.8rem;
        align-items: flex-start;
        flex-wrap: wrap;
      }
      header > div {
        flex: 1 1 9rem;
      }
      .glyph {
        font-size: 1.6rem;
        color: var(--mz-secondary, #b7a5ff);
      }
      h3 {
        margin: 0;
        font-size: 1rem;
      }
      p {
        color: var(--mz-muted, #b7bdca);
        font-size: 0.85rem;
        line-height: 1.5;
      }
      pre {
        padding: 1rem;
        background: var(--mz-bg, #111318);
        border-radius: 8px;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
        font: 0.8rem/1.6 var(--mz-mono, monospace);
      }
      .actions {
        display: flex;
        gap: 0.5rem;
        flex-wrap: wrap;
      }
      .note {
        font-size: 0.8rem;
      }
    `,
  ],
})
export class MzToolApproval {
  readonly locale = input<AiUiLocale>('en');
  readonly copy = computed(() => aiUiMessages(this.locale()));
  readonly actionId = input.required<string>();
  readonly state = input<ApprovalState>('pending');
  readonly title = input<string>();
  readonly description = input<string>();
  readonly payload = input('{}');
  readonly notice = input<string>();
  readonly decided = output<ToolDecision>();
  decide(decision: 'approved' | 'rejected') {
    if (this.state() === 'pending') this.decided.emit({ id: this.actionId(), decision });
  }
}
