import { booleanAttribute, Component, input, ViewEncapsulation } from '@angular/core';

import { Icon } from '../icon/icon';

/**
 * Accordion — folds information riders need only sometimes: hours,
 * connections, a list where nothing needs action. Matches the Figma
 * `Accordion item` set.
 *
 * Each item is a native `<details>`/`<summary>`: keyboard, screen readers
 * (expanded / collapsed) and find-in-page work with no script. The caret
 * sits in a station that fills with the line colour (`theme/block`) when
 * the item opens, so set `data-line` on a parent to theme it:
 * `<trakki-accordion><trakki-accordion-item label="Hours" meta="Open today" open>
 * Open daily, 6 am – 1:30 am.</trakki-accordion-item></trakki-accordion>`.
 *
 * Don't fold anything a rider must act on.
 *
 * @contains AccordionItem
 */
@Component({
  selector: 'trakki-accordion',
  template: `<ng-content />`,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'trakki-accordion' },
})
export class Accordion {}

/** One folded section in a `<trakki-accordion>`. Project the panel content. */
@Component({
  selector: 'trakki-accordion-item',
  imports: [Icon],
  template: `
    <details class="trakki-accordion-item__details" [open]="open()" [attr.name]="name() ?? null">
      <summary class="trakki-accordion-item__summary">
        <span class="trakki-accordion-item__label">{{ label() }}</span>
        @if (meta()) {
          <span class="trakki-accordion-item__meta">{{ meta() }}</span>
        }
        <span class="trakki-accordion-item__station" aria-hidden="true">
          <trakki-icon class="trakki-accordion-item__caret" name="caret-down" weight="bold" size="small" />
        </span>
      </summary>
      <div class="trakki-accordion-item__panel"><ng-content /></div>
    </details>
  `,
  // The group's styles live here too: an item is always present
  styleUrl: './accordion.scss',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'trakki-accordion-item' },
})
export class AccordionItem {
  /** What's inside, as a plain noun: "Hours", "Connections". */
  readonly label = input.required<string>();

  /** The answer in brief, when it fits: "Open today", "All in service". */
  readonly meta = input<string>();

  /** Open on first render. The rider can still toggle it. */
  readonly open = input(false, { transform: booleanAttribute });

  /** Items sharing a name open one at a time (native exclusive accordion). */
  readonly name = input<string>();
}
