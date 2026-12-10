import type { Line, LineNumber } from './model';

export interface Leg {
  line: LineNumber;
  /** The end of the line in the direction of travel: "Kennedy". */
  toward: string;
  /** Boarding to getting off, both included. */
  stationIds: string[];
}

export interface Route {
  legs: Leg[];
  stops: number;
  transfers: number;
}

/** Where each leg after the first begins. */
export const transferIds = (route: Route): string[] => route.legs.slice(1).map((l) => l.stationIds[0]);

function ride(line: Line, from: string, to: string): Leg | undefined {
  const a = line.stations.findIndex((s) => s.id === from);
  const b = line.stations.findIndex((s) => s.id === to);
  if (a < 0 || b < 0 || a === b) return undefined;
  const stationIds = line.stations.slice(Math.min(a, b), Math.max(a, b) + 1).map((s) => s.id);
  if (a > b) stationIds.reverse();
  const end = line.stations[a < b ? line.stations.length - 1 : 0];
  return { line: line.id, toward: end.name, stationIds };
}

const spadinas = (r: Route) => transferIds(r).filter((id) => id === 'spadina').length;

/** Every way that uses each line once: fewest transfers, then fewest stops, St George before Spadina. */
export function findRoutes(lines: Line[], from: string, to: string): Route[] {
  const found: Route[] = [];
  if (from === to) return found;

  const walk = (at: string, used: LineNumber[], legs: Leg[]) => {
    for (const line of lines) {
      if (used.includes(line.id) || !line.stations.some((s) => s.id === at)) continue;
      const last = ride(line, at, to);
      if (last) {
        const all = [...legs, last];
        found.push({ legs: all, transfers: all.length - 1, stops: all.reduce((n, l) => n + l.stationIds.length - 1, 0) });
        continue;
      }
      for (const station of line.stations.filter((s) => s.transfers.length)) {
        const leg = ride(line, at, station.id);
        if (leg) walk(station.id, [...used, line.id], [...legs, leg]);
      }
    }
  };
  walk(from, [], []);

  return found.sort((a, b) => a.transfers - b.transfers || a.stops - b.stops || spadinas(a) - spadinas(b));
}

export function planRoute(lines: Line[], from: string, to: string, via?: string): Route | undefined {
  return findRoutes(lines, from, to).find((r) => !via || transferIds(r).includes(via));
}
