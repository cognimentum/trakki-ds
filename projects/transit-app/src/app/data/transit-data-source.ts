import type { Line, LineNumber, Snapshot, Station } from './model';

/**
 * What the app needs from transit data — not how it's fetched. Screens
 * inject this and never know the source. Fixtures implement it now; a live
 * TTC feed (GTFS + GTFS-realtime) implements it at milestone M6. Choose one
 * at app start with `provideTransitData()`.
 *
 * Everything is async, even fixtures, so loading and error states exist
 * from day one.
 */
export abstract class TransitDataSource {
  abstract lines(): Promise<Line[]>;
  abstract line(id: LineNumber): Promise<Line | undefined>;
  abstract station(id: string): Promise<Station | undefined>;
  /** Live status: alerts, elevators, when it was updated. */
  abstract snapshot(): Promise<Snapshot>;
}
