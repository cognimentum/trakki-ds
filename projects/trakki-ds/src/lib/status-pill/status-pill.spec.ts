import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ICONS } from '../icon/icons.generated';
import { ServiceStatus, StatusPill } from './status-pill';

@Component({
  imports: [StatusPill],
  template: `
    <ttc-status-pill id="default" [status]="status()" />
    <ttc-status-pill id="custom" status="delays">Delays up to 10 min</ttc-status-pill>`,
})
class Host {
  readonly status = signal<ServiceStatus>('normal');
}

describe('StatusPill', () => {
  let fixture: ComponentFixture<Host>;
  const pill = (id: string) => fixture.nativeElement.querySelector(`#${id}`) as HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('defaults to normal service', () => {
    expect(pill('default').textContent?.trim()).toBe('Normal service');
    expect(pill('default').classList).toContain('ttc-status-pill');
    expect(pill('default').classList).toContain('ttc-status-pill--normal');
  });

  const d = (markup: string) => /d="([^"]+)"/.exec(markup)?.[1];
  const iconPath = (id: string) => pill(id).querySelector('ttc-icon path')?.getAttribute('d');

  it('shows the check-circle icon, bold, for normal service', () => {
    expect(iconPath('default')).toBe(d(ICONS['check-circle'].bold));
  });

  it.each<[ServiceStatus, string, keyof typeof ICONS]>([
    ['delays', 'Delays', 'clock'],
    ['major-delays', 'Major delays', 'warning'],
    ['no-service', 'No service', 'x-circle'],
    ['planned', 'Planned closure', 'calendar-blank'],
  ])('shows the %s class, default label and icon', async (status, label, icon) => {
    fixture.componentInstance.status.set(status);
    await fixture.whenStable();
    expect(pill('default').classList).toContain(`ttc-status-pill--${status}`);
    expect(pill('default').classList).not.toContain('ttc-status-pill--normal');
    expect(pill('default').textContent?.trim()).toBe(label);
    expect(iconPath('default')).toBe(d(ICONS[icon].bold));
  });

  it('replaces the default label with projected text', () => {
    expect(pill('custom').textContent?.trim()).toBe('Delays up to 10 min');
  });

  it('hides the icon from assistive tech', () => {
    expect(pill('default').querySelector('ttc-icon')?.getAttribute('aria-hidden')).toBe('true');
  });
});
