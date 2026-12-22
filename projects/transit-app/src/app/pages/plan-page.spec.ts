import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { routes } from '../app.routes';
import { provideTransitData } from '../data/provide-transit-data';
import { PREFERENCES_STORAGE } from '../preferences/preferences';

describe('Plan a trip', () => {
  let harness: RouterTestingHarness;
  const page = () => harness.routeNativeElement as HTMLElement;
  const text = () => page().textContent!.replace(/\s+/g, ' ');
  const url = () => TestBed.inject(Router).url;

  const settle = async () => {
    await new Promise((r) => setTimeout(r, 10));
    harness.detectChanges();
    await harness.fixture.whenStable();
  };
  const start = async (address = '/plan', saved?: object) => {
    const data = new Map<string, string>();
    if (saved) data.set('transit.preferences', JSON.stringify(saved));
    const storage = { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v) };
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding()), provideTransitData({ delay: 0 }), { provide: PREFERENCES_STORAGE, useValue: storage }],
    });
    harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(address);
    await settle();
  };
  const type = async (index: number, value: string) => {
    const input = page().querySelectorAll<HTMLInputElement>('trakki-combobox input')[index];
    input.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    await settle();
    input.value = value;
    input.dispatchEvent(new InputEvent('input', { bubbles: true }));
    await settle();
  };
  const press = async (label: string) => {
    [...page().querySelectorAll('button')].find((b) => b.textContent!.trim() === label)!.click();
    await settle();
  };

  it('opens an empty form with step-free from the saved preference', async () => {
    await start('/plan', { lines: [], stepFree: true });
    expect(page().querySelector('h1')?.textContent?.trim()).toBe('Plan a trip');
    expect(page().querySelector<HTMLInputElement>('input[trakkiCheckbox]')!.checked).toBe(true);
  });

  it('asks for both stations', async () => {
    await start();
    await press('Plan trip');
    expect(text().match(/Pick a station\./g)?.length).toBe(2);
  });

  it('names a station it does not know', async () => {
    await start();
    await type(0, 'Unoin');
    await type(1, 'Union');
    await press('Plan trip');
    expect(text()).toContain("No station called 'Unoin'. Check the spelling.");
  });

  it('wants two different stations', async () => {
    await start();
    await type(0, 'Union');
    await type(1, 'union');
    await press('Plan trip');
    expect(text()).toContain('Pick two different stations.');
  });

  it('puts the trip in the address', async () => {
    await start();
    await type(0, 'Dufferin');
    await type(1, 'Union');
    await press('Plan trip');
    expect(url()).toBe('/plan?from=dufferin&to=union&stepfree=0');
  });

  it('keeps the saved preference when unticked for one trip', async () => {
    await start('/plan', { lines: [], stepFree: true });
    page().querySelector<HTMLInputElement>('input[trakkiCheckbox]')!.click();
    await type(0, 'Dufferin');
    await type(1, 'Union');
    await press('Plan trip');
    expect(url()).toContain('stepfree=0');
    expect(JSON.parse(TestBed.inject(PREFERENCES_STORAGE)!.getItem('transit.preferences')!).stepFree).toBe(true);
  });

  const heading = () => page().querySelector('h1')?.textContent?.trim();
  const BROKEN = '/plan?from=dufferin&to=union&stepfree=1&scenario=line-2-disruption';

  it('answers first, with the reason and a way around', async () => {
    await start(BROKEN);
    expect(heading()).toBe('Not step-free today');
    expect(text()).toContain('The elevator at Dufferin is out until 6 pm.');
    expect(text()).toContain('Start at Ossington');
    expect(page().querySelector('trakki-trip-line')).not.toBeNull();
  });

  it('takes the way around, and undoes it', async () => {
    await start(BROKEN);
    await press('Start at Ossington');
    expect(heading()).toBe('Step-free all the way');
    expect(text()).toContain('Changed from Dufferin');
    await press('Undo');
    expect(heading()).toBe('Not step-free today');
    expect(url()).not.toContain('was=');
  });

  it('transfers elsewhere', async () => {
    await start('/plan?from=broadview&to=college&stepfree=1&scenario=elevator-out');
    await press('Transfer at St George');
    expect(heading()).toBe('Step-free all the way');
    expect(text()).toContain('Changed from Bloor-Yonge');
  });

  it('counts stops and transfers with step-free off, and still shows the broken elevator', async () => {
    await start('/plan?from=dufferin&to=union&stepfree=0&scenario=line-2-disruption');
    expect(heading()).toBe('11 stops · 1 transfer');
    expect(text()).toContain('Elevator out of service');
  });

  it('goes back to the filled form to change the trip', async () => {
    await start(BROKEN);
    await press('Change');
    expect(heading()).toBe('Plan a trip');
    expect(page().querySelector<HTMLInputElement>('trakki-combobox input')!.value).toBe('Dufferin');
  });

  it('claims nothing when live status fails', async () => {
    await start('/plan?from=dufferin&to=union&stepfree=1&scenario=offline');
    expect(text()).toContain("We can't check this trip right now.");
    expect(page().querySelector('trakki-trip-line')).toBeNull();
  });

  for (const scenario of ['offline', 'night']) {
    it(`keeps a main heading and moves focus to it (${scenario})`, async () => {
      await start(`/plan?from=dufferin&to=union&stepfree=1&scenario=${scenario}`);
      await press('Change');
      await press('Plan trip');
      const main = page().querySelector('[role="heading"][aria-level="1"]');
      expect(main).not.toBeNull();
      expect(document.activeElement).toBe(main);
    });
  }

  it('says the subway is closed at night', async () => {
    await start('/plan?from=dufferin&to=union&stepfree=1&scenario=night');
    expect(text()).toContain('The subway is closed for the night.');
    expect(page().querySelector('trakki-trip-line')).toBeNull();
  });

  it('moves focus to the first field with a problem', async () => {
    await start();
    await type(1, 'Union');
    await press('Plan trip');
    const inputs = page().querySelectorAll<HTMLInputElement>('trakki-combobox input');
    expect(document.activeElement).toBe(inputs[0]);
  });
});
