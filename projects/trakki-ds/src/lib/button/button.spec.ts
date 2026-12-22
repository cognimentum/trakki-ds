import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Button, ButtonSize, ButtonTone, ButtonVariant } from './button';

@Component({
  imports: [Button],
  template: `<trakki-button [variant]="variant()" [size]="size()" [tone]="tone()" [disabled]="disabled()" [type]="type()">Plan trip</trakki-button>`,
})
class Host {
  readonly variant = signal<ButtonVariant>('primary');
  readonly size = signal<ButtonSize>('default');
  readonly disabled = signal(false);
  readonly type = signal<'button' | 'submit' | 'reset'>('button');
  readonly tone = signal<ButtonTone>('default');
}

describe('Button', () => {
  let fixture: ComponentFixture<Host>;
  const button = () => fixture.nativeElement.querySelector('button') as HTMLButtonElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('projects its label and defaults to a primary, default-size, type="button" button', () => {
    expect(button().textContent?.trim()).toBe('Plan trip');
    expect(button().classList).toContain('trakki-button--primary');
    expect(button().classList).toContain('trakki-button--default');
    expect(button().type).toBe('button');
  });

  it.each<ButtonVariant>(['primary', 'secondary', 'tertiary', 'danger'])('applies the %s variant class', async (variant) => {
    fixture.componentInstance.variant.set(variant);
    await fixture.whenStable();
    expect(button().classList).toContain(`trakki-button--${variant}`);
  });

  it('applies the small size class', async () => {
    fixture.componentInstance.size.set('small');
    await fixture.whenStable();
    expect(button().classList).toContain('trakki-button--small');
    expect(button().classList).not.toContain('trakki-button--default');
  });

  it('applies the large size class', async () => {
    fixture.componentInstance.size.set('large');
    await fixture.whenStable();
    expect(button().classList).toContain('trakki-button--large');
    expect(button().classList).not.toContain('trakki-button--default');
  });

  it('defaults to the default tone and switches to on-colour inside a line block', async () => {
    expect(button().classList).not.toContain('trakki-button--on-colour');
    fixture.componentInstance.tone.set('on-colour');
    await fixture.whenStable();
    expect(button().classList).toContain('trakki-button--on-colour');
  });

  it('disables the native button', async () => {
    fixture.componentInstance.disabled.set(true);
    await fixture.whenStable();
    expect(button().disabled).toBe(true);
  });

  it('passes the type through, so it can submit a form', async () => {
    fixture.componentInstance.type.set('submit');
    await fixture.whenStable();
    expect(button().type).toBe('submit');
  });

  it('is a toggle button only when pressed is set', async () => {
    expect(button().hasAttribute('aria-pressed')).toBe(false);
    const toggle = TestBed.createComponent(Button);
    toggle.componentRef.setInput('pressed', true);
    await toggle.whenStable();
    const b = toggle.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(b.getAttribute('aria-pressed')).toBe('true');
    toggle.componentRef.setInput('pressed', false);
    await toggle.whenStable();
    expect(b.getAttribute('aria-pressed')).toBe('false');
  });
});
