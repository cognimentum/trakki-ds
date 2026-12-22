import { Component, computed, input, numberAttribute } from '@angular/core';

import { Icon, IconName } from '../icon/icon';

export type MessageTone = 'info' | 'success' | 'error';

const ICONS: Record<MessageTone, IconName> = { info: 'info', success: 'check-circle', error: 'warning-circle' };

/**
 * Message — a calm block that stands in for content: an error ("We can't
 * load live times right now"), a page that's coming soon, later an empty
 * state, or a warm all-clear (success). Matches the Figma `Message` set.
 *
 * An icon, a heading, then projected text and an optional `[actions]` slot
 * (a Button to try again). Error messages are announced (role="alert");
 * info messages are not. Write it in the rider voice: what happened, then
 * what to do.
 */
@Component({
  selector: 'trakki-message',
  imports: [Icon],
  template: `
    <trakki-icon class="trakki-message__icon" [name]="icon()" size="large" />
    <div class="trakki-message__content">
      <div class="trakki-message__heading" role="heading" [attr.aria-level]="headingLevel()">{{ heading() }}</div>
      <div class="trakki-message__body"><ng-content /></div>
      <div class="trakki-message__actions"><ng-content select="[actions]" /></div>
    </div>
  `,
  styleUrl: './message.scss',
  host: {
    '[class]': "'trakki-message trakki-message--' + tone()",
    '[attr.role]': "tone() === 'error' ? 'alert' : null",
  },
})
export class Message {
  readonly tone = input<MessageTone>('info');

  /** The point first: "We can't load live times right now." */
  readonly heading = input.required<string>();

  readonly headingLevel = input(2, { transform: numberAttribute });

  protected readonly icon = computed(() => ICONS[this.tone()]);
}
