import type { ComboboxOption, TripLeg } from 'trakki-ds';

import type { Alert, Elevator, Line } from './model';
import { toRouteDiagram } from './route-diagram';
import { outage } from './step-free';
import type { Route } from './trip';

/** Every station once, A to Z, saying its elevator state before the rider picks. */
export function stationOptions(lines: Line[], elevators: Elevator[] | undefined): ComboboxOption[] {
  const byId = new Map<string, ComboboxOption & { hasElevator: boolean }>();
  for (const line of lines) {
    for (const s of line.stations) {
      const option = byId.get(s.id) ?? { id: s.id, label: s.name, lines: [], note: '', icon: 'elevator' as const, hasElevator: s.hasElevator };
      option.lines.push(line.id);
      byId.set(s.id, option);
    }
  }
  return [...byId.values()]
    .map(({ hasElevator, ...option }) => {
      if (!hasElevator) return { ...option, note: 'No elevator' };
      if (!elevators) return { ...option, note: 'Elevator status unknown' };
      const out = option.lines.map((line) => outage(elevators, option.id, line)).find(Boolean);
      const note = out ? `Elevator out${out.until ? ` until ${out.until}` : ''}` : 'Step-free';
      return { ...option, note };
    })
    .sort((a, b) => a.label.localeCompare(b.label));
}

export function toTripLegs(
  lines: Line[],
  route: Route,
  alerts: Alert[],
  elevators: Elevator[],
  changed?: { stationId: string; was: string },
): TripLeg[] {
  return route.legs.map((leg) => {
    const line = lines.find((l) => l.id === leg.line)!;
    const diagram = toRouteDiagram(line, alerts, elevators);
    const at = (id: string) => line.stations.findIndex((s) => s.id === id);
    const [low, high] = [at(leg.stationIds[0]), at(leg.stationIds[leg.stationIds.length - 1])].sort((a, b) => a - b);

    return {
      line: leg.line,
      toward: leg.toward,
      stations: leg.stationIds.map((id) => {
        const station = diagram.stations[at(id)];
        const out = outage(elevators, id, leg.line);
        const note = [
          out?.until ? `Until ${out.until}` : '',
          changed?.stationId === id ? `Changed from ${changed.was}` : '',
        ].filter(Boolean).join(' · ');
        return { ...station, note: note || undefined };
      }),
      // A stretch counts when the ride shares track with it, not just an end station
      alerts: diagram.stretches
        .filter((s) => Math.max(low, Math.min(at(s.from), at(s.to))) < Math.min(high, Math.max(at(s.from), at(s.to))))
        .map(({ status, label }) => ({ status, label })),
    };
  });
}
