import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextField, TextFieldInput, TextFieldSize } from './text-field';

@Component({
  imports: [TextField, TextFieldInput],
  template: `
    <trakki-text-field label="Station" [hint]="hint()" [error]="error()" [size]="size()" icon="magnifying-glass">
      <input trakkiInput placeholder="Search stations" [disabled]="disabled()" />
    </trakki-text-field>`,
})
class Host {
  readonly hint = signal<string | undefined>('Station name or stop number');
  readonly error = signal<string | undefined>(undefined);
  readonly size = signal<TextFieldSize>('default');
  readonly disabled = signal(false);
}

describe('TextField', () => {
  let fixture: ComponentFixture<Host>;
  const field = () => fixture.nativeElement.querySelector('trakki-text-field') as HTMLElement;
  const inputEl = () => fixture.nativeElement.querySelector('input') as HTMLInputElement;
  const set = async (fn: (h: Host) => void) => {
    fn(fixture.componentInstance);
    await fixture.whenStable();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('labels the input', () => {
    const label = field().querySelector('label') as HTMLLabelElement;
    expect(label.textContent?.trim()).toBe('Station');
    expect(inputEl().id).toBeTruthy();
    expect(label.htmlFor).toBe(inputEl().id);
  });

  it('describes the input with the hint', () => {
    const id = inputEl().getAttribute('aria-describedby');
    expect(id).toBeTruthy();
    expect(field().querySelector(`#${id}`)?.textContent?.trim()).toBe('Station name or stop number');
    expect(inputEl().hasAttribute('aria-invalid')).toBe(false);
  });

  it('shows an error instead of the hint, marks the input invalid and describes it', async () => {
    await set((h) => h.error.set('No station called “Unoin”. Check the spelling.'));
    expect(field().classList).toContain('trakki-text-field--error');
    expect(field().querySelector('.trakki-text-field__hint')).toBeNull();
    const id = inputEl().getAttribute('aria-describedby');
    expect(field().querySelector(`#${id}`)?.textContent?.trim()).toBe('No station called “Unoin”. Check the spelling.');
    expect(inputEl().getAttribute('aria-invalid')).toBe('true');
    expect(field().querySelector('.trakki-text-field__error trakki-icon')).not.toBeNull();
  });

  it('drops aria-describedby when there is no message', async () => {
    await set((h) => h.hint.set(undefined));
    expect(inputEl().hasAttribute('aria-describedby')).toBe(false);
  });

  it('sets the size class', async () => {
    expect(field().classList).toContain('trakki-text-field--default');
    await set((h) => h.size.set('large'));
    expect(field().classList).toContain('trakki-text-field--large');
  });

  it('shows the leading icon, hidden from assistive tech', () => {
    expect(field().querySelector('.trakki-text-field__icon')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('gives every field its own input id', async () => {
    const other = TestBed.createComponent(Host);
    await other.whenStable();
    expect((other.nativeElement.querySelector('input') as HTMLInputElement).id).not.toBe(inputEl().id);
  });

  it('keeps the native input in charge of disabled', async () => {
    await set((h) => h.disabled.set(true));
    expect(inputEl().disabled).toBe(true);
  });
});
