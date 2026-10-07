import { inject, Injectable, InjectionToken } from '@angular/core';

import { LINES, SCENARIOS, STATIONS } from './fixtures';
import type { Line, LineNumber, Snapshot, Station } from './model';
import { ScenarioService } from './scenario.service';
import { TransitDataSource } from './transit-data-source';

/** How long fixtures take to answer, so they behave like a network. */
export const FIXTURE_DELAY = new InjectionToken<number>('FIXTURE_DELAY', { factory: () => 300 });

/** Answers from the fixtures, following the demo scenario in the URL. */
@Injectable()
export class FixtureDataSource extends TransitDataSource {
  private readonly scenario = inject(ScenarioService);
  private readonly delay = inject(FIXTURE_DELAY);

  async lines(): Promise<Line[]> {
    await this.wait();
    return LINES;
  }

  async line(id: LineNumber): Promise<Line | undefined> {
    await this.wait();
    return LINES.find((l) => l.id === id);
  }

  async station(id: string): Promise<Station | undefined> {
    await this.wait();
    return STATIONS.find((s) => s.id === id);
  }

  async snapshot(): Promise<Snapshot> {
    await this.wait();
    const scenario = SCENARIOS.find((s) => s.id === this.scenario.current()) ?? SCENARIOS[0];
    if (scenario.fails) throw new Error('Live status is unavailable.');
    return scenario.snapshot;
  }

  private wait(): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, this.delay));
  }
}
