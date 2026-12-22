import { booleanAttribute, Component, input } from '@angular/core';

/**
 * Route Track — the system's motif: the line's track (`theme/track`) in a
 * 48px column, with an optional station. Decorative, so it's hidden from
 * assistive tech. Matches the Figma `Route track` component (Foundations).
 *
 * It fills the height of its row. Put it in a 48px column with a 64px right
 * gutter — the Hero's track position — and stacked rows continue the
 * Hero's track. The station is centred on the first line of a row with
 * `inset/m` top padding (an Alert's title).
 */
@Component({
  selector: 'trakki-route-track',
  template: '@if (station()) {<span class="trakki-route-track__station"></span>}',
  styleUrl: './route-track.scss',
  host: {
    class: 'trakki-route-track',
    'aria-hidden': 'true',
  },
})
export class RouteTrack {
  /** Show a station on this stretch of track. */
  readonly station = input(false, { transform: booleanAttribute });
}
