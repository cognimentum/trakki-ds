import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import type { RouteStation } from '../route-diagram/route-layout';
import { TripLeg } from './trip-layout';
import { TripLine } from './trip-line';

const s = (id: string, name: string, more: Partial<RouteStation> = {}): RouteStation => ({ id, name, transfers: [], hasElevator: true, ...more });

const LEGS: TripLeg[] = [
  {
    line: '2',
    toward: 'Kennedy',
    stations: [
      s('dufferin', 'Dufferin', { elevatorOut: true, note: 'Until 6 pm' }), s('ossington', 'Ossington'),
      s('christie', 'Christie', { hasElevator: false }), s('bathurst', 'Bathurst'), s('spadina', 'Spadina'), s('st-george', 'St George'),
    ],
  },
  { line: '1', toward: 'Finch', stations: [s('st-george', 'St George'), s('museum', 'Museum')], alerts: [{ status: 'delays', label: 'Delays up to 5 min' }] },
];

@Component({ imports: [TripLine], template: `<trakki-trip-line [legs]="legs()" />` })
class Host {
  readonly legs = signal(LEGS);
}

describe('TripLine', () => {
  let fixture: ComponentFixture<Host>;
  const rows = () => [...fixture.nativeElement.querySelectorAll('li')] as HTMLElement[];
  const text = (el: Element) => el.textContent!.replace(/\s+/g, ' ').trim();

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('gives the start, the transfer and the end their own rows', () => {
    expect(rows().length).toBe(5);
    expect(text(rows()[0])).toContain('Dufferin');
    expect(text(rows()[0])).toContain('Elevator out of service');
    expect(text(rows()[0])).toContain('Until 6 pm');
    expect(text(rows()[2])).toContain('St George');
    expect(text(rows()[2])).toContain('Transfer to Line 1');
    expect(text(rows()[4])).toContain('Museum');
  });

  it('counts the stops of each ride and names the direction', () => {
    expect(text(rows()[1])).toContain('5 stops');
    expect(text(rows()[1])).toContain('Line 2 toward Kennedy');
    expect(text(rows()[3])).toContain('1 stop');
    expect(text(rows()[3])).toContain('Delays up to 5 min');
  });

  it('colours each part for its line, and the transfer for the next one', () => {
    expect(rows().map((r) => r.getAttribute('data-line'))).toEqual(['2', '2', '1', '1', '1']);
  });

  it('opens a folded ride to show the stations between', async () => {
    const button = rows()[1].querySelector('button')!;
    expect(button.getAttribute('aria-expanded')).toBe('false');
    button.click();
    await fixture.whenStable();
    expect(rows().length).toBe(9);
    expect(text(rows()[3])).toContain('No elevator');
  });

  it('has nothing to open on a single stop', () => {
    expect(rows()[3].querySelector('button')).toBeNull();
  });

  it('gives a station with a problem its own row', async () => {
    const [first, second] = LEGS;
    const stations = first.stations.map((st) => (st.id === 'bathurst' ? { ...st, elevatorOut: true } : st));
    fixture.componentInstance.legs.set([{ ...first, stations }, second]);
    await fixture.whenStable();
    expect(text(rows()[1])).toContain('3 stops');
    expect(text(rows()[2])).toContain('Bathurst');
    expect(text(rows()[3])).toContain('2 stops');
  });
});
