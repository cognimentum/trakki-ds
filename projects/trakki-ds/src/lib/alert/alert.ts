import { Component, computed, input, numberAttribute } from '@angular/core';

import { LineBadge, LineNumber } from '../line-badge/line-badge';
import { ServiceStatus, StatusPill } from '../status-pill/status-pill';

export type AlertExpression = 'default' | 'bold' | 'plain';

/**
 * Alert — a service alert: what's wrong, where, what to do and until when.
 * Matches the Figma `Alert` component set (Expression × Status).
 *
 * - **Default**: a white card with an edge in the severity colour (4px on
 *   the left). For lists and network pages.
 * - **Bold**: a block in the line's colour (Theme tokens via `data-line`,
 *   TTC base when there's no line), with the badge's ring on. Use once, on
 *   a line's own page.
 * - **Plain**: no card, no edge, no side padding — text on the page. For a
 *   line page's active alerts, each in a row beside a `<trakki-route-track
 *   station>` under the Status Summary.
 *
 * Severity is always named by the Status pill (label + icon); the edge and
 * block colours are extra signals. Leave `line` empty for a network-wide
 * alert. Project the body text:
 * `<trakki-alert line="2" status="delays" heading="Signal problem at Kipling"
 * meta="Posted 1:52 pm · until 3 pm">Allow an extra 10 minutes.</trakki-alert>`.
 *
 * It's an article with a heading, not `role="alert"` — it never interrupts
 * a screen reader.
 */
@Component({
  selector: 'trakki-alert',
  imports: [LineBadge, StatusPill],
  templateUrl: './alert.html',
  styleUrl: './alert.scss',
  host: {
    role: 'article',
    '[class]': "'trakki-alert trakki-alert--' + expression() + ' trakki-alert--' + status()",
    '[attr.data-line]': "isBold() ? (line() ?? 'base') : null",
  },
})
export class Alert {
  /** Subway / LRT line. Leave empty for a network-wide alert (no badge). */
  readonly line = input<LineNumber>();

  readonly status = input.required<ServiceStatus>();

  /** What's wrong and where, e.g. "Signal problem at Kipling". */
  readonly heading = input.required<string>();

  /** When, e.g. "Posted 1:52 pm · until 3 pm". Hidden when empty. */
  readonly meta = input<string>();

  /** Short pill text, e.g. "Delays up to 10 min". Defaults to the status's own label. */
  readonly label = input<string>();

  readonly expression = input<AlertExpression>('default');

  readonly headingLevel = input(3, { transform: numberAttribute });

  protected readonly isBold = computed(() => this.expression() === 'bold');
}
