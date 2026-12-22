import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, signal } from '@angular/core';

import { Icon } from '../icon/icon';
import { StatusPill } from '../status-pill/status-pill';
import { layoutTrip, TripLeg } from './trip-layout';

export type { TripAlert, TripLeg } from './trip-layout';

/**
 * Trip Line — one trip drawn as a line: start, transfers and end on the
 * track, the stops between folded, each part in its line's colour. Matches
 * the Figma `Trip line` component. Pass facts; the component decides what folds.
 */
@Component({
  selector: 'trakki-trip-line',
  imports: [NgTemplateOutlet, Icon, StatusPill],
  templateUrl: './trip-line.html',
  styleUrl: './trip-line.scss',
  host: { class: 'trakki-trip-line' },
})
export class TripLine {
  readonly legs = input.required<TripLeg[]>();

  protected readonly rows = computed(() => layoutTrip(this.legs()));
  private readonly open = signal<ReadonlySet<string>>(new Set());

  protected isOpen(id: string): boolean {
    return this.open().has(id);
  }

  protected toggle(id: string): void {
    this.open.update((set) => {
      const next = new Set(set);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }
}
