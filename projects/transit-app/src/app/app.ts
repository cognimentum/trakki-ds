import { Component, DOCUMENT, ElementRef, inject, signal, viewChild } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AppBar, Button, NavLink, Radio, RadioInput, FieldGroup } from 'trakki-ds';

import { ScenarioService } from './data/scenario.service';
import type { ScenarioId } from './data/fixtures';

/**
 * The app shell: skip link, App bar (bottom tabs on a phone), the page,
 * the footer, and the Demo dialog. On every navigation it moves focus to
 * the page's heading and announces the new page — what a full page load
 * would do for a screen reader.
 */
@Component({
  selector: 'app-root',
  imports: [FieldGroup, RouterOutlet, RouterLink, RouterLinkActive, AppBar, NavLink, Button, Radio, RadioInput],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly scenario = inject(ScenarioService);
  protected readonly announcement = signal('');
  private readonly document = inject(DOCUMENT);
  private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');
  private readonly demo = viewChild.required<ElementRef<HTMLDialogElement>>('demo');

  constructor() {
    let first = true;
    inject(Router).events.subscribe((event) => {
      if (!(event instanceof NavigationEnd)) return;
      if (first) {
        first = false;
        return;
      }
      // Wait for the page (and its title) to render
      setTimeout(() => this.focusPage(), 50);
    });
  }

  protected skipToContent(event: Event): void {
    event.preventDefault();
    this.main().nativeElement.focus();
  }

  protected openDemo(): void {
    this.demo().nativeElement.showModal();
  }

  protected closeDemo(): void {
    this.demo().nativeElement.close();
  }

  protected choose(id: ScenarioId): void {
    void this.scenario.select(id);
  }

  private focusPage(): void {
    const main = this.main().nativeElement;
    const heading = main.querySelector<HTMLElement>('h1');
    const target = heading ?? main;
    if (heading) heading.tabIndex = -1;
    target.focus({ preventScroll: true });
    this.announcement.set(this.document.title);
  }
}
