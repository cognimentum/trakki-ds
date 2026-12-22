import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ICONS } from '../icon/icons.generated';
import { AccessibilityDevice, AccessibilityState, AccessibilityStatus } from './accessibility-status';

@Component({
  imports: [AccessibilityStatus],
  template: `
    <trakki-accessibility-status
      [device]="device()"
      [status]="status()"
      location="Elevator to the Line 1 platform · Union"
      [until]="until()"
      updated="Updated 7:48 am"
      line="1"
      >Use the elevator at the Front Street entrance.</trakki-accessibility-status
    >`,
})
class Host {
  readonly device = signal<AccessibilityDevice>('elevator');
  readonly status = signal<AccessibilityState>('out-of-service');
  readonly until = signal<string | undefined>('Oct 12');
}

describe('AccessibilityStatus', () => {
  let fixture: ComponentFixture<Host>;
  const el = () => fixture.nativeElement.querySelector('trakki-accessibility-status') as HTMLElement;
  const set = async (fn: (h: Host) => void) => {
    fn(fixture.componentInstance);
    await fixture.whenStable();
  };
  const d = (markup: string) => /d="([^"]+)"/.exec(markup)?.[1];

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('is an article with the location as its heading', () => {
    expect(el().getAttribute('role')).toBe('article');
    const h = el().querySelector('[role="heading"]');
    expect(h?.textContent?.trim()).toBe('Elevator to the Line 1 platform · Union');
    expect(h?.getAttribute('aria-level')).toBe('3');
  });

  it('says the status with the Status pill: Out of service looks like No service', () => {
    const pill = el().querySelector('trakki-status-pill');
    expect(pill?.classList).toContain('trakki-status-pill--no-service');
    expect(pill?.textContent?.trim()).toBe('Out of service');
  });

  it.each<[AccessibilityState, string, string]>([
    ['planned', 'planned', 'Planned work'],
    ['in-service', 'normal', 'In service'],
  ])('maps %s to the %s pill', async (status, pill, label) => {
    await set((h) => h.status.set(status));
    const p = el().querySelector('trakki-status-pill');
    expect(p?.classList).toContain(`trakki-status-pill--${pill}`);
    expect(p?.textContent?.trim()).toBe(label);
  });

  it('shows what to do instead, then until when', () => {
    expect(el().querySelector('.trakki-accessibility-status__alternative')?.textContent?.trim()).toBe('Use the elevator at the Front Street entrance.');
    expect(el().querySelector('.trakki-accessibility-status__meta')?.textContent?.trim()).toBe('Until Oct 12 · Updated 7:48 am');
  });

  it('drops "Until" when there is no end time', async () => {
    await set((h) => h.until.set(undefined));
    expect(el().querySelector('.trakki-accessibility-status__meta')?.textContent?.trim()).toBe('Updated 7:48 am');
  });

  it('shows the device icon', async () => {
    const path = () => el().querySelector('.trakki-accessibility-status__icon path')?.getAttribute('d');
    expect(path()).toBe(d(ICONS['elevator'].regular));
    await set((h) => h.device.set('escalator-up'));
    expect(path()).toBe(d(ICONS['escalator-up'].regular));
  });

  it('shows the line badge as decoration (the location already names the line)', () => {
    expect(el().querySelector('trakki-line-badge')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('never uses role="alert"', () => {
    expect(fixture.nativeElement.querySelector('[role="alert"]')).toBeNull();
  });
});
