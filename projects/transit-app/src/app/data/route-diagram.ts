import type { RouteStation, RouteStretch } from 'trakki-ds';

import type { Alert, Elevator, Line } from './model';
import { worstNow } from './status';

const nameOf = (line: Line, id: string) => line.stations.find((s) => s.id === id)?.name ?? id;

/** "Kipling → Jane", "Main Street", or the heading when no place is named. */
export function alertPlaces(line: Line, alert: Alert): string {
  if (alert.stretch) return `${nameOf(line, alert.stretch.from)} → ${nameOf(line, alert.stretch.to)}`;
  return alert.stations?.map((id) => nameOf(line, id)).join(', ') ?? alert.heading;
}

/** Facts for `<trakki-route-diagram>`. Planned work stays under Coming up. */
export function toRouteDiagram(line: Line, alerts: Alert[], elevators: Elevator[]): { stations: RouteStation[]; stretches: RouteStretch[] } {
  const now = alerts.filter((a) => a.line === line.id && a.status !== 'planned');
  const out = new Set(
    elevators
      .filter((e) => e.device === 'elevator' && e.status === 'out-of-service' && (!e.line || e.line === line.id))
      .map((e) => e.stationId),
  );

  const stations = line.stations.map((s): RouteStation => {
    const own = now.filter((a) => a.stations?.includes(s.id));
    const worst = own.find((a) => a.status === worstNow(own));
    const instead = now.find((a) => a.useInstead?.includes(s.id));
    return {
      ...s,
      elevatorOut: out.has(s.id),
      status: worst?.status,
      label: worst?.stationLabel,
      note: instead && `Use this instead of ${(instead.stations ?? []).map((id) => nameOf(line, id)).join(' and ')}`,
    };
  });

  const stretches = now.flatMap((a) =>
    a.stretch ? [{ ...a.stretch, status: a.status, label: a.stationLabel ?? a.heading }] : [],
  );

  return { stations, stretches };
}
