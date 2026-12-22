import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Checkbox, CheckboxInput, Radio, RadioInput } from './choice';

@Component({
  imports: [Checkbox, CheckboxInput, Radio, RadioInput],
  template: `
    <trakki-checkbox id="cb"><input type="checkbox" trakkiCheckbox [disabled]="disabled()" /> Line 2 Bloor-Danforth</trakki-checkbox>
    <fieldset>
      <legend>Sort alerts by</legend>
      <trakki-radio id="r1"><input type="radio" trakkiRadio name="sort" value="newest" checked /> Newest first</trakki-radio>
      <trakki-radio id="r2"><input type="radio" trakkiRadio name="sort" value="severe" /> Most severe first</trakki-radio>
    </fieldset>`,
})
class Host {
  readonly disabled = signal(false);
}

describe('Checkbox and Radio', () => {
  let fixture: ComponentFixture<Host>;
  const q = <T extends Element>(sel: string) => fixture.nativeElement.querySelector(sel) as T;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('keeps the native checkbox, marked for styling', () => {
    const input = q<HTMLInputElement>('#cb input');
    expect(input.type).toBe('checkbox');
    expect(input.classList).toContain('trakki-choice__input');
  });

  it('makes the whole row the label: clicking the text toggles the checkbox', () => {
    const input = q<HTMLInputElement>('#cb input');
    expect(input.checked).toBe(false);
    q<HTMLElement>('#cb .trakki-choice__label').click();
    expect(input.checked).toBe(true);
  });

  it('names the checkbox by its label', () => {
    const label = q<HTMLLabelElement>('#cb label');
    expect(label.contains(q('#cb input'))).toBe(true);
    expect(label.textContent?.trim()).toBe('Line 2 Bloor-Danforth');
  });

  it('hides the drawn control and check from assistive tech', () => {
    expect(q('#cb .trakki-choice__control')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('keeps the native input in charge of disabled', async () => {
    fixture.componentInstance.disabled.set(true);
    await fixture.whenStable();
    expect(q<HTMLInputElement>('#cb input').disabled).toBe(true);
  });

  it('radios with the same name select exactly one', () => {
    const [a, b] = [q<HTMLInputElement>('#r1 input'), q<HTMLInputElement>('#r2 input')];
    expect(a.checked).toBe(true);
    q<HTMLElement>('#r2 .trakki-choice__label').click();
    expect(b.checked).toBe(true);
    expect(a.checked).toBe(false);
  });

  it('marks the radio control as a radio for styling', () => {
    expect(q('#r1')?.classList).toContain('trakki-choice--radio');
    expect(q('#cb')?.classList).toContain('trakki-choice--checkbox');
  });
});
