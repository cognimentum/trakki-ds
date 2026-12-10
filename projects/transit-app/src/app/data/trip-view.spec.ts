import { LINES, SCENARIOS } from './fixtures';
import { planRoute } from './trip';
import { stationOptions, toTripLegs } from './trip-view';

const live = (id: string) => SCENARIOS.find((s) => s.id === id)!.snapshot;

describe('trip view', () => {
  it('suggests each station once, with its lines and elevator state', () => {
    const options = stationOptions(LINES, live('line-2-disruption').elevators);
    const find = (id: string) => options.filter((o) => o.id === id);
    expect(find('spadina').length).toBe(1);
    expect(find('spadina')[0].lines).toEqual(['1', '2']);
    expect(find('dufferin')[0].note).toBe('Elevator out until 6 pm');
    expect(find('christie')[0].note).toBe('No elevator');
    expect(find('union')[0].note).toBe('Step-free');
  });

  it('never claims step-free without live status', () => {
    expect(stationOptions(LINES, undefined).find((o) => o.id === 'union')!.note).toBe('Elevator status unknown');
  });

  it('marks the broken elevator and the changed station', () => {
    const { alerts, elevators } = live('line-2-disruption');
    const [first] = toTripLegs(LINES, planRoute(LINES, 'dufferin', 'union')!, alerts, elevators);
    expect(first.stations[0]).toMatchObject({ elevatorOut: true, note: 'Until 6 pm' });

    const [changed] = toTripLegs(LINES, planRoute(LINES, 'ossington', 'union')!, alerts, elevators, { stationId: 'ossington', was: 'Dufferin' });
    expect(changed.stations[0].note).toBe('Changed from Dufferin');
  });

  it('puts a stretch alert only on a ride that crosses it', () => {
    const { alerts, elevators } = live('line-2-disruption');
    expect(toTripLegs(LINES, planRoute(LINES, 'kipling', 'keele')!, alerts, elevators)[0].alerts).toEqual([
      { status: 'delays', label: 'Delays up to 10 min' },
    ]);
    expect(toTripLegs(LINES, planRoute(LINES, 'jane', 'keele')!, alerts, elevators)[0].alerts).toEqual([]);
  });
});
