import { Component, input, ViewEncapsulation } from '@angular/core';

import { Icon, IconName } from '../icon/icon';

/**
 * App bar — the app's top bar and its main navigation, in the TTC base
 * theme (TTC black, the red station mark). Matches the Figma `App bar`.
 *
 * Mobile-first: on a phone the links sit in a tab bar at the bottom, in
 * thumb reach; from the Wide breakpoint they move into the top bar. One set
 * of links in one `<nav>`, so screen readers meet them once.
 *
 * Router-agnostic: project your own anchors.
 * `<ttc-app-bar><a brand routerLink="/">Transit</a>
 * <a ttcNavLink icon="warning" routerLink="/alerts" routerLinkActive
 * ariaCurrentWhenActive="page">Alerts</a><button actions>Demo</button></ttc-app-bar>`
 *
 * @contains NavLink
 */
@Component({
  selector: 'ttc-app-bar',
  template: `
    <header class="ttc-app-bar__bar">
      <span class="ttc-app-bar__brand">
        <span class="ttc-app-bar__mark" aria-hidden="true"></span>
        <ng-content select="[brand]" />
      </span>
      <nav class="ttc-app-bar__nav" [attr.aria-label]="navLabel()"><ng-content select="[ttcNavLink]" /></nav>
      <span class="ttc-app-bar__actions"><ng-content select="[actions]" /></span>
    </header>
  `,
  // The nav link's styles live here too: links only appear inside the bar
  styleUrl: './app-bar.scss',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'ttc-app-bar', 'data-line': 'base' },
})
export class AppBar {
  /** Names the nav landmark for screen readers. */
  readonly navLabel = input('Main');
}

/**
 * One destination in the App bar. Put it on a real anchor; mark the current
 * page with `aria-current="page"` (Angular: `ariaCurrentWhenActive="page"`) —
 * that shows the station and is what screen readers announce.
 */
@Component({
  selector: 'a[ttcNavLink]',
  imports: [Icon],
  template: `
    <ttc-icon class="ttc-nav-link__icon" [name]="icon()" />
    <span class="ttc-nav-link__label"><ng-content /></span>
    <span class="ttc-nav-link__station" aria-hidden="true"></span>
  `,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'ttc-nav-link' },
})
export class NavLink {
  /** Repeats the label; hidden from assistive tech. */
  readonly icon = input.required<IconName>();
}
