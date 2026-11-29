import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { MzButton } from '@hugomenz/foundations';
import type { DocLocale } from '../../../../docs/content';
import { siteCopy } from './site-copy';

@Component({
  selector: 'studio-snippet',
  imports: [MzButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="snippet">
    <div class="snippet-bar">
      <span>{{ label() }}</span>
      <span role="status">{{ status() ? c()[status()!] : '' }}</span>
      <button
        type="button"
        mzButton
        variant="quiet"
        (click)="copy()"
        [attr.aria-label]="c().copy + ' ' + label()"
      >
        {{ c().copy }}
      </button>
    </div>
    <pre><code>{{ code() }}</code></pre>
  </div>`,
})
export class Snippet {
  private readonly doc = inject(DOCUMENT);
  readonly code = input.required<string>();
  readonly label = input.required<string>();
  readonly locale = input.required<DocLocale>();
  readonly c = computed(() => siteCopy[this.locale()]);
  readonly status = signal<'copied' | 'copyFailed' | null>(null);

  async copy() {
    this.status.set(null);
    try {
      const clipboard = this.doc.defaultView?.navigator.clipboard;
      if (!clipboard) {
        this.status.set('copyFailed');
        return;
      }
      await clipboard.writeText(this.code());
      this.status.set('copied');
    } catch {
      this.status.set('copyFailed');
    }
  }
}
