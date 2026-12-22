import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Checkbox, CheckboxInput } from '../choice/choice';
import { FieldGroup, FieldGroupLayout } from './field-group';

@Component({
  imports: [FieldGroup, Checkbox, CheckboxInput],
  template: `
    <trakki-field-group label="My lines" [hint]="hint()" [error]="error()" [layout]="layout()">
      <trakki-checkbox><input type="checkbox" trakkiCheckbox /> Line 1</trakki-checkbox>
      <trakki-checkbox><input type="checkbox" trakkiCheckbox /> Line 2</trakki-checkbox>
    </trakki-field-group>`,
})
class Host {
  readonly hint = signal<string | undefined>('Choose one or more.');
  readonly error = signal<string | undefined>(undefined);
  readonly layout = signal<FieldGroupLayout>('stacked');
}

describe('FieldGroup', () => {
  let fixture: ComponentFixture<Host>;
  const group = () => fixture.nativeElement.querySelector('trakki-field-group') as HTMLElement;
  const fieldset = () => group().querySelector('fieldset') as HTMLFieldSetElement;
  const message = () => group().querySelector(`#${fieldset().getAttribute('aria-describedby')}`);
  const set = async (fn: (h: Host) => void) => {
    fn(fixture.componentInstance);
    await fixture.whenStable();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('names the group with a legend', () => {
    expect(fieldset().querySelector('legend')?.textContent?.trim()).toBe('My lines');
  });

  it('keeps the projected inputs inside the fieldset', () => {
    expect(fieldset().querySelectorAll('input[type=checkbox]').length).toBe(2);
  });

  it('describes the group with the hint', () => {
    expect(message()?.textContent?.trim()).toBe('Choose one or more.');
  });

  it('shows an error instead of the hint, with an icon', async () => {
    await set((h) => h.error.set('Pick a line.'));
    expect(message()?.textContent?.trim()).toBe('Pick a line.');
    expect(group().querySelector('.trakki-field-group__hint')).toBeNull();
    expect(message()?.querySelector('trakki-icon')).not.toBeNull();
    expect(group().classList).toContain('trakki-field-group--error');
  });

  it('drops aria-describedby when there is no message', async () => {
    await set((h) => h.hint.set(undefined));
    expect(fieldset().hasAttribute('aria-describedby')).toBe(false);
  });

  it('sets the layout class', async () => {
    expect(group().classList).toContain('trakki-field-group--stacked');
    await set((h) => h.layout.set('row'));
    expect(group().classList).toContain('trakki-field-group--row');
  });

  it('gives every group its own message id', async () => {
    const other = TestBed.createComponent(Host);
    await other.whenStable();
    const otherId = (other.nativeElement.querySelector('fieldset') as HTMLElement).getAttribute('aria-describedby');
    expect(otherId).not.toBe(fieldset().getAttribute('aria-describedby'));
  });
});
