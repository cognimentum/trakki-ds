import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RouteTrack } from './route-track';

@Component({
  imports: [RouteTrack],
  template: `<trakki-route-track [station]="station()" />`,
})
class Host {
  readonly station = signal(false);
}

describe('RouteTrack', () => {
  let fixture: ComponentFixture<Host>;
  const el = () => fixture.nativeElement.querySelector('trakki-route-track') as HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('is decorative: hidden from assistive tech', () => {
    expect(el().getAttribute('aria-hidden')).toBe('true');
  });

  it('has no station by default, and shows one when asked', async () => {
    expect(el().querySelector('.trakki-route-track__station')).toBeNull();
    fixture.componentInstance.station.set(true);
    await fixture.whenStable();
    expect(el().querySelector('.trakki-route-track__station')).not.toBeNull();
  });
});
