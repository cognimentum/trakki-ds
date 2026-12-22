import { booleanAttribute, Component, input, numberAttribute } from '@angular/core';

import { CountBadge } from '../count-badge/count-badge';
import { RouteTrack } from '../route-track/route-track';

const optionalNumber = (v: unknown) => (v == null || v === '' ? undefined : numberAttribute(v));

/**
 * Track Section — one section of a page on the route track: an optional
 * heading (with a Count badge and an action, e.g. a Link), the projected
 * content, and a Route track with a station on the right. Stacked sections
 * continue the Hero's track. Matches the Figma `Track section` component.
 *
 * `<trakki-track-section heading="Entrances" count="3" countLabel="entrances">
 * …</trakki-track-section>`. In the heading row, `lead` goes before the
 * heading (a Line badge) and `action` at the end (a Link). With no heading
 * the content is the row and brings its own top padding (an Alert).
 * `[station]="false"` for a stretch of track with no stop.
 *
 * @contains CountBadge, RouteTrack
 */
@Component({
  selector: 'trakki-track-section',
  imports: [CountBadge, RouteTrack],
  templateUrl: './track-section.html',
  styleUrl: './track-section.scss',
  host: {
    class: 'trakki-track-section',
    '[class.trakki-track-section--heading]': '!!heading()',
  },
})
export class TrackSection {
  /** The section's name, as riders say it: "Entrances". Leave empty for a section with no heading. */
  readonly heading = input<string>();

  /** The heading's level in the page outline. */
  readonly headingLevel = input(2, { transform: numberAttribute });

  /** How many items follow. Must equal what's shown below. */
  readonly count = input(undefined, { transform: optionalNumber });

  /** What's counted, for screen readers: "entrances". */
  readonly countLabel = input('');

  /** A station on this stretch of track. */
  readonly station = input(true, { transform: booleanAttribute });
}
