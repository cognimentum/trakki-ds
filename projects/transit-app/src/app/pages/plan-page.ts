import { afterNextRender, Component, computed, ElementRef, inject, Injector, input, linkedSignal, resource, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Button, Checkbox, CheckboxInput, Combobox, Loading, Message, TrackSection } from 'ttc-ds';

import { ScenarioService } from '../data/scenario.service';
import { TransitDataSource } from '../data/transit-data-source';
import { stationOptions } from '../data/trip-view';
import { Preferences } from '../preferences/preferences';

/** Plan a trip: pick two stations, then read the step-free answer and the trip. */
@Component({
  selector: 'app-plan-page',
  imports: [Button, Checkbox, CheckboxInput, Combobox, Loading, Message, TrackSection],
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

  protected submit(event: Event): void {
    event.preventDefault();
    const from = this.resolve(this.fromId(), this.fromText());
    const to = this.resolve(this.toId(), this.toText());
    const same = from.id && from.id === to.id ? 'Pick two different stations.' : undefined;
    this.errors.set({ from: from.error, to: to.error ?? same });
    if (!from.id || !to.id || same) return;
    void this.go({ from: from.id, to: to.id, stepfree: this.needStepFree() ? '1' : '0' });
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

  private focusHeading(): void {
    afterNextRender(
      () => {
        const heading = this.host.nativeElement.querySelector('h1');
        if (!heading) return;
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      },
      { injector: this.injector },
    );
  }
}
