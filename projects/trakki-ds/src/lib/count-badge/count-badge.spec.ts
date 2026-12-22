import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CountBadge, CountBadgeTone } from './count-badge';

@Component({
  imports: [CountBadge],
  template: `<trakki-count-badge [count]="count()" label="alerts" [tone]="tone()" />`,
})
class Host {
  readonly count = signal(2);
  readonly tone = signal<CountBadgeTone>('neutral');
}

describe('CountBadge', () => {
  let fixture: ComponentFixture<Host>;
  const el = () => fixture.nativeElement.querySelector('trakki-count-badge') as HTMLElement;
  const set = async (fn: (h: Host) => void) => {
    fn(fixture.componentInstance);
    await fixture.whenStable();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('shows the number', () => {
    expect(el().textContent?.trim()).toBe('2');
  });

  it('is announced with its noun, never a bare number', () => {
    expect(el().getAttribute('role')).toBe('img');
    expect(el().getAttribute('aria-label')).toBe('2 alerts');
    expect(el().querySelector('span')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('caps the display at 99+, but announces the real count', async () => {
    await set((h) => h.count.set(140));
    expect(el().textContent?.trim()).toBe('99+');
    expect(el().getAttribute('aria-label')).toBe('140 alerts');
  });

  it('sets size and tone classes', async () => {
    expect(el().classList).toContain('trakki-count-badge--default');
    expect(el().classList).toContain('trakki-count-badge--neutral');
    await set((h) => h.tone.set('strong'));
    expect(el().classList).toContain('trakki-count-badge--strong');
  });
});
