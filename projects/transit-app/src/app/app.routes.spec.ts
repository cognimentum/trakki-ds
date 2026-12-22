import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { routes } from './app.routes';
import { provideTransitData } from './data/provide-transit-data';

describe('routes', () => {
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes, withComponentInputBinding()), provideTransitData({ delay: 0 })] });
    harness = await RouterTestingHarness.create();
  });

  const settle = async () => {
    // resources resolve after a macrotask (fixture delay 0)
    await new Promise((r) => setTimeout(r, 10));
    harness.detectChanges();
    await harness.fixture.whenStable();
  };

  it('sends the old /my-lines address to Home', async () => {
    await harness.navigateByUrl('/my-lines');
    expect(TestBed.inject(Router).url).toBe('/');
  });

  it('renders a line page with the line name as the h1', async () => {
    await harness.navigateByUrl('/lines/2');
    await settle();
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent?.trim()).toBe('Bloor-Danforth');
  });

  it('says so calmly for a line that does not run', async () => {
    await harness.navigateByUrl('/lines/3');
    await settle();
    expect(harness.routeNativeElement?.textContent).toContain("There's no line with that number.");
  });

  it('shows the elevator out at Union in that scenario', async () => {
    await harness.navigateByUrl('/stations/union?scenario=elevator-out');
    await settle();
    expect(harness.routeNativeElement?.textContent).toContain('1 elevator out of service');
  });

  it('shows a calm page for an address that does not exist', async () => {
    await harness.navigateByUrl('/nowhere');
    await settle();
    expect(harness.routeNativeElement?.textContent).toContain('There’s no page at this address.');
  });

  it('shows the line as a route diagram, with the slow stretch named', async () => {
    await harness.navigateByUrl('/lines/2?scenario=line-2-disruption');
    await settle();
    const diagram = harness.routeNativeElement?.querySelector('trakki-route-diagram');
    expect(diagram?.textContent).toContain('Kipling to Jane');
    expect(diagram?.textContent).toContain('Use this instead of Main Street');
  });

  it('still lists the stations when live status fails', async () => {
    await harness.navigateByUrl('/lines/2?scenario=offline');
    await settle();
    expect(harness.routeNativeElement?.querySelector('trakki-route-diagram')?.textContent).toContain('Kipling');
  });
});
