import type { LineNumber } from '../line-badge/line-badge';
import type { ServiceStatus } from '../status-pill/status-pill';

export interface RouteStation {
  id: string;
  name: string;
  transfers: LineNumber[];
  hasElevator: boolean;
  elevatorOut?: boolean;
  status?: ServiceStatus;
  /** Pill text for `status`: "Not stopping". */
  label?: string;
  /** "Use this instead of Main Street" */
  note?: string;
}

export interface RouteStretch {
  /** Station ids, in either order. */
  from: string;
  to: string;
  status: ServiceStatus;
  label: string;
}

export type RouteRow =
  | { kind: 'station'; station: RouteStation }
  | { kind: 'fold'; id: string; stations: RouteStation[]; withoutElevator: number; elevatorsOut: number };

export interface RouteBlock {
  id: string;
  /** Empty for a block with nothing wrong. */
  stretches: RouteStretch[];
  from?: RouteStation;
  to?: RouteStation;
  rows: RouteRow[];
}

export interface RouteLayout {
  blocks: RouteBlock[];
  /** Stretches naming a station that isn't on this line. */
  unknown: RouteStretch[];
}

interface Range {
  start: number;
  end: number;
  stretches: RouteStretch[];
}

/** Decides what stays visible, what folds and which stations share a block. */
export function layoutRoute(stations: RouteStation[], stretches: RouteStretch[] = [], stepFree = false): RouteLayout {
  const index = new Map(stations.map((s, i) => [s.id, i]));
  const unknown: RouteStretch[] = [];
  const ends = new Set([0, stations.length - 1]);

  const found: Range[] = [];
  for (const stretch of stretches) {
    const a = index.get(stretch.from);
    const b = index.get(stretch.to);
    if (a === undefined || b === undefined) {
      unknown.push(stretch);
      continue;
    }
    found.push({ start: Math.min(a, b), end: Math.max(a, b), stretches: [stretch] });
    ends.add(a).add(b);
  }

  const ranges: Range[] = [];
  for (const next of found.sort((x, y) => x.start - y.start)) {
    const last = ranges.at(-1);
    if (last && next.start <= last.end) {
      last.end = Math.max(last.end, next.end);
      last.stretches.push(...next.stretches);
    } else {
      ranges.push(next);
    }
  }

  const stays = (s: RouteStation, i: number) =>
    ends.has(i) || s.transfers.length > 0 || !!s.status || !!s.note || (stepFree && !!s.elevatorOut);

  const rows = (start: number, end: number): RouteRow[] => {
    const out: RouteRow[] = [];
    let hidden: RouteStation[] = [];
    const flush = () => {
      if (hidden.length === 1) out.push({ kind: 'station', station: hidden[0] });
      else if (hidden.length) {
        out.push({
          kind: 'fold',
          id: `fold-${hidden[0].id}`,
          stations: hidden,
          withoutElevator: hidden.filter((s) => !s.hasElevator).length,
          elevatorsOut: hidden.filter((s) => s.elevatorOut).length,
        });
      }
      hidden = [];
    };
    for (let i = start; i <= end; i++) {
      if (stays(stations[i], i)) {
        flush();
        out.push({ kind: 'station', station: stations[i] });
      } else {
        hidden.push(stations[i]);
      }
    }
    flush();
    return out;
  };

  const blocks: RouteBlock[] = [];
  let cursor = 0;
  const plain = (end: number) => {
    if (end >= cursor) blocks.push({ id: `plain-${cursor}`, stretches: [], rows: rows(cursor, end) });
  };
  for (const range of ranges) {
    plain(range.start - 1);
    blocks.push({
      id: `stretch-${range.start}`,
      stretches: range.stretches,
      from: stations[range.start],
      to: stations[range.end],
      rows: rows(range.start, range.end),
    });
    cursor = range.end + 1;
  }
  plain(stations.length - 1);

  return { blocks, unknown };
}
