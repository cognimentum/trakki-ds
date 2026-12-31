import { Component, computed, effect, inject, input, resource } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import {
  AccessibilityStatus,
  Accordion,
  AccordionItem,
  Button,
  Card,
  CardDetail,
  Hero,
  LineStatus,
  Link,
  Loading,
  Message,
  StatusSummary,
  TrackSection,
} from 'trakki-ds';

import { LINES } from '../data/fixtures';
import type { LineNumber } from '../data/model';
import { ScenarioService } from '../data/scenario.service';
import { boardStatus, count } from '../data/status';
import { TransitDataSource } from '../data/transit-data-source';

/**
 * A station page (pattern: Union Station), step-free first: the summary
 * answers "can I get through step-free?", then elevators and escalators,
 * lines, entrances (step-free first), and the rest folded.
 */
@Component({
  selector: 'app-station-page',
  imports: [
    RouterLink,
    Hero,
    StatusSummary,
    TrackSection,
    AccessibilityStatus,
    Accordion,
    AccordionItem,
    LineStatus,
    Link,
    Card,
    CardDetail,
    Loading,
    Message,
    Button,
  ],
  templateUrl: './station-page.html',
  styleUrl: './page.scss',
  host: { '[attr.data-line]': 'station.value()?.lines?.[0] ?? "base"' },
})
export class StationPage {
  private readonly data = inject(TransitDataSource);
  private readonly scenario = inject(ScenarioService);

  /** From the route: /stations/:id */
  readonly id = input.required<string>();

  protected readonly station = resource({ params: () => ({ id: this.id() }), loader: ({ params }) => this.data.station(params.id) });
  protected readonly snapshot = resource({
    params: () => ({ scenario: this.scenario.current() }),
    loader: () => this.data.snapshot(),
  });

  protected readonly elevators = computed(() =>
    (this.snapshot.value()?.elevators ?? [])
      .filter((e) => e.stationId === this.id())
      // What riders must act on first
      .sort((a, b) => rank(a.status) - rank(b.status)),
  );
  protected readonly out = computed(() => this.elevators().filter((e) => e.status === 'out-of-service'));
  protected readonly allWorking = computed(() => this.elevators().every((e) => e.status === 'in-service'));

  protected readonly lines = computed(() => {
    const alerts = this.snapshot.value()?.alerts ?? [];
    return (this.station.value()?.lines ?? []).map((id) => {
      const line = LINES.find((l) => l.id === id)!;
      const now = alerts.filter((a) => a.line === id && a.status !== 'planned');
      return { id, name: line.name, ...boardStatus(now, !!this.snapshot.value()?.closed), detail: now[0] ? `${now[0].heading} · ${now[0].meta.split(' · ').at(-1)}` : '' };
    });
  });

  /** Step-free entrances first. */
  protected readonly entrances = computed(() => [...(this.station.value()?.entrances ?? [])].sort((a, b) => Number(b.stepFree) - Number(a.stepFree)));

  protected readonly count = count;

  constructor() {
    const title = inject(Title);
    effect(() => {
      const s = this.station.value();
      if (s) title.setTitle(`${s.name} station · Trakki`);
    });
  }

  protected lineLink(id: LineNumber): string[] {
    return ['/lines', id];
  }
}

function rank(status: string): number {
  return ['out-of-service', 'planned', 'in-service'].indexOf(status);
}
