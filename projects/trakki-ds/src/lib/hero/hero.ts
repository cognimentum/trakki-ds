import { Component, computed, input, numberAttribute } from '@angular/core';

export type LineTheme = 'base' | '1' | '2' | '3' | '4' | '5';

/**
 * Hero — the Bold-expression page hero: a full-bleed theme colour field
 * (the "line block" pattern) with a display heading, on-colour actions and
 * a route track. Matches the Figma `Hero` component. One per view.
 *
 * `line` sets `data-line` on the host, so every colour comes from the Theme
 * tokens in `themes.css` (TTC base, Line 1–5). Project actions with the
 * `actions` attribute, using `<trakki-button tone="on-colour" size="large">`.
 */
@Component({
  selector: 'trakki-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  host: {
    class: 'trakki-hero-host',
    '[attr.data-line]': 'line()',
  },
})
export class Hero {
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

  /** 1 when the Hero is the page's title (an app page); 2 inside a larger page. */
  readonly headingLevel = input(2, { transform: numberAttribute });

  protected readonly lineNumber = computed(() => (this.line() === 'base' ? '' : this.line()));
}
