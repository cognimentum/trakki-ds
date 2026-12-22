import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Link } from './link';

@Component({
  imports: [Link],
  template: `
    <p>Elevator out of service at Union. <a id="inline" trakkiLink href="/step-free">Plan a step-free route</a></p>
    <a id="standalone" trakkiLink variant="standalone" href="/lines/1">Line 1 page</a>
    <a id="on-colour" trakkiLink variant="standalone" tone="on-colour" href="/alerts">All alerts</a>`,
})
class Host {}

describe('Link', () => {
  let fixture: ComponentFixture<Host>;
  const q = (sel: string) => fixture.nativeElement.querySelector(sel) as HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('stays a real anchor with its href', () => {
    const a = q('#inline');
    expect(a.tagName).toBe('A');
    expect(a.getAttribute('href')).toBe('/step-free');
    expect(a.classList).toContain('trakki-link');
  });

  it('inline: just the text, no arrow', () => {
    expect(q('#inline').textContent?.trim()).toBe('Plan a step-free route');
    expect(q('#inline .trakki-link__arrow')).toBeNull();
  });

  it('standalone: adds an arrow, hidden from assistive tech', () => {
    expect(q('#standalone').classList).toContain('trakki-link--standalone');
    const arrow = q('#standalone .trakki-link__arrow');
    expect(arrow).not.toBeNull();
    expect(arrow.getAttribute('aria-hidden')).toBe('true');
    expect(q('#standalone').textContent?.trim()).toBe('Line 1 page');
  });

  it('on colour: a tone class for Hero and line blocks', () => {
    expect(q('#on-colour').classList).toContain('trakki-link--on-colour');
    expect(q('#standalone').classList).not.toContain('trakki-link--on-colour');
  });
});
