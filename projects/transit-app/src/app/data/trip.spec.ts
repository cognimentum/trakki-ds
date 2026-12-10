import { LINES } from './fixtures';
import { planRoute, transferIds } from './trip';

describe('route finder', () => {
  it('rides one line when it can, and names the direction', () => {
    const route = planRoute(LINES, 'kipling', 'jane')!;
    expect(route.transfers).toBe(0);
    expect(route.stops).toBe(4);
    expect(route.legs).toEqual([
      { line: '2', toward: 'Kennedy', stationIds: ['kipling', 'islington', 'royal-york', 'old-mill', 'jane'] },
    ]);
  });

  it('picks St George over Spadina when both take as long', () => {
    const route = planRoute(LINES, 'dufferin', 'union')!;
    expect(transferIds(route)).toEqual(['st-george']);
    expect(route.stops).toBe(11);
    expect(route.legs.map((l) => `${l.line} toward ${l.toward}`)).toEqual(['2 toward Kennedy', '1 toward Finch']);
  });

  it('can be told which transfer station to use', () => {
    expect(transferIds(planRoute(LINES, 'dufferin', 'union', 'spadina')!)).toEqual(['spadina']);
  });

  it('transfers onto Line 4', () => {
    expect(transferIds(planRoute(LINES, 'union', 'don-mills')!)).toEqual(['sheppard-yonge']);
  });

  it('finds nothing for the same station twice or an unknown one', () => {
    expect(planRoute(LINES, 'union', 'union')).toBeUndefined();
    expect(planRoute(LINES, 'union', 'unoin')).toBeUndefined();
  });
});
