import { computed, inject, Injectable, InjectionToken, signal } from '@angular/core';

import { LINES } from '../data/fixtures';
import type { LineNumber } from '../data/model';

type Storage = Pick<globalThis.Storage, 'getItem' | 'setItem'>;

/**
 * Where preferences are kept. The browser's localStorage by default; null
 * when there is none (or a test). Swap this for an account later — the
 * Preferences API stays the same.
 */
export const PREFERENCES_STORAGE = new InjectionToken<Storage | null>('PREFERENCES_STORAGE', {
  factory: () => {
    try {
      return globalThis.localStorage ?? null;
    } catch {
      return null; // reading localStorage itself can throw when it's blocked
    }
  },
});

const KEY = 'transit.preferences';

interface Saved {
  lines: LineNumber[];
  stepFree: boolean;
}

/**
 * The rider's own choices: the lines they ride and whether they need
 * step-free routes. Separate from transit data — this is theirs, not the
 * network's. Saves on every change; if storage is blocked it still works for
 * the visit and forgets on reload.
 */
@Injectable({ providedIn: 'root' })
export class Preferences {
  private readonly storage = inject(PREFERENCES_STORAGE);
  private readonly state = signal<Saved>(this.load());

  /** The rider's lines, in network order (Line 1 first). */
  readonly myLines = computed(() => this.state().lines);
  readonly stepFree = computed(() => this.state().stepFree);
  /** False on a first visit, before any line is picked. */
  readonly hasPicked = computed(() => this.state().lines.length > 0);

  has(line: LineNumber): boolean {
    return this.state().lines.includes(line);
  }

  toggleLine(line: LineNumber, on: boolean): void {
    this.update((s) => {
      const set = new Set(s.lines);
      if (on) set.add(line);
      else set.delete(line);
      return { ...s, lines: LINES.map((l) => l.id).filter((id) => set.has(id)) };
    });
  }

  setStepFree(on: boolean): void {
    this.update((s) => ({ ...s, stepFree: on }));
  }

  private update(change: (s: Saved) => Saved): void {
    this.state.update(change);
    try {
      this.storage?.setItem(KEY, JSON.stringify(this.state()));
    } catch {
      // Blocked or full: keep it for this visit only.
    }
  }

  private load(): Saved {
    const empty: Saved = { lines: [], stepFree: false };
    try {
      const raw = this.storage?.getItem(KEY);
      if (!raw) return empty;
      const saved = JSON.parse(raw) as Partial<Saved>;
      const known = new Set(LINES.map((l) => l.id));
      return {
        lines: Array.isArray(saved.lines) ? saved.lines.filter((l): l is LineNumber => known.has(l)) : [],
        stepFree: saved.stepFree === true,
      };
    } catch {
      return empty;
    }
  }
}
