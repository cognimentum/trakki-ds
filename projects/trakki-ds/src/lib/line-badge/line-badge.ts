import { booleanAttribute, Component, computed, input } from '@angular/core';

/** A subway / LRT line number. */
export type LineNumber = '1' | '2' | '3' | '4' | '5';
export type RouteType = 'regular' | 'express';
export type BadgeSize = 'small' | 'default' | 'large';

/**
 * Line Badge — the round line bullet (`line`) or the rectangular bus and
 * streetcar route number (`route`). Matches the Figma `Line badge` and
 * `Route badge` component sets.
 *
 * A line badge sets `data-line` on its own host, so it always shows its
 * line's colour (theme/block + theme/on-block) even inside a section themed
 * for another line — wayfinding, not theming. Turn on `ring` when it sits
 * on a block of its own colour.
 *
 * It's announced as "Line 1" / "Route 52"; set `decorative` when the line
 * or route name is already written next to it.
 */
@Component({
  selector: 'trakki-line-badge',
  template: '{{ text() }}',
  styleUrl: './line-badge.scss',
  host: {
    class: 'trakki-line-badge',
    '[class.trakki-line-badge--route]': 'isRoute()',
    '[class.trakki-line-badge--express]': "isRoute() && routeType() === 'express'",
    '[class.trakki-line-badge--ring]': 'ring() && !isRoute()',
    '[class]': "'trakki-line-badge--' + size()",
    '[attr.data-line]': 'isRoute() ? null : line()',
    '[attr.role]': "decorative() ? null : 'img'",
    '[attr.aria-label]': 'decorative() ? null : label()',
    '[attr.aria-hidden]': "decorative() ? 'true' : null",
  },
})
export class LineBadge {
  /** Subway / LRT line. Ignored when `route` is set. */
  readonly line = input<LineNumber>('1');

  /** Bus or streetcar route number, e.g. "52" — renders the rectangular route badge. */
  readonly route = input<string>();

  /** Route colour: regular (TTC red) or express (900 series, green). */
  readonly routeType = input<RouteType>('regular');

  readonly size = input<BadgeSize>('default');

  /** Outline in the line's text colour, for a badge on a block of its own colour. */
  readonly ring = input(false, { transform: booleanAttribute });

  /** Hide from assistive tech when the line or route name is already next to it. */
  readonly decorative = input(false, { transform: booleanAttribute });

  protected readonly isRoute = computed(() => !!this.route());
  protected readonly text = computed(() => this.route() || this.line());
  protected readonly label = computed(() => (this.isRoute() ? `Route ${this.route()}` : `Line ${this.line()}`));
}
