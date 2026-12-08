import { LINES, SCENARIOS } from './fixtures';
import { alertPlaces, toRouteDiagram } from './route-diagram';

const line2 = LINES.find((l) => l.id === '2')!;
const disruption = SCENARIOS.find((s) => s.id === 'line-2-disruption')!.snapshot;
const diagram = toRouteDiagram(line2, disruption.alerts, disruption.elevators);
const station = (id: string) => diagram.stations.find((s) => s.id === id)!;

describe('demo network', () => {
  it('has every station', () => {
    expect(LINES.map((l) => l.stations.length)).toEqual([38, 31, 5, 25]);
  });

  it('names only real station ids in alerts', () => {
    for (const { snapshot } of SCENARIOS) {
      for (const a of snapshot.alerts) {
        const ids = new Set(LINES.find((l) => l.id === a.line)!.stations.map((s) => s.id));
        const named = [...(a.stations ?? []), ...(a.useInstead ?? []), ...(a.stretch ? [a.stretch.from, a.stretch.to] : [])];
        expect(named.filter((id) => !ids.has(id))).toEqual([]);
      }
    }
  });
});

describe('toRouteDiagram', () => {
  it('turns a section alert into a stretch, and leaves planned work out', () => {
    expect(diagram.stretches).toEqual([{ from: 'kipling', to: 'jane', status: 'delays', label: 'Delays up to 10 min' }]);
  });

  it('marks a single station and the ones to use instead', () => {
    expect(station('main-street')).toMatchObject({ status: 'major-delays', label: 'Not stopping' });
    expect(station('woodbine').note).toBe('Use this instead of Main Street');
  });

  it('marks an elevator outage', () => {
    expect(station('dufferin').elevatorOut).toBe(true);
    expect(station('ossington').elevatorOut).toBe(false);
  });

  it('counts an elevator only on the line its record names', () => {
    const line1 = LINES[0];
    const out = [{ ...disruption.elevators[0], stationId: 'bloor-yonge', line: '2' as const, status: 'out-of-service' as const }];
    expect(toRouteDiagram(line1, [], out).stations.find((s) => s.id === 'bloor-yonge')!.elevatorOut).toBe(false);
  });

  it('names the affected places for the summary', () => {
    expect(disruption.alerts.slice(0, 2).map((a) => alertPlaces(line2, a))).toEqual(['Main Street', 'Kipling → Jane']);
  });
});
