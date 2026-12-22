import { booleanAttribute, Component, input } from '@angular/core';

import { LineTheme } from '../hero/hero';
import { RouteTrack } from '../route-track/route-track';
import { ServiceStatus, StatusPill } from '../status-pill/status-pill';

/**
 * Status Summary — a line's status in one row, right under the Hero:
 * Status pill, the affected stretch and when it was updated, in the line's
 * tint (`theme/subtle`) with the route track passing through. Matches the
 * Figma `Status summary` component.
 *
 * With active alerts, roll them up: the worst status and the stretches
 * (`stretch="2 alerts · Kipling → Jane · Main Street"`). All good:
 * `status="normal" stretch="All 31 stations"`.
 *
 * Set `line` to theme it; otherwise it follows the surrounding `data-line`.
 */
@Component({
  selector: 'trakki-status-summary',
  imports: [StatusPill, RouteTrack],
  templateUrl: './status-summary.html',
  styleUrl: './status-summary.scss',
  host: {
    class: 'trakki-status-summary',
    '[attr.data-line]': 'line() ?? null',
  },
})
export class StatusSummary {
  /** Theme: `base` for network-wide status, `1`–`5` for a line. */
  readonly line = input<LineTheme>();

  readonly status = input<ServiceStatus>('normal');

  /** What's affected, e.g. "Kipling → Jane" or "All 31 stations". */
  readonly stretch = input.required<string>();

  /** Freshness, e.g. "Updated 7:48 am". Hidden when empty. */
  readonly updated = input<string>();

  /** Short pill text. Defaults to the status's own label. */
  readonly label = input<string>();

  /** The route track passing through, in line with the Hero's. */
  readonly track = input(true, { transform: booleanAttribute });
}
