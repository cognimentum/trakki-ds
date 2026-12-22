import { Component, input, numberAttribute, ViewEncapsulation } from '@angular/core';

import { Icon, IconName } from '../icon/icon';

/**
 * Card — one thing riders pick between: a station entrance, later a news
 * story. Matches the Figma `Card` component.
 *
 * A heading, one to three `<ttc-card-detail>`s (read as a list), then any
 * other projected content. The 4px top edge is `theme/accent`, so set
 * `data-line` on a parent for the line's colour; it's decorative:
 * `<ttc-card heading="Front Street"><ttc-card-detail icon="elevator">
 * Step-free</ttc-card-detail></ttc-card>`.
 *
 * Don't put a list of the same thing in cards — use rows.
 *
 * @contains CardDetail
 */
@Component({
  selector: 'ttc-card',
  template: `
    <div class="ttc-card__heading" role="heading" [attr.aria-level]="headingLevel()">{{ heading() }}</div>
    <div class="ttc-card__details" role="list"><ng-content select="ttc-card-detail" /></div>
    <ng-content />
  `,
  // The detail's styles live here too: a detail is always inside a card
  styleUrl: './card.scss',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'ttc-card' },
})
export class Card {
  /** What the card is about, as riders say it: "Front Street". */
  readonly heading = input.required<string>();

  /** The heading's level in the page outline. */
  readonly headingLevel = input(3, { transform: numberAttribute });
}

/** One fact on a card: an icon and one short line. The words carry it; the icon is hidden. */
@Component({
  selector: 'ttc-card-detail',
  imports: [Icon],
  template: `<ttc-icon class="ttc-card-detail__icon" [name]="icon()" /><span class="ttc-card-detail__text"><ng-content /></span>`,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'ttc-card-detail', role: 'listitem' },
})
export class CardDetail {
  /** Matches the words: `elevator` for "Step-free", `stairs` for "Stairs only", `clock` for hours. */
  readonly icon = input.required<IconName>();
}
