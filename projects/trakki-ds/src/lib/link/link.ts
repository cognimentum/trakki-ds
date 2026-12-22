import { Component, input, ViewEncapsulation } from '@angular/core';

import { Icon } from '../icon/icon';

export type LinkVariant = 'inline' | 'standalone';
export type LinkTone = 'default' | 'on-colour';

/**
 * Link — takes the rider somewhere: another page, or more detail. Body
 * text colour (`text/link`) with an underline, so colour is never the only
 * signal. Matches the Figma `Link` set.
 *
 * Put it on a real anchor, so routing, middle-click and screen readers
 * work as for any link: `<a trakkiLink href="/lines/1">Line 1 page</a>`.
 * `variant="standalone"` (SemiBold + arrow) is for "go somewhere" links on
 * their own; `tone="on-colour"` for a Hero or a line block. Hover thickens
 * the underline and slides the arrow; the slide is off under reduced motion.
 *
 * Use a Button to do something; a link to go somewhere.
 */
@Component({
  selector: 'a[trakkiLink]',
  imports: [Icon],
  template: `
    <ng-content />
    @if (variant() === 'standalone') {
      <trakki-icon class="trakki-link__arrow" name="arrow-right" weight="bold" />
    }
  `,
  styleUrl: './link.scss',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'trakki-link',
    '[class.trakki-link--standalone]': "variant() === 'standalone'",
    '[class.trakki-link--on-colour]': "tone() === 'on-colour'",
  },
})
export class Link {
  readonly variant = input<LinkVariant>('inline');

  readonly tone = input<LinkTone>('default');
}
