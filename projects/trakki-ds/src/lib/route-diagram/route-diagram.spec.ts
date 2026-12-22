import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RouteDiagram } from './route-diagram';
import type { RouteStation, RouteStretch } from './route-layout';

const s = (id: string, name: string, more: Partial<RouteStation> = {}): RouteStation => ({ id, name, transfers: [], hasElevator: true, ...more });

@Component({
  imports: [RouteDiagram],
  template: `<trakki-route-diagram line="2" heading="Line 2 stations" [stations]="stations" [stretches]="stretches" [stepFree]="stepFree()" />`,
})
class Host {
  readonly stepFree = signal(false);
  readonly stations = [
    s('kipling', 'Kipling'), s('islington', 'Islington'), s('old-mill', 'Old Mill', { hasElevator: false }), s('jane', 'Jane'),
    s('keele', 'Keele'), s('dufferin', 'Dufferin', { elevatorOut: true }), s('spadina', 'Spadina', { transfers: ['1'] }),
  ];
  readonly stretches: RouteStretch[] = [{ from: 'kipling', to: 'jane', status: 'delays', label: 'Delays up to 10 min' }];
}

describe('RouteDiagram', () => {
  let fixture: ComponentFixture<Host>;
  const el = () => fixture.nativeElement as HTMLElement;
  const folds = () => [...el().querySelectorAll<HTMLButtonElement>('button[aria-expanded]')];
  const text = () => el().textContent!.replace(/\s+/g, ' ');

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('themes itself for the line', () => {
    expect(el().querySelector('trakki-route-diagram')?.getAttribute('data-line')).toBe('2');
  });

  it('names the affected stretch in a heading', () => {
    const headings = [...el().querySelectorAll('[role="heading"]')].map((h) => h.textContent!.replace(/\s+/g, ' ').trim());
    expect(headings[0]).toBe('Line 2 stations');
    expect(headings[1]).toContain('Delays up to 10 min');
    expect(headings[1]).toContain('Kipling to Jane');
  });

  it('opens and closes a folded row', async () => {
    expect(text()).not.toContain('Islington');
    const fold = folds()[0];
    expect(fold.getAttribute('aria-expanded')).toBe('false');
    fold.click();
    await fixture.whenStable();
    expect(fold.getAttribute('aria-expanded')).toBe('true');
    expect(text()).toContain('Islington');
    fold.click();
    await fixture.whenStable();
    expect(text()).not.toContain('Islington');
  });

  it('says what a folded row hides', () => {
    expect(folds()[0].textContent).toContain('2 more stations');
    expect(folds()[0].textContent).toContain('1 without an elevator');
    expect(folds()[1].textContent).toContain('1 elevator out');
  });

  it('writes out transfers and step-free', () => {
    expect(text()).toContain('Transfer to Line 1');
    expect(el().querySelector('trakki-icon[aria-label="Step-free"]')).not.toBeNull();
  });

  it('gives an outage its own row when the rider needs step-free', async () => {
    fixture.componentInstance.stepFree.set(true);
    await fixture.whenStable();
    expect(text()).toContain('Dufferin');
    expect(text()).toContain('Elevator out of service');
  });
});
