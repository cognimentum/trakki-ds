import { Component, input } from '@angular/core';

import { LineBadge, LineNumber } from '../line-badge/line-badge';
import { ServiceStatus, StatusPill } from '../status-pill/status-pill';

/**
 * Line Status — one row of the Line Status Board: line badge, name, status
 * pill, and an optional detail line (cause · timing). Matches the Figma
 * `Line status row` component set (`Detail = Off | On`).
 *
 * `name` is the line or station name; the badge supplies "Line 2", so a
 * screen reader hears "Line 2, Bloor-Danforth, Delays up to 10 min, …".
 * Project text for the detail line; leave it empty for none:
 * `<trakki-line-status line="2" name="Bloor-Danforth" status="delays"
 * label="Delays up to 10 min">Signal problem at Kipling · until 3 pm</trakki-line-status>`.
 *
 * Use inside `<trakki-line-status-board>`, which provides the list.
 */
@Component({
  selector: 'trakki-line-status',
  imports: [LineBadge, StatusPill],
  templateUrl: './line-status.html',
  styleUrl: './line-status.scss',
  host: {
    class: 'trakki-line-status',
    role: 'listitem',
  },
})
export class LineStatus {
  readonly line = input<LineNumber>('1');

  /** Line or station name, e.g. "Bloor-Danforth" or "Union". */
  readonly name = input.required<string>();

  readonly status = input<ServiceStatus>('normal');

  /** Short pill text, e.g. "Delays up to 10 min". Defaults to the status's own label. */
  readonly label = input<string>();
}
