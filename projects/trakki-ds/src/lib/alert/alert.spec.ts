import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LineNumber } from '../line-badge/line-badge';
import { ServiceStatus } from '../status-pill/status-pill';
import { Alert, AlertExpression } from './alert';

@Component({
  imports: [Alert],
  template: `
    <trakki-alert
      id="alert"
      [line]="line()"
      [status]="status()"
      [expression]="expression()"
      heading="Signal problem at Kipling"
      [meta]="meta()"
      >Allow an extra 10 minutes.</trakki-alert
    >
    <trakki-alert id="network" status="planned" heading="Service changes this weekend" label="Closed this weekend" />`,
})
class Host {
  readonly line = signal<LineNumber | undefined>('2');
  readonly status = signal<ServiceStatus>('delays');
  readonly expression = signal<AlertExpression>('default');
  readonly meta = signal<string | undefined>('Posted 1:52 pm · until 3 pm');
}

describe('Alert', () => {
  let fixture: ComponentFixture<Host>;
  const el = (id: string) => fixture.nativeElement.querySelector(`#${id}`) as HTMLElement;
  const set = async (fn: (h: Host) => void) => {
    fn(fixture.componentInstance);
    await fixture.whenStable();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('is an article with a level-3 heading', () => {
    expect(el('alert').getAttribute('role')).toBe('article');
    const heading = el('alert').querySelector('[role="heading"]');
    expect(heading?.textContent?.trim()).toBe('Signal problem at Kipling');
    expect(heading?.getAttribute('aria-level')).toBe('3');
  });

  it('never uses role="alert", so it does not interrupt screen readers', () => {
    expect(fixture.nativeElement.querySelector('[role="alert"]')).toBeNull();
  });

  it('shows the line badge, announced as the line', () => {
    expect(el('alert').querySelector('trakki-line-badge')?.getAttribute('aria-label')).toBe('Line 2');
  });

  it('puts the badge in the title row, so body text gets the full width', () => {
    const badge = el('alert').querySelector('trakki-line-badge')!;
    expect(badge.closest('.trakki-alert__title')).not.toBeNull();
    expect(el('alert').querySelector('.trakki-alert__title .trakki-alert__heading')).not.toBeNull();
  });

  it('drops the badge for a network-wide alert', () => {
    expect(el('network').querySelector('trakki-line-badge')).toBeNull();
  });

  it('names the severity with the status pill', () => {
    const pill = el('alert').querySelector('trakki-status-pill');
    expect(pill?.classList).toContain('trakki-status-pill--delays');
    expect(pill?.textContent?.trim()).toBe('Delays');
  });

  it('replaces the pill label with label', () => {
    expect(el('network').querySelector('trakki-status-pill')?.textContent?.trim()).toBe('Closed this weekend');
  });

  it('shows projected text as the body, and meta below it', () => {
    expect(el('alert').querySelector('.trakki-alert__body')?.textContent?.trim()).toBe('Allow an extra 10 minutes.');
    expect(el('alert').querySelector('.trakki-alert__meta')?.textContent?.trim()).toBe('Posted 1:52 pm · until 3 pm');
  });

  it('hides meta when empty', async () => {
    await set((h) => h.meta.set(undefined));
    expect(el('alert').querySelector('.trakki-alert__meta')).toBeNull();
  });

  it('sets expression and status classes', async () => {
    expect(el('alert').classList).toContain('trakki-alert--default');
    expect(el('alert').classList).toContain('trakki-alert--delays');
    await set((h) => h.status.set('no-service'));
    expect(el('alert').classList).toContain('trakki-alert--no-service');
    expect(el('alert').classList).not.toContain('trakki-alert--delays');
  });

  it('Default does not set a theme; Bold themes the block by its line, with a ringed badge', async () => {
    expect(el('alert').hasAttribute('data-line')).toBe(false);
    expect(el('alert').querySelector('trakki-line-badge')?.classList).not.toContain('trakki-line-badge--ring');
    await set((h) => h.expression.set('bold'));
    expect(el('alert').classList).toContain('trakki-alert--bold');
    expect(el('alert').getAttribute('data-line')).toBe('2');
    expect(el('alert').querySelector('trakki-line-badge')?.classList).toContain('trakki-line-badge--ring');
  });

  it('Plain sets its class and no theme', async () => {
    await set((h) => h.expression.set('plain'));
    expect(el('alert').classList).toContain('trakki-alert--plain');
    expect(el('alert').hasAttribute('data-line')).toBe(false);
  });

  it('Bold without a line uses the TTC base theme', async () => {
    await set((h) => {
      h.expression.set('bold');
      h.line.set(undefined);
    });
    expect(el('alert').getAttribute('data-line')).toBe('base');
  });
});
