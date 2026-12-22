import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Loading } from '../loading/loading';
import { Message } from './message';

@Component({
  imports: [Message, Loading],
  template: `
    <ttc-message id="soon" heading="My lines is coming soon">Pick your lines and see only those.</ttc-message>
    <ttc-message id="error" tone="error" heading="We can't load live times right now." headingLevel="3">
      Try again in a minute.
      <button actions type="button">Try again</button>
    </ttc-message>
    <ttc-message id="ok" tone="success" heading="All your lines are running normally." />
    <ttc-loading id="loading" label="Loading live times" />`,
})
class Host {}

describe('Message and Loading', () => {
  let fixture: ComponentFixture<Host>;
  const q = <T extends Element>(sel: string) => fixture.nativeElement.querySelector(sel) as T;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('shows the heading as a level-2 heading by default', () => {
    const h = q('#soon .ttc-message__heading');
    expect(h.textContent?.trim()).toBe('My lines is coming soon');
    expect(h.getAttribute('aria-level')).toBe('2');
    expect(q('#error .ttc-message__heading').getAttribute('aria-level')).toBe('3');
  });

  it('announces errors, not info', () => {
    expect(q('#error').getAttribute('role')).toBe('alert');
    expect(q('#soon').getAttribute('role')).toBeNull();
  });

  it('uses a different icon per tone, hidden from assistive tech', () => {
    expect(q('#error ttc-icon').getAttribute('aria-hidden')).toBe('true');
    expect(q('#error').classList).toContain('ttc-message--error');
  });

  it('projects body and actions', () => {
    expect(q('#error .ttc-message__body').textContent).toContain('Try again in a minute.');
    expect(q('#error .ttc-message__actions button').textContent).toBe('Try again');
  });

  it('loading is a polite status with words; the track is decorative', () => {
    expect(q('#loading').getAttribute('role')).toBe('status');
    expect(q('#loading .ttc-loading__label').textContent).toBe('Loading live times');
    expect(q('#loading .ttc-loading__track').getAttribute('aria-hidden')).toBe('true');
  });

  it('has a calm success tone, not announced', () => {
    expect(q('#ok').classList).toContain('ttc-message--success');
    expect(q('#ok').getAttribute('role')).toBeNull();
  });
});
