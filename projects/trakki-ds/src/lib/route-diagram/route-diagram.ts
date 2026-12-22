import { NgTemplateOutlet } from '@angular/common';
import { booleanAttribute, Component, computed, effect, input, signal } from '@angular/core';

import { Icon } from '../icon/icon';
import { LineBadge, LineNumber } from '../line-badge/line-badge';
import { StatusPill } from '../status-pill/status-pill';
import { layoutRoute, RouteRow, RouteStation, RouteStretch } from './route-layout';

export type { RouteStation, RouteStretch } from './route-layout';

type Fold = Extract<RouteRow, { kind: 'fold' }>;

/**
 * Route Diagram — a whole line on a phone: stations on the track, quiet
 * stretches folded, each affected stretch as one block. Matches the Figma
 * `Route diagram` component.
 *
 * Pass facts; the component decides what folds. With `stepFree`, a station
 * with an elevator out of service gets its own row.
 */
@Component({
  selector: 'trakki-route-diagram',
  imports: [NgTemplateOutlet, Icon, LineBadge, StatusPill],
  templateUrl: './route-diagram.html',
  styleUrl: './route-diagram.scss',
  host: { class: 'trakki-route-diagram', '[attr.data-line]': 'line()' },
})
export class RouteDiagram {
  readonly line = input.required<LineNumber>();
  readonly heading = input.required<string>();
  readonly headingLevel = input(2);
  /** In line order. */
  readonly stations = input.required<RouteStation[]>();
  readonly stretches = input<RouteStretch[]>([]);
  readonly stepFree = input(false, { transform: booleanAttribute });
  /** Start with every folded row open. */
  readonly openAll = input(false, { transform: booleanAttribute });

  protected readonly layout = computed(() => layoutRoute(this.stations(), this.stretches(), this.stepFree()));
  private readonly toggled = signal<ReadonlySet<string>>(new Set());

  constructor() {
    effect(() => {
      for (const s of this.layout().unknown) console.warn(`trakki-route-diagram: no station "${s.from}" or "${s.to}" on this line.`);
    });
  }

  protected isOpen(id: string): boolean {
    return this.toggled().has(id) !== this.openAll();
  }

  protected toggle(id: string): void {
    this.toggled.update((set) => {
      const next = new Set(set);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }

  protected isEnd(station: RouteStation, which: 'first' | 'last'): boolean {
    const all = this.stations();
    return station === (which === 'first' ? all[0] : all.at(-1));
  }

  protected detail(fold: Fold): string {
    const parts: string[] = [];
    if (fold.elevatorsOut) parts.push(`${fold.elevatorsOut} ${fold.elevatorsOut === 1 ? 'elevator' : 'elevators'} out`);
    if (fold.withoutElevator) {
      parts.push(`${fold.withoutElevator} without ${fold.withoutElevator === 1 ? 'an elevator' : 'elevators'}`);
    }
    return parts.join(' · ');
  }
}
