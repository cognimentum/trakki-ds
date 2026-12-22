import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppBar, NavLink } from './app-bar';

@Component({
  imports: [AppBar, NavLink],
  template: `
    <ttc-app-bar>
      <a brand href="/">Transit</a>
      <a ttcNavLink icon="subway" href="/my-lines">My lines</a>
      <a ttcNavLink icon="warning" href="/alerts" aria-current="page">Alerts</a>
      <button actions type="button">Demo</button>
    </ttc-app-bar>`,
})
class Host {}

describe('AppBar', () => {
  let fixture: ComponentFixture<Host>;
  const q = <T extends Element>(sel: string) => fixture.nativeElement.querySelector(sel) as T;
  const qa = (sel: string) => [...fixture.nativeElement.querySelectorAll(sel)] as HTMLElement[];

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('is a header that stays in the TTC base theme', () => {
    const header = q('ttc-app-bar header');
    expect(header).not.toBeNull();
    expect(q('ttc-app-bar').getAttribute('data-line')).toBe('base');
  });

  it('puts the brand in the header, with a decorative station mark', () => {
    expect(q('.ttc-app-bar__brand a[brand]').textContent).toBe('Transit');
    expect(q('.ttc-app-bar__mark').getAttribute('aria-hidden')).toBe('true');
  });

  it('puts the links in one labelled nav landmark', () => {
    const navs = qa('ttc-app-bar nav');
    expect(navs.length).toBe(1);
    expect(navs[0].getAttribute('aria-label')).toBe('Main');
    expect(qa('nav a[ttcNavLink]').map((a) => a.textContent?.trim())).toEqual(['My lines', 'Alerts']);
  });

  it('keeps links as real anchors, with the icon and station hidden', () => {
    const link = q<HTMLAnchorElement>('a[ttcNavLink]');
    expect(link.getAttribute('href')).toBe('/my-lines');
    expect(link.querySelector('ttc-icon')?.getAttribute('aria-hidden')).toBe('true');
    expect(link.querySelector('.ttc-nav-link__station')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('projects actions into the header', () => {
    expect(q('.ttc-app-bar__actions button[actions]').textContent).toBe('Demo');
  });
});
