import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BadgeSize, LineBadge, LineNumber, RouteType } from './line-badge';

@Component({
  imports: [LineBadge],
  template: `<trakki-line-badge [line]="line()" [route]="route()" [routeType]="routeType()" [size]="size()" [ring]="ring()" [decorative]="decorative()" />`,
})
class Host {
  readonly line = signal<LineNumber>('1');
  readonly route = signal<string | undefined>(undefined);
  readonly routeType = signal<RouteType>('regular');
  readonly size = signal<BadgeSize>('default');
  readonly ring = signal(false);
  readonly decorative = signal(false);
}

describe('LineBadge', () => {
  let fixture: ComponentFixture<Host>;
  const badge = () => fixture.nativeElement.querySelector('trakki-line-badge') as HTMLElement;
  const set = async (fn: (h: Host) => void) => {
    fn(fixture.componentInstance);
    await fixture.whenStable();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('renders a line badge with its number, data-line and an accessible name', () => {
    expect(badge().textContent?.trim()).toBe('1');
    expect(badge().getAttribute('data-line')).toBe('1');
    expect(badge().getAttribute('role')).toBe('img');
    expect(badge().getAttribute('aria-label')).toBe('Line 1');
    expect(badge().classList).toContain('trakki-line-badge');
    expect(badge().classList).toContain('trakki-line-badge--default');
  });

  it('follows the line input', async () => {
    await set((h) => h.line.set('4'));
    expect(badge().textContent?.trim()).toBe('4');
    expect(badge().getAttribute('data-line')).toBe('4');
    expect(badge().getAttribute('aria-label')).toBe('Line 4');
  });

  it('renders a route badge without data-line when route is set', async () => {
    await set((h) => h.route.set('52'));
    expect(badge().textContent?.trim()).toBe('52');
    expect(badge().hasAttribute('data-line')).toBe(false);
    expect(badge().classList).toContain('trakki-line-badge--route');
    expect(badge().classList).not.toContain('trakki-line-badge--express');
    expect(badge().getAttribute('aria-label')).toBe('Route 52');
  });

  it('applies the express class to express routes only', async () => {
    await set((h) => h.routeType.set('express'));
    expect(badge().classList).not.toContain('trakki-line-badge--express');
    await set((h) => h.route.set('900'));
    expect(badge().classList).toContain('trakki-line-badge--express');
  });

  it.each<BadgeSize>(['small', 'large'])('applies the %s size class', async (size) => {
    await set((h) => h.size.set(size));
    expect(badge().classList).toContain(`trakki-line-badge--${size}`);
    expect(badge().classList).not.toContain('trakki-line-badge--default');
    expect(badge().classList).toContain('trakki-line-badge');
  });

  it('adds the ring to line badges only', async () => {
    await set((h) => h.ring.set(true));
    expect(badge().classList).toContain('trakki-line-badge--ring');
    await set((h) => h.route.set('52'));
    expect(badge().classList).not.toContain('trakki-line-badge--ring');
  });

  it('hides a decorative badge from assistive tech', async () => {
    await set((h) => h.decorative.set(true));
    expect(badge().getAttribute('aria-hidden')).toBe('true');
    expect(badge().hasAttribute('role')).toBe(false);
    expect(badge().hasAttribute('aria-label')).toBe(false);
  });
});
