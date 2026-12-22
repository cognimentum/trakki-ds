import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LineChip, LineChipInput } from './line-chip';

@Component({
  imports: [LineChip, LineChipInput],
  template: `
    <fieldset>
      <legend>Show alerts for</legend>
      <trakki-line-chip id="l1" line="1"><input type="checkbox" trakkiLineChip checked /> Yonge-University</trakki-line-chip>
      <trakki-line-chip id="l2" line="2"><input type="checkbox" trakkiLineChip /> Bloor-Danforth</trakki-line-chip>
    </fieldset>
    <trakki-line-chip id="sf" icon="elevator"><input type="checkbox" trakkiLineChip /> Step-free</trakki-line-chip>
    <trakki-line-chip id="r4" line="4"><input type="radio" trakkiLineChip name="line" checked /> Sheppard</trakki-line-chip>
    <trakki-line-chip id="r5" line="5"><input type="radio" trakkiLineChip name="line" /> Eglinton</trakki-line-chip>
    <trakki-line-chip id="c1" line="1" size="compact"><input type="checkbox" trakkiLineChip /> Yonge-University</trakki-line-chip>`,
})
class Host {}

describe('LineChip', () => {
  let fixture: ComponentFixture<Host>;
  const q = <T extends Element>(sel: string) => fixture.nativeElement.querySelector(sel) as T;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('carries its own line theme', () => {
    expect(q('#l1').getAttribute('data-line')).toBe('1');
    expect(q('#l2').getAttribute('data-line')).toBe('2');
  });

  it('shows the line badge, decorative (the name is the label)', () => {
    const badge = q('#l2 trakki-line-badge');
    expect(badge.textContent?.trim()).toBe('2');
    expect(badge.getAttribute('aria-hidden')).toBe('true');
  });

  it('is a native checkbox named by its label, toggled by clicking the pill', () => {
    const input = q<HTMLInputElement>('#l2 input');
    expect(input.classList).toContain('trakki-line-chip__input');
    expect(q('#l2 .trakki-line-chip__label').textContent?.trim()).toBe('Bloor-Danforth');
    q<HTMLElement>('#l2 .trakki-line-chip__label').click();
    expect(input.checked).toBe(true);
  });

  it('works as a radio group: one line at a time', () => {
    const [a, b] = [q<HTMLInputElement>('#r4 input'), q<HTMLInputElement>('#r5 input')];
    expect(a.checked).toBe(true);
    q<HTMLElement>('#r5 .trakki-line-chip__label').click();
    expect(b.checked).toBe(true);
    expect(a.checked).toBe(false);
  });

  it('includes the check icon, hidden from assistive tech', () => {
    expect(q('#l1 .trakki-line-chip__check').getAttribute('aria-hidden')).toBe('true');
  });

  it('Step-free: an icon in place of the badge, in the TTC base theme', () => {
    expect(q('#sf').getAttribute('data-line')).toBe('base');
    expect(q('#sf trakki-line-badge')).toBeNull();
    expect(q('#sf .trakki-line-chip__icon')).not.toBeNull();
    expect(q('#sf .trakki-line-chip__icon').getAttribute('aria-hidden')).toBe('true');
    expect(q('#sf .trakki-line-chip__label').textContent?.trim()).toBe('Step-free');
  });

  it('has a compact size with a small badge, for filter rows on a phone', () => {
    expect(q('#c1').classList).toContain('trakki-line-chip--compact');
    expect(q('#c1 trakki-line-badge').classList).toContain('trakki-line-badge--small');
    expect(q('#l1').classList).not.toContain('trakki-line-chip--compact');
  });
});
