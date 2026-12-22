import { afterNextRender, Component, computed, ElementRef, inject, Injector, input, linkedSignal, resource, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Button, Checkbox, CheckboxInput, Combobox, Loading, Message, TrackSection, TripLine } from 'trakki-ds';

import { ScenarioService } from '../data/scenario.service';
import { TransitDataSource } from '../data/transit-data-source';
import { checkStepFree, type Problem } from '../data/step-free';
import { count } from '../data/status';
import { planRoute } from '../data/trip';
import { stationOptions, toTripLegs } from '../data/trip-view';
import { Preferences } from '../preferences/preferences';

/** Plan a trip: pick two stations, then read the step-free answer and the trip. */
@Component({
  selector: 'app-plan-page',
  imports: [Button, Checkbox, CheckboxInput, Combobox, Loading, Message, TrackSection, TripLine],
  templateUrl: './plan-page.html',
  styleUrl: './plan-page.scss',
  host: { 'data-line': 'base' },
})
export class PlanPage {
  private readonly data = inject(TransitDataSource);
  private readonly scenario = inject(ScenarioService);
  private readonly router = inject(Router);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);
  private readonly prefs = inject(Preferences);

  /** From the address: /plan?from=dufferin&to=union&stepfree=1 */
  readonly from = input<string>();
  readonly to = input<string>();
  readonly stepfree = input<string>();

  protected readonly lines = resource({ loader: () => this.data.lines() });
  protected readonly snapshot = resource({
    params: () => ({ scenario: this.scenario.current() }),
    loader: () => this.data.snapshot(),
  });

  protected readonly options = computed(() =>
    stationOptions(
      this.lines.hasValue() ? this.lines.value() : [],
      this.snapshot.hasValue() ? this.snapshot.value().elevators : undefined,
    ),
  );

  protected readonly fromId = linkedSignal<string | null>(() => this.from() ?? null);
  protected readonly toId = linkedSignal<string | null>(() => this.to() ?? null);
  protected readonly fromText = signal('');
  protected readonly toText = signal('');
  /** For this trip only; the saved preference stays. */
  protected readonly needStepFree = linkedSignal(() => (this.stepfree() ? this.stepfree() === '1' : this.prefs.stepFree()));
  protected readonly errors = signal<{ from?: string; to?: string }>({});

  readonly via = input<string>();
  readonly changed = input<'start' | 'transfer' | 'end'>();
  readonly was = input<string>();

  protected readonly editing = signal(false);

  private nameOf(id: string): string {
    return this.options().find((o) => o.id === id)?.label ?? id;
  }

  /** The planned trip, when the address names one. */
  protected readonly trip = computed(() => {
    const from = this.from();
    const to = this.to();
    if (!from || !to || !this.lines.hasValue()) return undefined;
    const lines = this.lines.value();
    const route = planRoute(lines, from, to, this.via()) ?? planRoute(lines, from, to);
    return route && { route, title: `${this.nameOf(from)} → ${this.nameOf(to)}` };
  });

  protected readonly result = computed(() => {
    const trip = this.trip();
    if (!trip || !this.snapshot.hasValue() || !this.lines.hasValue()) return undefined;
    const lines = this.lines.value();
    const { alerts, elevators, closed } = this.snapshot.value();
    if (closed) return { closed };

    const problem = this.needStepFree() ? checkStepFree(lines, elevators, trip.route) : undefined;
    const heading = !this.needStepFree()
      ? `${count(trip.route.stops, 'stop')} · ${trip.route.transfers ? count(trip.route.transfers, 'transfer') : 'no transfers'}`
      : problem
        ? 'Not step-free today'
        : 'Step-free all the way';

    const was = this.was();
    const moved = { start: this.from(), transfer: this.via(), end: this.to() }[this.changed() ?? 'start'];
    const changed = this.changed() && was && moved ? { stationId: moved, was: this.nameOf(was) } : undefined;

    return { heading, problem, changed, legs: toTripLegs(lines, trip.route, alerts, elevators, changed) };
  });

  protected change(): void {
    this.editing.set(true);
    this.focusHeading();
  }

  protected useWayAround(problem: Problem): void {
    const key = { start: 'from', transfer: 'via', end: 'to' }[problem.place];
    void this.go({ [key]: problem.wayAround!.stationId, changed: problem.place, was: problem.stationId });
  }

  protected undo(): void {
    const changed = this.changed()!;
    const key = { start: 'from', transfer: 'via', end: 'to' }[changed];
    void this.go({ [key]: changed === 'transfer' ? null : this.was()!, changed: null, was: null });
  }

  protected submit(event: Event): void {
    event.preventDefault();
    const from = this.resolve(this.fromId(), this.fromText());
    const to = this.resolve(this.toId(), this.toText());
    const same = from.id && from.id === to.id ? 'Pick two different stations.' : undefined;
    this.errors.set({ from: from.error, to: to.error ?? same });
    if (!from.id || !to.id || same) {
      this.focusFirstError();
      return;
    }
    this.editing.set(false);
    void this.go({ from: from.id, to: to.id, stepfree: this.needStepFree() ? '1' : '0', via: null, changed: null, was: null });
  }

  /** A picked suggestion, or a name typed in full. */
  private resolve(id: string | null, text: string): { id?: string; error?: string } {
    const typed = text.trim();
    const found = this.options().find((o) => o.id === id || o.label.toLowerCase() === typed.toLowerCase());
    if (found) return { id: found.id };
    return { error: typed ? `No station called '${typed}'. Check the spelling.` : 'Pick a station.' };
  }

  private async go(queryParams: Record<string, string | null>): Promise<void> {
    await this.router.navigate([], { queryParams, queryParamsHandling: 'merge' });
    this.focusHeading();
  }

  private focusFirstError(): void {
    afterNextRender(() => this.host.nativeElement.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(), {
      injector: this.injector,
    });
  }

  private focusHeading(): void {
    afterNextRender(
      () => {
        const heading = this.host.nativeElement.querySelector<HTMLElement>('h1, [role="heading"][aria-level="1"]');
        if (!heading) return;
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      },
      { injector: this.injector },
    );
  }
}
