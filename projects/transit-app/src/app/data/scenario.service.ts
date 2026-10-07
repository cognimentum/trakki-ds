import { inject, Injectable, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

import { SCENARIOS, type ScenarioId } from './fixtures';

/**
 * The demo scenario, kept in the URL (`?scenario=elevator-out`) so any
 * state is one link away. Only the fixture data source reads it; a live
 * source ignores it.
 */
@Injectable({ providedIn: 'root' })
export class ScenarioService {
  private readonly router = inject(Router);
  private readonly id = signal<ScenarioId>('normal');

  /** The current scenario id. */
  readonly current = this.id.asReadonly();
  readonly all = SCENARIOS;

  constructor() {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) this.id.set(this.parse(this.router.url));
    });
  }

  /** Switch scenario, keeping the current page. */
  async select(id: ScenarioId): Promise<void> {
    await this.router.navigate([], { queryParams: { scenario: id === 'normal' ? null : id }, queryParamsHandling: 'merge' });
  }

  private parse(url: string): ScenarioId {
    const value = this.router.parseUrl(url).queryParams['scenario'];
    return SCENARIOS.some((s) => s.id === value) ? (value as ScenarioId) : 'normal';
  }
}
