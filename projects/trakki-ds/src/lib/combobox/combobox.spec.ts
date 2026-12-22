import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Combobox, ComboboxOption } from './combobox';

const OPTIONS: ComboboxOption[] = [
  { id: 'dufferin', label: 'Dufferin', lines: ['2'], note: 'Elevator out until 6 pm', icon: 'elevator' },
  { id: 'dundas-west', label: 'Dundas West', lines: ['2'], note: 'Step-free', icon: 'elevator' },
  { id: 'dupont', label: 'Dupont', lines: ['1'], note: 'Step-free', icon: 'elevator' },
  { id: 'union', label: 'Union', lines: ['1'], note: 'Step-free', icon: 'elevator' },
];

@Component({
  imports: [Combobox],
  template: `<trakki-combobox label="From" [options]="options" [(value)]="value" [noun]="{ one: 'station', other: 'stations' }" />`,
})
class Host {
  readonly options = OPTIONS;
  readonly value = signal<string | null>(null);
}

describe('Combobox', () => {
  let fixture: ComponentFixture<Host>;
  const el = <T extends Element>(s: string) => fixture.nativeElement.querySelector(s) as T;
  const input = () => el<HTMLInputElement>('input');
  const options = () => [...fixture.nativeElement.querySelectorAll('[role="option"]')] as HTMLElement[];
  const status = () => el<HTMLElement>('[role="status"]').textContent?.trim();

  const type = async (text: string) => {
    input().dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    await fixture.whenStable();
    input().value = text;
    input().dispatchEvent(new InputEvent('input', { bubbles: true }));
    await fixture.whenStable();
  };
  const press = async (key: string) => {
    input().dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
    await fixture.whenStable();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('is a labelled combobox, closed until the rider types', () => {
    expect(input().getAttribute('role')).toBe('combobox');
    expect(el<HTMLLabelElement>('label').htmlFor).toBe(input().id);
    expect(input().getAttribute('aria-expanded')).toBe('false');
    expect(options().length).toBe(0);
    expect(status()).toBe('');
  });

  it('suggests stations by the start of any word, with their notes, and counts them', async () => {
    await type('du');
    expect(options().map((o) => o.textContent)).toEqual([
      expect.stringContaining('Elevator out until 6 pm'),
      expect.stringContaining('Dundas West'),
      expect.stringContaining('Dupont'),
    ]);
    expect(status()).toBe('3 stations');
    await type('west');
    expect(options().length).toBe(1);
    expect(status()).toBe('1 station');
  });

  it('says when nothing matches', async () => {
    await type('unoin');
    expect(options().length).toBe(0);
    expect(status()).toBe('No stations');
  });

  it('picks with the keyboard', async () => {
    await type('du');
    await press('ArrowDown');
    await press('Enter');
    expect(fixture.componentInstance.value()).toBe('dundas-west');
    expect(input().value).toBe('Dundas West');
    expect(input().getAttribute('aria-expanded')).toBe('false');
  });

  it('picks with a tap', async () => {
    await type('du');
    options()[2].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toBe('dupont');
    expect(input().value).toBe('Dupont');
  });

  it('drops the picked station when the rider types again', async () => {
    await type('du');
    await press('Enter');
    await type('Duf');
    expect(fixture.componentInstance.value()).toBeNull();
  });

  it('closes on Escape, and clears the field on the second Escape', async () => {
    await type('du');
    await press('Enter');
    await press('ArrowDown');
    await press('Escape');
    expect(input().getAttribute('aria-expanded')).toBe('false');
    expect(input().value).toBe('Dufferin');
    await press('Escape');
    expect(input().value).toBe('');
    expect(fixture.componentInstance.value()).toBeNull();
  });

  it('shows the name of a value set from outside', async () => {
    fixture.componentInstance.value.set('union');
    await fixture.whenStable();
    expect(input().value).toBe('Union');
  });
});
