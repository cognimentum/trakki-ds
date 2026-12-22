import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceStatus } from '../status-pill/status-pill';
import { StatusSummary } from './status-summary';

@Component({
  imports: [StatusSummary],
  template: `
    <trakki-status-summary
      line="2"
      [status]="status()"
      stretch="Kipling → Jane"
      [updated]="updated()"
      [label]="label()"
      [track]="track()"
    />`,
})
class Host {
  readonly status = signal<ServiceStatus>('delays');
  readonly updated = signal<string | undefined>('Updated 7:48 am');
  readonly label = signal<string | undefined>(undefined);
  readonly track = signal(true);
}

describe('StatusSummary', () => {
  let fixture: ComponentFixture<Host>;
  const el = () => fixture.nativeElement.querySelector('trakki-status-summary') as HTMLElement;
  const set = async (fn: (h: Host) => void) => {
    fn(fixture.componentInstance);
    await fixture.whenStable();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('themes itself by its line', () => {
    expect(el().getAttribute('data-line')).toBe('2');
  });

  it('shows the status pill, the stretch and when it was updated', () => {
    const pill = el().querySelector('trakki-status-pill');
    expect(pill?.classList).toContain('trakki-status-pill--delays');
    expect(pill?.textContent?.trim()).toBe('Delays');
    expect(el().querySelector('.trakki-status-summary__stretch')?.textContent?.trim()).toBe('Kipling → Jane');
    expect(el().querySelector('.trakki-status-summary__updated')?.textContent?.trim()).toBe('Updated 7:48 am');
  });

  it('replaces the pill label with label', async () => {
    await set((h) => h.label.set('2 alerts'));
    expect(el().querySelector('trakki-status-pill')?.textContent?.trim()).toBe('2 alerts');
  });

  it('hides the updated time when empty', async () => {
    await set((h) => h.updated.set(undefined));
    expect(el().querySelector('.trakki-status-summary__updated')).toBeNull();
  });

  it('carries the route track without a station, and can drop it', async () => {
    const track = el().querySelector('trakki-route-track');
    expect(track).not.toBeNull();
    expect(track?.querySelector('.trakki-route-track__station')).toBeNull();
    await set((h) => h.track.set(false));
    expect(el().querySelector('trakki-route-track')).toBeNull();
  });
});
