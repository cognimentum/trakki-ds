import { Component, Directive, input, ViewEncapsulation } from '@angular/core';

import { Icon, IconName } from '../icon/icon';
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
 *
 * Not a line? Only Step-free: set `icon` instead of `line` and the chip
 * shows the icon in place of the badge, in the TTC base theme (selected
 * is black): `<ttc-line-chip icon="elevator"><input type="checkbox"
 * ttcLineChip /> Step-free</ttc-line-chip>`.
 */
@Component({
  selector: 'ttc-line-chip',
  imports: [LineBadge, Icon],
  template: `
    <label class="ttc-line-chip__row">
      <ng-content select="input" />
      <span class="ttc-line-chip__pill">
        @if (line(); as line) {
          <ttc-line-badge class="ttc-line-chip__badge" [line]="line" decorative />
        } @else if (icon(); as icon) {
          <ttc-icon class="ttc-line-chip__icon" [name]="icon" size="large" />
        }
        <span class="ttc-line-chip__label"><ng-content /></span>
        <ttc-icon class="ttc-line-chip__check" name="check" weight="bold" />
      </span>
    </label>
  `,
  styleUrl: './line-chip.scss',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'ttc-line-chip',
    '[attr.data-line]': "line() ?? 'base'",
  },
})
export class LineChip {
  /** The line: its badge and its colours. */
  readonly line = input<LineNumber>();

  /** An icon in place of the badge, for the one chip that isn't a line (Step-free). */
  readonly icon = input<IconName>();
}

/** Marks the native checkbox or radio inside a `<ttc-line-chip>`. */
@Directive({
  selector: 'input[type=checkbox][ttcLineChip], input[type=radio][ttcLineChip]',
  host: { class: 'ttc-line-chip__input' },
})
export class LineChipInput {}
