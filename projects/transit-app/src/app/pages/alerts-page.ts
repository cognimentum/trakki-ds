import { Component, computed, inject, resource, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  AccessibilityStatus,
  Alert as AlertCard,
  Button,
  Hero,
  LineBadge,
  LineChip,
  LineChipInput,
  Link,
  Loading,
  Message,
  Segment,
  SegmentedControl,
  SegmentInput,
  StatusSummary,
  TrackSection,
  FieldGroup,
} from 'trakki-ds';

import { LINES } from '../data/fixtures';
import type { Alert, Elevator, LineNumber } from '../data/model';
import { ScenarioService } from '../data/scenario.service';
import { count, worstNow } from '../data/status';
import { TransitDataSource } from '../data/transit-data-source';

type Group = { key: string; heading: string; noun: string; line?: LineNumber; alerts: Alert[]; elevators: Elevator[] };

/**
 * All alerts — every subway alert in one place (pattern: All Alerts).
 * My lines filter it; the grouping switch shows it by type or by line.
 * Every count equals the rows below it.
 */
@Component({
  selector: 'app-alerts-page',
  imports: [
    FieldGroup,
    RouterLink,
    Hero,
    StatusSummary,
    LineChip,
    LineChipInput,
    SegmentedControl,
    Segment,
    SegmentInput,
    TrackSection,
    AlertCard,
    AccessibilityStatus,
    LineBadge,
    Link,
    Loading,
    Message,
    Button,
  ],
  templateUrl: './alerts-page.html',
  styleUrl: './page.scss',
  host: { 'data-line': 'base' },
})
export class AlertsPage {
  private readonly data = inject(TransitDataSource);
  private readonly scenario = inject(ScenarioService);

  protected readonly lines = LINES;
  protected readonly myLines = signal<ReadonlySet<LineNumber>>(new Set(['1', '2']));
  protected readonly stepFree = signal(false);
  protected readonly groupBy = signal<'type' | 'line'>('type');

  protected readonly snapshot = resource({
    params: () => ({ scenario: this.scenario.current() }),
    loader: () => this.data.snapshot(),
  });

  private readonly visibleAlerts = computed(() =>
    this.stepFree() ? [] : (this.snapshot.value()?.alerts ?? []).filter((a) => this.myLines().has(a.line)),
  );
  private readonly visibleElevators = computed(() =>
    (this.snapshot.value()?.elevators ?? []).filter((e) => e.status !== 'in-service' && (!e.line || this.myLines().has(e.line) || this.stepFree())),
  );

  protected readonly total = computed(() => this.visibleAlerts().length + this.visibleElevators().length);

  protected readonly summary = computed(() => {
    const alerts = this.visibleAlerts();
    const elevators = this.visibleElevators();
    const status = elevators.some((e) => e.status === 'out-of-service') && worstNow(alerts) === 'normal' ? 'no-service' : worstNow(alerts);
    const parts = [
      count(alerts.filter((a) => a.type === 'delay').length, 'delay'),
      count(elevators.length, 'elevator'),
      count(alerts.filter((a) => a.type === 'closure').length, 'closure'),
    ].filter((p) => !p.startsWith('0 '));
    return { status, stretch: `${count(this.total(), 'alert')} on your lines${parts.length ? ' · ' + parts.join(', ') : ''}` };
  });

  protected readonly groups = computed<Group[]>(() => {
    const alerts = this.visibleAlerts();
    const elevators = this.visibleElevators();
    if (this.groupBy() === 'type') {
      return [
        { key: 'delay', heading: 'Delays', noun: 'delays', alerts: alerts.filter((a) => a.type === 'delay'), elevators: [] },
        { key: 'elevator', heading: 'Elevators', noun: 'elevators out of service', alerts: [], elevators },
        { key: 'closure', heading: 'Closures', noun: 'closures', alerts: alerts.filter((a) => a.type === 'closure'), elevators: [] },
      ].filter((g) => g.alerts.length + g.elevators.length > 0);
    }
    return LINES.filter((l) => this.myLines().has(l.id))
      .map((l) => ({
        key: l.id,
        heading: l.name,
        noun: 'alerts',
        line: l.id,
        alerts: alerts.filter((a) => a.line === l.id),
        elevators: elevators.filter((e) => e.line === l.id),
      }))
      .filter((g) => g.alerts.length + g.elevators.length > 0);
  });

  protected readonly otherLines = computed(() => {
    const all = this.snapshot.value()?.alerts ?? [];
    return LINES.filter((l) => !this.myLines().has(l.id) && all.some((a) => a.line === l.id)).map((l) => `Line ${l.id} ${l.name}`);
  });

  protected toggleLine(id: LineNumber, on: boolean): void {
    this.myLines.update((set) => {
      const next = new Set(set);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  protected showAll(): void {
    this.myLines.set(new Set(LINES.map((l) => l.id)));
  }
}
