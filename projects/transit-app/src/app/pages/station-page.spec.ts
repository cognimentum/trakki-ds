import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { routes } from '../app.routes';
import { provideTransitData } from '../data/provide-transit-data';

describe('Station page', () => {
  const linePills = async (url: string) => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding()), provideTransitData({ delay: 0 })],
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(url);
    await new Promise((r) => setTimeout(r, 10));
    harness.detectChanges();
    await harness.fixture.whenStable();
    const pills = [...harness.routeNativeElement!.querySelectorAll('trakki-line-status trakki-status-pill')];
    return pills.map((p) => ({ text: p.textContent?.trim(), closed: p.classList.contains('trakki-status-pill--no-service') }));
  };

  it('shows its lines as closed at night', async () => {
    expect(await linePills('/stations/union?scenario=night')).toEqual([{ text: 'Closed', closed: true }]);
  });

  it('shows normal service on its lines by day', async () => {
    expect(await linePills('/stations/union')).toEqual([{ text: 'Normal service', closed: false }]);
  });
});
