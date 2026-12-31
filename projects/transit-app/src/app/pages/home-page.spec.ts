import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { routes } from '../app.routes';
import { provideTransitData } from '../data/provide-transit-data';
import { PREFERENCES_STORAGE } from '../preferences/preferences';

class MemoryStorage {
  data = new Map<string, string>();
  getItem(k: string) {
    return this.data.get(k) ?? null;
  }
  setItem(k: string, v: string) {
    this.data.set(k, v);
  }
}

describe('Home / My lines', () => {
  let harness: RouterTestingHarness;
  let storage: MemoryStorage;

  const start = async (saved?: object) => {
    storage = new MemoryStorage();
    if (saved) storage.setItem('transit.preferences', JSON.stringify(saved));
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding()), provideTransitData({ delay: 0 }), { provide: PREFERENCES_STORAGE, useValue: storage }],
    });
    harness = await RouterTestingHarness.create();
  };
  const go = async (url: string) => {
    await harness.navigateByUrl(url);
    await new Promise((r) => setTimeout(r, 10));
    harness.detectChanges();
    await harness.fixture.whenStable();
    return harness.routeNativeElement as HTMLElement;
  };
  const sectionHeadings = (el: HTMLElement) => [...el.querySelectorAll('.trakki-track-section__heading')].map((h) => h.textContent?.trim());

  it('asks a first-time rider to pick their lines', async () => {
    await start();
    const el = await go('/');
    expect(el.querySelector('h1')?.textContent?.trim()).toBe('Your lines');
    expect(sectionHeadings(el)).toContain('Pick the lines you ride');
    expect(el.querySelectorAll('input[trakkiLineChip]').length).toBe(4);
  });

  it('saves a picked line at once', async () => {
    await start();
    const el = await go('/');
    const chip = el.querySelectorAll<HTMLInputElement>('input[trakkiLineChip]')[1];
    chip.click();
    expect(JSON.parse(storage.getItem('transit.preferences')!).lines).toEqual(['2']);
  });

  it('shows what is happening now on the rider\'s lines', async () => {
    await start({ lines: ['2'], stepFree: false });
    const el = await go('/?scenario=line-2-disruption');
    expect(sectionHeadings(el)).toContain('Now on your lines');
    expect(el.textContent).toContain('Trains not stopping at Main Street');
    expect(el.textContent).not.toContain('All your lines are running normally.');
  });

  it('gives a warm all-clear when everything runs', async () => {
    await start({ lines: ['4'], stepFree: false });
    const el = await go('/?scenario=line-2-disruption');
    expect(el.textContent).toContain('All your lines are running normally.');
  });

  it('shows planned closures on the rider\'s lines last, in Coming up', async () => {
    await start({ lines: ['2'], stepFree: false });
    const el = await go('/?scenario=normal');
    const headings = sectionHeadings(el);
    expect(headings.at(-1)).toBe('Coming up');
    expect(el.textContent).toContain('Sat–Sun: no trains Broadview to Warden');
    expect(el.textContent).toContain('All your lines are running normally.');
  });

  it('leaves out planned closures on other lines', async () => {
    await start({ lines: ['1'], stepFree: false });
    const el = await go('/?scenario=normal');
    expect(sectionHeadings(el)).not.toContain('Coming up');
  });

  it('puts elevator outages first when the rider needs step-free routes', async () => {
    await start({ lines: ['1'], stepFree: true });
    const el = await go('/?scenario=elevator-out');
    const headings = sectionHeadings(el);
    expect(headings.indexOf('Elevators')).toBeLessThan(headings.indexOf('Now on your lines'));
  });

  it('keeps elevators after the alerts without the preference', async () => {
    await start({ lines: ['1'], stepFree: false });
    const el = await go('/?scenario=elevator-out');
    const headings = sectionHeadings(el);
    expect(headings.indexOf('Elevators')).toBeGreaterThan(headings.indexOf('Now on your lines'));
  });

  it('shows every line as closed at night', async () => {
    await start({ lines: ['1', '2'], stepFree: false });
    const el = await go('/?scenario=night');
    const pills = [...el.querySelectorAll('trakki-line-status trakki-status-pill')];
    expect(pills.map((p) => p.textContent?.trim())).toEqual(['Closed', 'Closed']);
    expect(pills.every((p) => p.classList.contains('trakki-status-pill--no-service'))).toBe(true);
  });

  it('adds a line from its page with a toggle button', async () => {
    await start();
    const el = await go('/lines/2');
    const button = el.querySelector<HTMLButtonElement>('trakki-hero button')!;
    expect(button.getAttribute('aria-pressed')).toBe('false');
    expect(button.textContent?.trim()).toBe('Add to My lines');
    button.click();
    harness.detectChanges();
    await harness.fixture.whenStable();
    expect(button.getAttribute('aria-pressed')).toBe('true');
    expect(button.textContent?.trim()).toBe('In My lines');
  });

  it('groups the line chips under a title with a hint', async () => {
    await start();
    const el = await go('/');
    const set = el.querySelector('trakki-field-group fieldset')!;
    expect(set.querySelector('legend')?.textContent?.trim()).toBe('My lines');
    expect(el.querySelector(`#${set.getAttribute('aria-describedby')}`)?.textContent?.trim()).toBe(
      'Choose one or more. We save your choice on this device.',
    );
  });
});
