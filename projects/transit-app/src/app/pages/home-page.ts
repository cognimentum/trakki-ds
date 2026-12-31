import { Component, computed, inject, resource, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  AccessibilityStatus,
  Alert as AlertCard,
  Button,
  Checkbox,
  CheckboxInput,
  Hero,
  LineChip,
  LineChipInput,
  LineStatus,
  LineStatusBoard,
  Link,
  Loading,
  Message,
  StatusSummary,
  TrackSection,
  FieldGroup,
} from 'trakki-ds';

import { LINES } from '../data/fixtures';
import type { LineNumber } from '../data/model';
import { ScenarioService } from '../data/scenario.service';
import { boardStatus, count, worstNow } from '../data/status';
import { TransitDataSource } from '../data/transit-data-source';
import { Preferences } from '../preferences/preferences';

/**
 * Home / My lines — only the lines the rider picked. First visit: pick them
 * (saved at once). Then: a summary, step-free outages first when the
 * preference is on, what's happening now, and a board of their lines. All
 * running: a warm all-clear. Planned closures on their lines come last, in
 * Coming up.
 */
@Component({
  selector: 'app-home-page',
  imports: [
    FieldGroup,
    RouterLink,
    Hero,
    StatusSummary,
    TrackSection,
    Message,
    LineChip,
    LineChipInput,
    Checkbox,
    CheckboxInput,
    AlertCard,
    AccessibilityStatus,
    LineStatusBoard,
    LineStatus,
    Link,
    Loading,
    Button,
  ],
  templateUrl: './home-page.html',
  styleUrl: './page.scss',
  host: { 'data-line': 'base' },
})
export class HomePage {
  private readonly data = inject(TransitDataSource);
  private readonly scenario = inject(ScenarioService);
  protected readonly prefs = inject(Preferences);
  protected readonly lines = LINES;
  /** Shows the line picker again after the first visit. */
  protected readonly editing = signal(false);

  protected readonly snapshot = resource({
    params: () => ({ scenario: this.scenario.current() }),
    loader: () => this.data.snapshot(),
  });

  private readonly mine = computed(() => new Set(this.prefs.myLines()));
  protected readonly now = computed(() =>
    (this.snapshot.value()?.alerts ?? []).filter((a) => this.mine().has(a.line) && a.status !== 'planned'),
  );
  /** Planned closures on the rider's lines, kept apart from what's happening now. */
  protected readonly upcoming = computed(() =>
    (this.snapshot.value()?.alerts ?? []).filter((a) => this.mine().has(a.line) && a.status === 'planned'),
  );
  protected readonly elevatorsOut = computed(() =>
    (this.snapshot.value()?.elevators ?? []).filter((e) => e.status !== 'in-service' && e.line && this.mine().has(e.line)),
  );
  protected readonly allClear = computed(() => this.now().length === 0 && this.elevatorsOut().length === 0);

  protected readonly summary = computed(() => {
    const names = LINES.filter((l) => this.mine().has(l.id)).map((l) => l.name);
    if (this.allClear()) return { status: 'normal' as const, stretch: names.join(' and ') };
    const status = worstNow(this.now()) === 'normal' ? ('no-service' as const) : worstNow(this.now());
    const label = worstNow(this.now()) === 'normal' ? 'Elevator out' : undefined;
    return { status, label, stretch: `${count(this.now().length + this.elevatorsOut().length, 'alert')} on your lines` };
  });

  protected readonly board = computed(() =>
    LINES.filter((l) => this.mine().has(l.id)).map((l) => {
      const now = this.now().filter((a) => a.line === l.id);
      return { id: l.id, name: l.name, ...boardStatus(now, !!this.snapshot.value()?.closed), detail: now[0]?.heading ?? '' };
    }),
  );

  protected toggle(line: LineNumber, on: boolean): void {
    this.prefs.toggleLine(line, on);
  }
}
