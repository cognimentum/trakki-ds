import { Component, computed, input } from '@angular/core';

import { Icon, IconName } from '../icon/icon';

export type ServiceStatus = 'normal' | 'delays' | 'major-delays' | 'no-service' | 'planned';

const STATUSES: Record<ServiceStatus, { label: string; icon: IconName }> = {
  normal: { label: 'Normal service', icon: 'check-circle' },
  delays: { label: 'Delays', icon: 'clock' },
  'major-delays': { label: 'Major delays', icon: 'warning' },
  'no-service': { label: 'No service', icon: 'x-circle' },
  planned: { label: 'Planned closure', icon: 'calendar-blank' },
};

/**
 * Status Pill — service status at a glance. Matches the Figma `Status pill`
 * component set.
 *
 * Each status has a tint, a label and its own icon (check-circle normal,
 * clock delays, warning major delays, x-circle no service, calendar-blank
 * planned), so colour is never the only signal. The icon is decorative;
 * the label carries the meaning.
 *
 * Project text to replace the default label:
 * `<trakki-status-pill status="delays">Delays up to 10 min</trakki-status-pill>`.
 */
@Component({
  selector: 'trakki-status-pill',
  imports: [Icon],
  templateUrl: './status-pill.html',
  styleUrl: './status-pill.scss',
  host: {
    '[class]': "'trakki-status-pill trakki-status-pill--' + status()",
  },
})
export class StatusPill {
  readonly status = input<ServiceStatus>('normal');

  protected readonly defaultLabel = computed(() => STATUSES[this.status()].label);
  protected readonly icon = computed(() => STATUSES[this.status()].icon);
}
