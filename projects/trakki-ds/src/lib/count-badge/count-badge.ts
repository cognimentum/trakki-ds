import { Component, computed, input, numberAttribute } from '@angular/core';

export type CountBadgeSize = 'small' | 'default';
export type CountBadgeTone = 'neutral' | 'strong';

/**
 * Count Badge — a number in a lozenge, right after the thing it counts
 * ("Delays [2]"). Matches the Figma `Count badge` set.
 *
 * Always wider than tall: a circle with a number means a line, a rectangle
 * a route. Neutral for group headings, Strong for emphasis. It's announced
 * with its noun — `label="alerts"` reads "2 alerts" — never a bare number.
 * Above 99 it shows "99+". The count must match what's shown below it.
 */
@Component({
  selector: 'trakki-count-badge',
  template: '<span aria-hidden="true">{{ display() }}</span>',
  styleUrl: './count-badge.scss',
  host: {
    '[class]': "'trakki-count-badge trakki-count-badge--' + size() + ' trakki-count-badge--' + tone()",
    role: 'img',
    '[attr.aria-label]': "count() + ' ' + label()",
  },
})
export class CountBadge {
  readonly count = input.required({ transform: numberAttribute });

  /** What's counted, for screen readers: "alerts", "elevators out of service". */
  readonly label = input.required<string>();

  readonly size = input<CountBadgeSize>('default');

  readonly tone = input<CountBadgeTone>('neutral');

  protected readonly display = computed(() => (this.count() > 99 ? '99+' : String(this.count())));
}
