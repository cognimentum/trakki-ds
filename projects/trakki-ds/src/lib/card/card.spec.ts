import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Card, CardDetail } from './card';

@Component({
  imports: [Card, CardDetail],
  template: `
    <trakki-card id="front" heading="Front Street">
      <trakki-card-detail icon="elevator">Step-free</trakki-card-detail>
      <trakki-card-detail icon="clock">6 am – 1:30 am</trakki-card-detail>
    </trakki-card>
    <trakki-card id="bay" heading="Bay Street" headingLevel="4">
      <trakki-card-detail icon="stairs">Stairs only</trakki-card-detail>
      <p>Use Front Street or York Street for step-free access.</p>
    </trakki-card>
    <trakki-card id="news" heading="New elevator at Kipling"><p>Now open.</p></trakki-card>`,
})
class Host {}

describe('Card', () => {
  let fixture: ComponentFixture<Host>;
  const q = <T extends Element>(sel: string) => fixture.nativeElement.querySelector(sel) as T;
  const qa = (sel: string) => [...fixture.nativeElement.querySelectorAll(sel)] as HTMLElement[];

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('shows the heading as a level-3 heading by default', () => {
    const h = q('#front .trakki-card__heading');
    expect(h.textContent?.trim()).toBe('Front Street');
    expect(h.getAttribute('role')).toBe('heading');
    expect(h.getAttribute('aria-level')).toBe('3');
  });

  it('takes another heading level', () => {
    expect(q('#bay .trakki-card__heading').getAttribute('aria-level')).toBe('4');
  });

  it('puts the details in a list, one item each', () => {
    const list = q('#front .trakki-card__details');
    expect(list.getAttribute('role')).toBe('list');
    const items = qa('#front trakki-card-detail');
    expect(items.map((i) => i.getAttribute('role'))).toEqual(['listitem', 'listitem']);
    expect(items.map((i) => i.textContent?.trim())).toEqual(['Step-free', '6 am – 1:30 am']);
  });

  it('hides each detail icon; the words carry it', () => {
    expect(q('#front trakki-card-detail trakki-icon').getAttribute('aria-hidden')).toBe('true');
  });

  it('projects other content after the details, outside the list', () => {
    const p = q('#bay p');
    expect(p.textContent).toContain('step-free access');
    expect(p.closest('.trakki-card__details')).toBeNull();
  });

  it('works with no details', () => {
    expect(qa('#news trakki-card-detail').length).toBe(0);
    expect(q('#news p').textContent).toBe('Now open.');
  });
});
