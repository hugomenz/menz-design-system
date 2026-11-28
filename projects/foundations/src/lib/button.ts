import { Directive, input } from '@angular/core';

/** Native button semantics; consumers retain type, disabled, focus and form behavior. */
@Directive({
  selector: 'button[mzButton], a[mzButton]',
  host: {
    class: 'mz-button',
    '[attr.data-variant]': 'variant()',
  },
})
export class MzButton {
  readonly variant = input<'primary' | 'secondary' | 'quiet'>('primary');
}
