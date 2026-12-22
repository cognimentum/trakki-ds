import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LineStatus } from './line-status';
import { LineStatusBoard } from './line-status-board';

@Component({
  imports: [LineStatusBoard, LineStatus],
  template: `
    <trakki-line-status-board heading="Subway status" [updated]="updated()" [headingLevel]="level()">
      <trakki-line-status id="normal" line="1" name="Yonge-University" />
      <trakki-line-status id="delays" line="2" name="Bloor-Danforth" status="delays" label="Delays up to 10 min"
        >Signal problem at Kipling · until 3 pm</trakki-line-status
      >
    </trakki-line-status-board>`,
})
class Host {
  readonly updated = signal<string | undefined>('Updated 2:14 pm');
  readonly level = signal(2);
}

describe('LineStatusBoard', () => {
  let fixture: ComponentFixture<Host>;
  const el = () => fixture.nativeElement as HTMLElement;
  const q = (sel: string) => el().querySelector(sel) as HTMLElement | null;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('shows the heading as a level-2 heading by default', () => {
    const heading = q('[role="heading"]');
    expect(heading?.textContent?.trim()).toBe('Subway status');
    expect(heading?.getAttribute('aria-level')).toBe('2');
  });

  it('follows headingLevel', async () => {
    fixture.componentInstance.level.set(3);
    await fixture.whenStable();
    expect(q('[role="heading"]')?.getAttribute('aria-level')).toBe('3');
  });

  it('shows when it was updated, and hides the line when empty', async () => {
    expect(q('.trakki-line-status-board__updated')?.textContent?.trim()).toBe('Updated 2:14 pm');
    fixture.componentInstance.updated.set(undefined);
    await fixture.whenStable();
    expect(q('.trakki-line-status-board__updated')).toBeNull();
  });

  it('puts the rows in a list', () => {
    const items = el().querySelectorAll('[role="list"] > [role="listitem"]');
    expect(items.length).toBe(2);
  });

  it('never sets a title attribute (no browser tooltip)', () => {
    expect(q('trakki-line-status-board')?.hasAttribute('title')).toBe(false);
  });
});

describe('LineStatus', () => {
  let fixture: ComponentFixture<Host>;
  const row = (id: string) => fixture.nativeElement.querySelector(`#${id}`) as HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('shows the line badge, announced as the line', () => {
    const badge = row('delays').querySelector('trakki-line-badge');
    expect(badge?.textContent?.trim()).toBe('2');
    expect(badge?.getAttribute('aria-label')).toBe('Line 2');
  });

  it('shows the name', () => {
    expect(row('normal').querySelector('.trakki-line-status__name')?.textContent?.trim()).toBe('Yonge-University');
  });

  it('uses the status pill with its default label', () => {
    const pill = row('normal').querySelector('trakki-status-pill');
    expect(pill?.classList).toContain('trakki-status-pill--normal');
    expect(pill?.textContent?.trim()).toBe('Normal service');
  });

  it('replaces the pill label with label', () => {
    const pill = row('delays').querySelector('trakki-status-pill');
    expect(pill?.classList).toContain('trakki-status-pill--delays');
    expect(pill?.textContent?.trim()).toBe('Delays up to 10 min');
  });

  it('shows projected text as the detail line', () => {
    expect(row('delays').querySelector('.trakki-line-status__detail')?.textContent?.trim()).toBe(
      'Signal problem at Kipling · until 3 pm',
    );
  });

  it('leaves the detail empty (and hidden by :empty) without projected text', () => {
    expect(row('normal').querySelector('.trakki-line-status__detail')?.childNodes.length).toBe(0);
  });
});
