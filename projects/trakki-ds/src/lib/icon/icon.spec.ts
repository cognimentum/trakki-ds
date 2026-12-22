import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Icon, IconName, IconSize, IconWeight } from './icon';
import { ICONS } from './icons.generated';

@Component({
  imports: [Icon],
  template: `<trakki-icon [name]="name()" [weight]="weight()" [size]="size()" [label]="label()" />`,
})
class Host {
  readonly name = signal<IconName>('elevator');
  readonly weight = signal<IconWeight>('regular');
  readonly size = signal<IconSize | undefined>(undefined);
  readonly label = signal<string | undefined>(undefined);
}

describe('Icon', () => {
  let fixture: ComponentFixture<Host>;
  const icon = () => fixture.nativeElement.querySelector('trakki-icon') as HTMLElement;
  const path = () => icon().querySelector('svg path')?.getAttribute('d');
  const dOf = (markup: string) => /d="([^"]+)"/.exec(markup)?.[1];

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('renders the named icon as a decorative inline SVG', () => {
    expect(path()).toBe(dOf(ICONS.elevator.regular));
    expect(icon().getAttribute('aria-hidden')).toBe('true');
    expect(icon().hasAttribute('role')).toBe(false);
    expect(icon().className).toBe('trakki-icon');
  });

  it('switches weight and size', async () => {
    fixture.componentInstance.weight.set('bold');
    fixture.componentInstance.size.set('large');
    await fixture.whenStable();
    expect(path()).toBe(dOf(ICONS.elevator.bold));
    expect(icon().classList).toContain('trakki-icon--large');
  });

  it('becomes an image with an accessible name when labelled', async () => {
    fixture.componentInstance.label.set('Elevator');
    await fixture.whenStable();
    expect(icon().getAttribute('role')).toBe('img');
    expect(icon().getAttribute('aria-label')).toBe('Elevator');
    expect(icon().hasAttribute('aria-hidden')).toBe(false);
  });
});
