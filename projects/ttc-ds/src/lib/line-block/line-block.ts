import { Component, computed, input } from '@angular/core';

export type LineTheme = 'base' | '1' | '2' | '3' | '4' | '5';

/**
 * Line block — the Bold-expression hero: a full-bleed theme colour field
 * with a display heading, on-colour actions and a route track. Matches the
 * Figma `Line Block` component.
 *
 * `line` sets `data-line` on the host, so every colour comes from the Theme
 * tokens in `themes.css` (TTC base, Line 1–5). Project actions with the
 * `actions` attribute, using `<ttc-button tone="on-colour" size="large">`.
 */
@Component({
  selector: 'ttc-line-block',
  templateUrl: './line-block.html',
  styleUrl: './line-block.scss',
  host: {
    class: 'ttc-line-block-host',
    '[attr.data-line]': 'line()',
  },
})
export class LineBlock {
  /** Theme: `base` for network-wide content, `1`–`5` for a subway line. */
  readonly line = input<LineTheme>('base');

  /** Small label above the heading, e.g. "Line 1". */
  readonly eyebrow = input<string>();

  /** The display heading (rendered as an `<h2>`). */
  readonly heading = input.required<string>();

  /** Supporting sentence under the heading. */
  readonly description = input<string>();

  /** Shows the decorative route track on the right. */
  readonly showTrack = input(true);

  protected readonly lineNumber = computed(() => (this.line() === 'base' ? '' : this.line()));
}
