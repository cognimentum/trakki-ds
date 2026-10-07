import { Component, computed, effect, inject, input, resource } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Alert as AlertCard, Button, Hero, Icon, LineStatus, LineStatusBoard, Loading, Message, StatusSummary, TrackSection } from 'ttc-ds';

import type { LineNumber } from '../data/model';
import { ScenarioService } from '../data/scenario.service';
import { count, worstNow } from '../data/status';
import { TransitDataSource } from '../data/transit-data-source';
import { Preferences } from '../preferences/preferences';

/**
 * A line page (pattern: Line Status): the line's status in the summary,
 * what's happening now on the track, what's coming up, then its stations.
 */
@Component({
  selector: 'app-line-page',
  imports: [Hero, StatusSummary, TrackSection, AlertCard, LineStatusBoard, LineStatus, Loading, Message, Button, Icon],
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

  private readonly alerts = computed(() => (this.snapshot.value()?.alerts ?? []).filter((a) => a.line === this.id()));
  protected readonly now = computed(() => this.alerts().filter((a) => a.status !== 'planned'));
  protected readonly upcoming = computed(() => this.alerts().filter((a) => a.status === 'planned'));

  protected readonly summary = computed(() => {
    const now = this.now();
    if (!now.length) return { status: 'normal' as const, stretch: 'Every station on the line' };
    const stretches = now.map((a) => (a.stations && a.stations.length > 1 ? `${a.stations[0]} → ${a.stations.at(-1)}` : (a.stations?.[0] ?? a.heading)));
    return { status: worstNow(now), stretch: `${count(now.length, 'alert')} · ${stretches.join(' · ')}` };
  });

  protected readonly stops = computed(() =>
    (this.line.value()?.stops ?? []).map((name) => {
      const alert = this.now().find((a) => a.stations?.includes(name));
      return { name, status: alert?.status ?? 'normal', label: alert?.stationLabel, detail: alert?.heading };
    }),
  );

  constructor() {
    const title = inject(Title);
    effect(() => {
      const line = this.line.value();
      if (line) title.setTitle(`Line ${line.id} ${line.name} · Transit`);
    });
  }
}
