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
 * checkbox (any number) or radio (one) marked `trakkiLineChip`, and the name
 * as content:
 * `<trakki-line-chip line="2"><input type="checkbox" trakkiLineChip /> Bloor-Danforth</trakki-line-chip>`.
 * The badge is decorative here — the name is the label; group chips in a
 * `<fieldset>` with a `<legend>`.
 *
 * Not a line? Only Step-free: set `icon` instead of `line` and the chip
 * shows the icon in place of the badge, in the TTC base theme (selected
 * is black): `<trakki-line-chip icon="elevator"><input type="checkbox"
 * trakkiLineChip /> Step-free</trakki-line-chip>`.
 */
@Component({
  selector: 'trakki-line-chip',
  imports: [LineBadge, Icon],
  template: `
    <label class="trakki-line-chip__row">
      <ng-content select="input" />
      <span class="trakki-line-chip__pill">
        @if (line(); as line) {
          <trakki-line-badge class="trakki-line-chip__badge" [line]="line" [size]="size() === 'compact' ? 'small' : 'default'" decorative />
        } @else if (icon(); as icon) {
          <trakki-icon class="trakki-line-chip__icon" [name]="icon" [size]="size() === 'compact' ? 'default' : 'large'" />
        }
        <span class="trakki-line-chip__label"><ng-content /></span>
        <trakki-icon class="trakki-line-chip__check" name="check" weight="bold" />
      </span>
    </label>
  `,
  styleUrl: './line-chip.scss',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'trakki-line-chip',
    '[class.trakki-line-chip--compact]': "size() === 'compact'",
    '[attr.data-line]': "line() ?? 'base'",
  },
})
export class LineChip {
  /** The line: its badge and its colours. */
  readonly line = input<LineNumber>();

  /** An icon in place of the badge, for the one chip that isn't a line (Step-free). */
  readonly icon = input<IconName>();

  /**
   * `compact` is 32px tall with a small badge and Body/S — for filter rows
   * on a phone, where a row of chips should fit (or swipe) on one line.
   */
  readonly size = input<'default' | 'compact'>('default');
}

/** Marks the native checkbox or radio inside a `<trakki-line-chip>`. */
@Directive({
  selector: 'input[type=checkbox][trakkiLineChip], input[type=radio][trakkiLineChip]',
  host: { class: 'trakki-line-chip__input' },
})
export class LineChipInput {}
