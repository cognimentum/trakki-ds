import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Accordion, AccordionItem } from './accordion';

@Component({
  imports: [Accordion, AccordionItem],
  template: `
    <trakki-accordion>
      <trakki-accordion-item id="hours" label="Hours" meta="Open today" [open]="hoursOpen()">Open daily, 6 am – 1:30 am.</trakki-accordion-item>
      <trakki-accordion-item id="connections" label="Connections">GO Transit and UP Express.</trakki-accordion-item>
    </trakki-accordion>
    <trakki-accordion>
      <trakki-accordion-item id="a" label="A" name="one" open>A</trakki-accordion-item>
      <trakki-accordion-item id="b" label="B" name="one">B</trakki-accordion-item>
    </trakki-accordion>`,
})
class Host {
  readonly hoursOpen = signal(true);
}

describe('Accordion', () => {
  let fixture: ComponentFixture<Host>;
  const q = <T extends Element>(sel: string) => fixture.nativeElement.querySelector(sel) as T;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('is a native details/summary, named by its label', () => {
    expect(q('#hours details summary .trakki-accordion-item__label').textContent?.trim()).toBe('Hours');
    expect(q('#hours .trakki-accordion-item__panel').textContent?.trim()).toBe('Open daily, 6 am – 1:30 am.');
  });

  it('shows meta only when given', () => {
    expect(q('#hours .trakki-accordion-item__meta').textContent?.trim()).toBe('Open today');
    expect(q('#connections .trakki-accordion-item__meta')).toBeNull();
  });

  it('opens from the input, closed by default', async () => {
    expect(q<HTMLDetailsElement>('#hours details').open).toBe(true);
    expect(q<HTMLDetailsElement>('#connections details').open).toBe(false);
    fixture.componentInstance.hoursOpen.set(false);
    await fixture.whenStable();
    expect(q<HTMLDetailsElement>('#hours details').open).toBe(false);
  });

  it('toggles when the summary is clicked', () => {
    const d = q<HTMLDetailsElement>('#connections details');
    q<HTMLElement>('#connections summary').click();
    expect(d.open).toBe(true);
  });

  it('hides the station and caret from assistive tech', () => {
    expect(q('#hours .trakki-accordion-item__station').getAttribute('aria-hidden')).toBe('true');
  });

  it('passes name through for one-at-a-time groups', () => {
    expect(q('#a details').getAttribute('name')).toBe('one');
    expect(q('#hours details').hasAttribute('name')).toBe(false);
  });
});
