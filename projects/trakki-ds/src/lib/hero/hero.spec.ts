import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Hero, LineTheme } from './hero';

@Component({
  imports: [Hero],
  template: `
    <trakki-hero [line]="line()" [eyebrow]="eyebrow()" [heading]="heading()" [description]="description()" [showTrack]="showTrack()">
      <button actions>Plan trip</button>
    </trakki-hero>`,
})
class Host {
  readonly line = signal<LineTheme>('1');
  readonly eyebrow = signal<string | undefined>('Line 1');
  readonly heading = signal('Yonge–University');
  readonly description = signal<string | undefined>('38 stations from Finch to Vaughan Metropolitan Centre.');
  readonly showTrack = signal(true);
}

describe('Hero', () => {
  let fixture: ComponentFixture<Host>;
  const host = () => fixture.nativeElement.querySelector('trakki-hero') as HTMLElement;
  const q = (sel: string) => host().querySelector(sel);

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('themes itself with data-line, so the Theme tokens apply', async () => {
    expect(host().getAttribute('data-line')).toBe('1');
    fixture.componentInstance.line.set('base');
    await fixture.whenStable();
    expect(host().getAttribute('data-line')).toBe('base');
  });

  it('renders the heading as an h2, with eyebrow and description', () => {
    expect(q('h2')?.textContent?.trim()).toBe('Yonge–University');
    expect(q('.trakki-hero__eyebrow')?.textContent).toContain('Line 1');
    expect(q('.trakki-hero__description')?.textContent).toContain('38 stations');
  });

  it('shows the line number in the bullet, and no number for TTC base', async () => {
    expect(q('.trakki-hero__bullet')?.textContent?.trim()).toBe('1');
    fixture.componentInstance.line.set('base');
    await fixture.whenStable();
    expect(q('.trakki-hero__bullet')?.textContent?.trim()).toBe('');
  });

  it('omits optional parts when not provided', async () => {
    fixture.componentInstance.eyebrow.set(undefined);
    fixture.componentInstance.description.set(undefined);
    await fixture.whenStable();
    expect(q('.trakki-hero__eyebrow')).toBeNull();
    expect(q('.trakki-hero__description')).toBeNull();
  });

  it('projects actions and hides the decorative track from assistive tech', async () => {
    expect(q('.trakki-hero__actions button')?.textContent).toBe('Plan trip');
    expect(q('.trakki-hero__track')?.getAttribute('aria-hidden')).toBe('true');
    fixture.componentInstance.showTrack.set(false);
    await fixture.whenStable();
    expect(q('.trakki-hero__track')).toBeNull();
  });
  it('can be the page title, an h1', async () => {
    const page = TestBed.createComponent(Hero);
    page.componentRef.setInput('heading', 'Union');
    page.componentRef.setInput('headingLevel', 1);
    await page.whenStable();
    expect(page.nativeElement.querySelector('h1')?.textContent?.trim()).toBe('Union');
    expect(page.nativeElement.querySelector('h2')).toBeNull();
  });
});
