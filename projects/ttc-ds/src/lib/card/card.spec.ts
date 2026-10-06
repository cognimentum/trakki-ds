import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Card, CardDetail } from './card';

@Component({
  imports: [Card, CardDetail],
  template: `
    <ttc-card id="front" heading="Front Street">
      <ttc-card-detail icon="elevator">Step-free</ttc-card-detail>
      <ttc-card-detail icon="clock">6 am – 1:30 am</ttc-card-detail>
    </ttc-card>
    <ttc-card id="bay" heading="Bay Street" headingLevel="4">
      <ttc-card-detail icon="stairs">Stairs only</ttc-card-detail>
      <p>Use Front Street or York Street for step-free access.</p>
    </ttc-card>
    <ttc-card id="news" heading="New elevator at Kipling"><p>Now open.</p></ttc-card>`,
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
    const h = q('#front .ttc-card__heading');
    expect(h.textContent?.trim()).toBe('Front Street');
    expect(h.getAttribute('role')).toBe('heading');
    expect(h.getAttribute('aria-level')).toBe('3');
  });

  it('takes another heading level', () => {
    expect(q('#bay .ttc-card__heading').getAttribute('aria-level')).toBe('4');
  });

  it('puts the details in a list, one item each', () => {
    const list = q('#front .ttc-card__details');
    expect(list.getAttribute('role')).toBe('list');
    const items = qa('#front ttc-card-detail');
    expect(items.map((i) => i.getAttribute('role'))).toEqual(['listitem', 'listitem']);
    expect(items.map((i) => i.textContent?.trim())).toEqual(['Step-free', '6 am – 1:30 am']);
  });

  it('hides each detail icon; the words carry it', () => {
    expect(q('#front ttc-card-detail ttc-icon').getAttribute('aria-hidden')).toBe('true');
  });

  it('projects other content after the details, outside the list', () => {
    const p = q('#bay p');
    expect(p.textContent).toContain('step-free access');
    expect(p.closest('.ttc-card__details')).toBeNull();
  });

  it('works with no details', () => {
    expect(qa('#news ttc-card-detail').length).toBe(0);
    expect(q('#news p').textContent).toBe('Now open.');
  });
});
