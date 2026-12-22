import { Component, computed, effect, inject, input, resource } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Alert as AlertCard, Button, Hero, Icon, Loading, Message, RouteDiagram, StatusSummary, TrackSection } from 'trakki-ds';

import type { LineNumber } from '../data/model';
import { alertPlaces, toRouteDiagram } from '../data/route-diagram';
import { ScenarioService } from '../data/scenario.service';
import { count, worstNow } from '../data/status';
import { TransitDataSource } from '../data/transit-data-source';
import { Preferences } from '../preferences/preferences';

/**
 * A line page (pattern: Line Status): the line's status in the summary,
 * what's happening now on the track, what's coming up, then every station on the route diagram.
 */
@Component({
  selector: 'app-line-page',
  imports: [Hero, StatusSummary, TrackSection, AlertCard, RouteDiagram, Loading, Message, Button, Icon],
  templateUrl: './line-page.html',
  styleUrl: './page.scss',
  host: { '[attr.data-line]': 'id()' },
})
export class LinePage {
  private readonly data = inject(TransitDataSource);
  private readonly scenario = inject(ScenarioService);
  protected readonly prefs = inject(Preferences);

  /** From the route: /lines/:id */
  readonly id = input.required<LineNumber>();

  protected readonly line = resource({ params: () => ({ id: this.id() }), loader: ({ params }) => this.data.line(params.id) });
  protected readonly snapshot = resource({
    params: () => ({ scenario: this.scenario.current() }),
    loader: () => this.data.snapshot(),
  });

  private readonly live = computed(() => (this.snapshot.hasValue() ? this.snapshot.value() : undefined));
  private readonly alerts = computed(() => (this.live()?.alerts ?? []).filter((a) => a.line === this.id()));
  protected readonly now = computed(() => this.alerts().filter((a) => a.status !== 'planned'));
  protected readonly upcoming = computed(() => this.alerts().filter((a) => a.status === 'planned'));

  protected readonly summary = computed(() => {
    const now = this.now();
    const line = this.line.value();
    if (!now.length || !line) return { status: 'normal' as const, stretch: 'Every station on the line' };
    return { status: worstNow(now), stretch: `${count(now.length, 'alert')} · ${now.map((a) => alertPlaces(line, a)).join(' · ')}` };
  });

  protected readonly diagram = computed(() => {
    const line = this.line.value();
    if (!line) return undefined;
    const live = this.live();
    return toRouteDiagram(line, live?.closed ? [] : this.alerts(), live?.elevators ?? []);
  });

  constructor() {
    const title = inject(Title);
    effect(() => {
      const line = this.line.value();
      if (line) title.setTitle(`Line ${line.id} ${line.name} · Trakki`);
    });
  }
}
