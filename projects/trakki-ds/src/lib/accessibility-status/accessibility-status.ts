import { Component, computed, input, numberAttribute } from '@angular/core';

import { Icon } from '../icon/icon';
import { LineBadge, LineNumber } from '../line-badge/line-badge';
import { ServiceStatus, StatusPill } from '../status-pill/status-pill';

export type AccessibilityDevice = 'elevator' | 'escalator-up' | 'escalator-down';
export type AccessibilityState = 'out-of-service' | 'planned' | 'in-service';

const STATES: Record<AccessibilityState, { pill: ServiceStatus; label: string }> = {
  'out-of-service': { pill: 'no-service', label: 'Out of service' },
  planned: { pill: 'planned', label: 'Planned work' },
  'in-service': { pill: 'normal', label: 'In service' },
};

/**
 * Accessibility Status — one elevator or escalator: what and where, its
 * status, what to do instead, until when. Matches the Figma
 * `Accessibility status` set. Plain on purpose: it's the one alert a rider
 * can't work around.
 *
 * The status reuses the Status pill (Out of service looks like No service),
 * so severity reads the same everywhere. Project the alternative — the line
 * that matters most:
 * `<trakki-accessibility-status device="elevator" status="out-of-service"
 * location="Elevator to the Line 1 platform · Union" until="Oct 12" line="1">
 * Use the elevator at the Front Street entrance.</trakki-accessibility-status>`.
 *
 * An article with a heading (level 3 by default), not `role="alert"`.
 */
@Component({
  selector: 'trakki-accessibility-status',
  imports: [Icon, LineBadge, StatusPill],
  templateUrl: './accessibility-status.html',
  styleUrl: './accessibility-status.scss',
  host: {
    class: 'trakki-accessibility-status',
    role: 'article',
  },
})
export class AccessibilityStatus {
  readonly device = input<AccessibilityDevice>('elevator');

  readonly status = input.required<AccessibilityState>();

  /** Which device and where: "Elevator to the Line 1 platform · Union". */
  readonly location = input.required<string>();

  /** Until when, e.g. "Oct 12" — shown as "Until Oct 12". */
  readonly until = input<string>();

  /** Freshness, e.g. "Updated 7:48 am". */
  readonly updated = input<string>();

  /** The line whose platform it serves (decorative — the location says it). */
  readonly line = input<LineNumber>();

  readonly headingLevel = input(3, { transform: numberAttribute });

  protected readonly pill = computed(() => STATES[this.status()]);
  protected readonly meta = computed(() =>
    [this.until() ? `Until ${this.until()}` : '', this.updated() ?? ''].filter(Boolean).join(' · '),
  );
}
