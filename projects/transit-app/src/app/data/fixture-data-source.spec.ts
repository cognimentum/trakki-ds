import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { provideTransitData } from './provide-transit-data';
import { ScenarioService } from './scenario.service';
import { TransitDataSource } from './transit-data-source';

describe('FixtureDataSource', () => {
  let data: TransitDataSource;
  let scenario: ScenarioService;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideTransitData({ delay: 0 })] });
    data = TestBed.inject(TransitDataSource);
    scenario = TestBed.inject(ScenarioService);
    router = TestBed.inject(Router);
  });

  it('is what screens inject — they never see the fixtures directly', () => {
    expect(data).toBeInstanceOf(TransitDataSource);
  });

  it('returns lines and finds one by id', async () => {
    expect((await data.lines()).map((l) => l.id)).toEqual(['1', '2', '4', '5']);
    expect((await data.line('2'))?.name).toBe('Bloor-Danforth');
    expect(await data.line('3')).toBeUndefined();
  });

  it('finds a station by id', async () => {
    const union = await data.station('union');
    expect(union?.entrances.map((e) => e.name)).toEqual(['Front Street', 'York Street', 'Bay Street']);
    expect(await data.station('nowhere')).toBeUndefined();
  });

  it('starts on the normal morning', async () => {
    expect(scenario.current()).toBe('normal');
    expect((await data.snapshot()).elevators.every((e) => e.status === 'in-service')).toBe(true);
  });

  it('follows the scenario in the URL', async () => {
    await router.navigateByUrl('/?scenario=elevator-out');
    expect(scenario.current()).toBe('elevator-out');
    const out = (await data.snapshot()).elevators.filter((e) => e.status === 'out-of-service');
    expect(out.map((e) => e.location)).toContain('Elevator to the Line 1 platform');
  });

  it('ignores an unknown scenario', async () => {
    await router.navigateByUrl('/?scenario=martians');
    expect(scenario.current()).toBe('normal');
  });

  it('selects a scenario by updating the URL', async () => {
    await scenario.select('night');
    expect(router.url).toContain('scenario=night');
    expect((await data.snapshot()).closed?.heading).toBe('The subway is closed for the night.');
  });

  it('fails to load in the connection-problem scenario', async () => {
    await scenario.select('offline');
    await expect(data.snapshot()).rejects.toThrow();
  });
});
