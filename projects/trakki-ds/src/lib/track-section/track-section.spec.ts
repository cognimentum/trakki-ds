import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrackSection } from './track-section';

@Component({
  imports: [TrackSection],
  template: `
    <trakki-track-section id="entrances" heading="Entrances" count="3" countLabel="entrances"><p>Cards</p></trakki-track-section>
    <trakki-track-section id="lines" heading="Lines at this station" headingLevel="3">
      <span lead>①</span>
      <a action href="#">Line 1 page</a>
      <p>Rows</p>
    </trakki-track-section>
    <trakki-track-section id="bare"><p>Folded list</p></trakki-track-section>
    <trakki-track-section id="plain" heading="Filters" [station]="false"><p>Chips</p></trakki-track-section>`,
})
class Host {}

describe('TrackSection', () => {
  let fixture: ComponentFixture<Host>;
  const q = <T extends Element>(sel: string) => fixture.nativeElement.querySelector(sel) as T;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('shows the heading as a level-2 heading by default', () => {
    const h = q('#entrances .trakki-track-section__heading');
    expect(h.textContent?.trim()).toBe('Entrances');
    expect(h.getAttribute('role')).toBe('heading');
    expect(h.getAttribute('aria-level')).toBe('2');
  });

  it('takes another heading level', () => {
    expect(q('#lines .trakki-track-section__heading').getAttribute('aria-level')).toBe('3');
  });

  it('shows a count badge with its noun only when given', () => {
    expect(q('#entrances trakki-count-badge').getAttribute('aria-label')).toBe('3 entrances');
    expect(q('#lines trakki-count-badge')).toBeNull();
  });

  it('puts lead before the heading and the action after it, the rest below', () => {
    const head = q('#lines .trakki-track-section__head');
    // lead, heading and count sit together in the title group, so they wrap as one
    expect(q('#lines .trakki-track-section__title').firstElementChild?.hasAttribute('lead')).toBe(true);
    expect(q('#lines a[action]').closest('.trakki-track-section__head')).toBe(head);
    expect(q('#lines p').closest('.trakki-track-section__head')).toBeNull();
  });

  it('works with no heading', () => {
    expect(q('#bare .trakki-track-section__head')).toBeNull();
    expect(q('#bare p').textContent).toBe('Folded list');
  });

  it('has a station on its track by default, and can leave it out', () => {
    expect(q('#entrances trakki-route-track .trakki-route-track__station')).not.toBeNull();
    expect(q('#plain trakki-route-track')).not.toBeNull();
    expect(q('#plain trakki-route-track .trakki-route-track__station')).toBeNull();
  });

  it('centres the station on the heading when there is one', () => {
    expect(q('#entrances').classList).toContain('trakki-track-section--heading');
    expect(q('#bare').classList).not.toContain('trakki-track-section--heading');
  });
});
