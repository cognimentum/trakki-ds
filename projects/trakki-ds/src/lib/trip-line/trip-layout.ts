import type { LineNumber } from '../line-badge/line-badge';
import type { RouteStation } from '../route-diagram/route-layout';
import type { ServiceStatus } from '../status-pill/status-pill';

export interface TripAlert {
  status: ServiceStatus;
  label: string;
}

export interface TripLeg {
  line: LineNumber;
  /** "Kennedy" */
  toward: string;
  /** Boarding to getting off, both included. */
  stations: RouteStation[];
  /** Affected stretches on this ride. */
  alerts?: TripAlert[];
}

export type TripRow =
  | { kind: 'station'; id: string; line: LineNumber; station: RouteStation; transferTo?: LineNumber; end?: 'first' | 'last' }
  | { kind: 'ride'; id: string; line: LineNumber; toward: string; stops: number; between: RouteStation[]; alerts: TripAlert[] };

/** A transfer station is on two lines: keep what either says is wrong. */
const merge = (a: RouteStation, b: RouteStation): RouteStation => ({
  ...a,
  elevatorOut: a.elevatorOut || b.elevatorOut,
  status: a.status ?? b.status,
  label: a.status ? a.label : b.label,
  note: a.note ?? b.note,
});

/** Start, transfers, end and problem stations get rows; the rest ride between them. */
export function layoutTrip(legs: TripLeg[]): TripRow[] {
  const rows: TripRow[] = [];
  legs.forEach((leg, i) => {
    const { stations, line, toward } = leg;
    const next = legs[i + 1];
    if (i === 0) rows.push({ kind: 'station', id: stations[0].id, line, station: stations[0], end: 'first' });

    let from = 0;
    for (let k = 1; k < stations.length; k++) {
      const station = stations[k];
      const last = k === stations.length - 1;
      if (!last && !station.status && !station.elevatorOut && !station.note) continue;

      rows.push({
        kind: 'ride',
        id: `ride-${stations[from].id}`,
        line,
        toward,
        stops: k - from,
        between: stations.slice(from + 1, k),
        alerts: from === 0 ? (leg.alerts ?? []) : [],
      });
      if (last && next) {
        rows.push({ kind: 'station', id: station.id, line: next.line, station: merge(station, next.stations[0]), transferTo: next.line });
      } else {
        rows.push({ kind: 'station', id: station.id, line, station, end: last ? 'last' : undefined });
      }
      from = k;
    }
  });
  return rows;
}
