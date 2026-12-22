import { Component, computed, inject, input } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

import { ICONS, IconName, IconWeight } from './icons.generated';

export type { IconName, IconWeight } from './icons.generated';
export type IconSize = 'small' | 'default' | 'large';

/**
 * Icon — one icon from the curated Phosphor set (icons/icons.json). Matches
 * the Figma `Icons` page. Takes the current text colour.
 *
 * Decorative by default (hidden from assistive tech). Give it a `label`
 * when the icon carries meaning on its own, e.g. an icon-only button.
 */
@Component({
  selector: 'trakki-icon',
  template: `<svg viewBox="0 0 256 256" fill="currentColor" focusable="false" [innerHTML]="markup()"></svg>`,
  styleUrl: './icon.scss',
  host: {
    '[class]': "size() ? 'trakki-icon trakki-icon--' + size() : 'trakki-icon'",
    '[attr.role]': "label() ? 'img' : null",
    '[attr.aria-label]': 'label() || null',
    '[attr.aria-hidden]': "label() ? null : 'true'",
  },
})
export class Icon {
  private readonly sanitizer = inject(DomSanitizer);

  readonly name = input.required<IconName>();
  readonly weight = input<IconWeight>('regular');
  /** Leave unset to follow the container (a button sets the size that matches its own). */
  readonly size = input<IconSize>();

  /** Accessible name. Leave empty when text next to the icon says the same thing. */
  readonly label = input<string>();

  // The markup is generated at build time from the Phosphor package, never
  // from user input, so it's safe to trust.
  protected readonly markup = computed(() =>
    this.sanitizer.bypassSecurityTrustHtml(ICONS[this.name()][this.weight()]),
  );
}
