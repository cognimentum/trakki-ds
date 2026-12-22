import { layoutRoute, RouteLayout, RouteStation, RouteStretch } from './route-layout';

const station = (id: string, more: Partial<RouteStation> = {}): RouteStation => ({
  id, name: id.toUpperCase(), transfers: [], hasElevator: true, ...more,
});
/** a b c d e f g h */
const line = (more: Record<string, Partial<RouteStation>> = {}) => [...'abcdefgh'].map((id) => station(id, more[id]));
const delay = (from: string, to: string): RouteStretch => ({ from, to, status: 'delays', label: 'Delays up to 10 min' });

/** "a [b-g] h", with | between blocks and ! on a stretch block. */
const shape = (layout: RouteLayout) =>
  layout.blocks
    .map((b) => (b.stretches.length ? '!' : '') +
      b.rows.map((r) => (r.kind === 'station' ? r.station.id : `[${r.stations[0].id}-${r.stations.at(-1)!.id}]`)).join(' '))
    .join(' | ');

describe('layoutRoute', () => {
  it('keeps the ends and folds the rest', () => {
    expect(shape(layoutRoute(line()))).toBe('a [b-g] h');
  });

  it('never folds a single station', () => {
    expect(shape(layoutRoute(line({ c: { transfers: ['1'] } })))).toBe('a b c [d-g] h');
  });

  it('keeps a station with its own status or note', () => {
    expect(shape(layoutRoute(line({ d: { status: 'no-service' }, f: { note: 'Use this instead of D' } })))).toBe('a [b-c] d e f g h');
  });

  it('groups a stretch as one block with its ends open', () => {
    const layout = layoutRoute(line(), [delay('c', 'f')]);
    expect(shape(layout)).toBe('a b | !c [d-e] f | g h');
    expect(layout.blocks[1].from?.id).toBe('c');
    expect(layout.blocks[1].to?.id).toBe('f');
  });

  it('uses line order when from and to are backwards', () => {
    expect(shape(layoutRoute(line(), [delay('f', 'c')]))).toBe('a b | !c [d-e] f | g h');
  });

  it('shares one block between overlapping stretches', () => {
    const layout = layoutRoute(line(), [delay('b', 'e'), delay('d', 'g')]);
    expect(shape(layout)).toBe('a | !b c d e f g | h');
    expect(layout.blocks[1].stretches.length).toBe(2);
  });

  it('reports a stretch with an unknown station and draws no block for it', () => {
    const layout = layoutRoute(line(), [delay('b', 'zz')]);
    expect(shape(layout)).toBe('a [b-g] h');
    expect(layout.unknown.length).toBe(1);
  });

  it('keeps an elevator outage folded, and counts it, without step-free', () => {
    const layout = layoutRoute(line({ d: { elevatorOut: true }, e: { hasElevator: false } }));
    const fold = layout.blocks[0].rows[1];
    expect(fold.kind === 'fold' && [fold.elevatorsOut, fold.withoutElevator]).toEqual([1, 1]);
  });

  it('gives an elevator outage its own row with step-free', () => {
    expect(shape(layoutRoute(line({ d: { elevatorOut: true } }), [], true))).toBe('a [b-c] d [e-g] h');
  });
});
