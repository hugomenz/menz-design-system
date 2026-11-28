import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'mz-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="mz-badge" [attr.data-tone]="tone()"><ng-content /></span>`,
  styles: [
    `
      .mz-badge {
        display: inline-flex;
        align-items: center;
        padding: 0.3rem 0.65rem;
        border: 1px solid var(--mz-line, #3d4350);
        border-radius: 5rem;
        font: 500 0.8rem/1.3 var(--mz-font, system-ui);
        color: var(--mz-muted, #b6bacc);
      }
      .mz-badge[data-tone='accent'] {
        color: var(--mz-accent, #c1ff80);
        border-color: currentColor;
      }
      .mz-badge[data-tone='warning'] {
        color: var(--mz-warning, #ffd28e);
      }
    `,
  ],
})
export class MzBadge {
  readonly tone = input<'neutral' | 'accent' | 'warning'>('neutral');
}
