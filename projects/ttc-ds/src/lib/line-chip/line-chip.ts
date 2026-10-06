import { Component, Directive, input, ViewEncapsulation } from '@angular/core';

import { Icon } from '../icon/icon';
import { LineBadge, LineNumber } from '../line-badge/line-badge';

/**
 * Line Chip — pick or filter lines. A pill with the line badge and the
 * line's name; selected fills with the line's colour, rings the badge and
 * adds a check, so the state never rests on colour alone. Matches the Figma
 * `Line chip` set.
 *
 * Each chip carries its own line's theme (`data-line`), like the Line
 * badge, so a row of chips is a strip of line colours. Project a native
 * checkbox (any number) or radio (one) marked `ttcLineChip`, and the name
 * as content:
 * `<ttc-line-chip line="2"><input type="checkbox" ttcLineChip /> Bloor-Danforth</ttc-line-chip>`.
 * The badge is decorative here — the name is the label; group chips in a
 * `<fieldset>` with a `<legend>`.
 */
@Component({
  selector: 'ttc-line-chip',
  imports: [LineBadge, Icon],
  template: `
    <label class="ttc-line-chip__row">
      <ng-content select="input" />
      <span class="ttc-line-chip__pill">
        <ttc-line-badge class="ttc-line-chip__badge" [line]="line()" decorative />
        <span class="ttc-line-chip__label"><ng-content /></span>
        <ttc-icon class="ttc-line-chip__check" name="check" weight="bold" />
      </span>
    </label>
  `,
  styleUrl: './line-chip.scss',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'ttc-line-chip',
    '[attr.data-line]': 'line()',
  },
})
export class LineChip {
  readonly line = input.required<LineNumber>();
}

/** Marks the native checkbox or radio inside a `<ttc-line-chip>`. */
@Directive({
  selector: 'input[type=checkbox][ttcLineChip], input[type=radio][ttcLineChip]',
  host: { class: 'ttc-line-chip__input' },
})
export class LineChipInput {}
