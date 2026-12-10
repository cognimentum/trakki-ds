import type { Elevator, Line, LineNumber } from './model';
import { findRoutes, type Route, transferIds } from './trip';

export interface WayAround {
  stationId: string;
  /** Button text: "Start at Ossington". */
  label: string;
}

export interface Problem {
  place: 'start' | 'transfer' | 'end';
  stationId: string;
  reason: string;
  wayAround?: WayAround;
}

export function outage(elevators: Elevator[], stationId: string, line: LineNumber): Elevator | undefined {
  return elevators.find(
    (e) => e.device === 'elevator' && e.status === 'out-of-service' && e.stationId === stationId && (!e.line || e.line === line),
  );
}

const station = (lines: Line[], id: string) => lines.flatMap((l) => l.stations).find((s) => s.id === id)!;

/** Why this station isn't step-free on any of these lines, if it isn't. */
function reasonAt(lines: Line[], elevators: Elevator[], id: string, on: LineNumber[]): string | undefined {
  const { name, hasElevator } = station(lines, id);
  if (!hasElevator) return `${name} has no elevator.`;
  const out = on.map((line) => outage(elevators, id, line)).find(Boolean);
  if (!out) return undefined;
  return `The elevator at ${name} is out${out.until ? ` until ${out.until}` : ''}.`;
}

/** The first problem in travel order, at the start, a transfer or the end. */
export function checkStepFree(lines: Line[], elevators: Elevator[], route: Route): Problem | undefined {
  const { legs } = route;
  const first = legs[0];
  const last = legs[legs.length - 1];
  const from = first.stationIds[0];
  const to = last.stationIds[last.stationIds.length - 1];
  const works = (id: string, on: LineNumber[]) => !reasonAt(lines, elevators, id, on);
  const named = (id: string, verb: string): WayAround => ({ stationId: id, label: `${verb} ${station(lines, id).name}` });

  const startReason = reasonAt(lines, elevators, from, [first.line]);
  if (startReason) {
    const next = first.stationIds.slice(1).find((id) => id !== to && works(id, [first.line]));
    return { place: 'start', stationId: from, reason: startReason, wayAround: next ? named(next, 'Start at') : undefined };
  }

  for (let i = 1; i < legs.length; i++) {
    const id = legs[i].stationIds[0];
    const pair = [legs[i - 1].line, legs[i].line];
    const reason = reasonAt(lines, elevators, id, pair);
    if (!reason) continue;
    const other = findRoutes(lines, from, to).find((r) => {
      const at = transferIds(r)[i - 1];
      return (
        r.transfers === route.transfers &&
        r.legs[i - 1].line === pair[0] &&
        r.legs[i].line === pair[1] &&
        at !== id &&
        works(at, pair)
      );
    });
    return { place: 'transfer', stationId: id, reason, wayAround: other ? named(transferIds(other)[i - 1], 'Transfer at') : undefined };
  }

  const endReason = reasonAt(lines, elevators, to, [last.line]);
  if (endReason) {
    const back = [...last.stationIds].reverse().slice(1).find((id) => id !== from && works(id, [last.line]));
    return { place: 'end', stationId: to, reason: endReason, wayAround: back ? named(back, 'Get off at') : undefined };
  }

  return undefined;
}
