import { makeEnvironmentProviders, type EnvironmentProviders } from '@angular/core';

import { FIXTURE_DELAY, FixtureDataSource } from './fixture-data-source';
import { TransitDataSource } from './transit-data-source';

/**
 * Chooses where transit data comes from — the one line to change when a
 * live source arrives (M6). Today: the fixtures, with an optional delay.
 */
export function provideTransitData(options: { delay?: number } = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: TransitDataSource, useClass: FixtureDataSource },
    ...(options.delay === undefined ? [] : [{ provide: FIXTURE_DELAY, useValue: options.delay }]),
  ]);
}
