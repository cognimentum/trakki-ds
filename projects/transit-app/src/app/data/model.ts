// Domain types: the only shapes screens know. A data source (fixtures
// now, a live feed later) translates whatever it reads into these.
import type { AccessibilityDevice, AccessibilityState, LineNumber, ServiceStatus } from 'ttc-ds';

export type { LineNumber, ServiceStatus };

export interface Line {
  id: LineNumber;
  /** "Yonge-University" — the badge says "Line 1". */
  name: string;
  /** "38 stations from Finch to Vaughan Metropolitan Centre, via Union." */
  description: string;
  /** Stations shown on the line page, in order. */
  stops: string[];
}

export type AlertType = 'delay' | 'closure' | 'elevator' | 'escalator';

export interface Alert {
  id: string;
  line: LineNumber;
  type: AlertType;
  status: ServiceStatus;
  heading: string;
  body: string;
  /** "Posted 7:42 am · until 9 am" */
  meta: string;
  /** Stations this alert affects, for the line page. */
  stations?: string[];
  /** Short pill text for affected stations: "Delays up to 10 min", "Not stopping". */
  stationLabel?: string;
}

export interface Elevator {
  id: string;
  stationId: string;
  line?: LineNumber;
  device: AccessibilityDevice;
  status: AccessibilityState;
  location: string;
  /** What to do instead, when it's not in service. */
  alternative?: string;
  until?: string;
}

export interface Entrance {
  name: string;
  stepFree: boolean;
  hours: string;
  where: string;
}

export interface Station {
  id: string;
  name: string;
  lines: LineNumber[];
  description: string;
  entrances: Entrance[];
  hours: string;
  connections?: string;
  facilities: string;
}

/** Everything that changes minute to minute. */
export interface Snapshot {
  /** "Updated 7:48 am" */
  updated: string;
  alerts: Alert[];
  elevators: Elevator[];
  /** Set when the whole subway is closed (night). */
  closed?: { heading: string; body: string };
}
