import { Component, computed, Directive, inject, input, ViewEncapsulation } from '@angular/core';

import { Icon, IconName } from '../icon/icon';

export type TextFieldSize = 'small' | 'default' | 'large';

let nextId = 0;

/**
 * Text Field — a label, an input, and a hint or an error below. Matches the
 * Figma `Text field` component set (Size × State). Sizes line up with the
 * Button: 28 / 40 / 56.
 *
 * Project a native input marked `trakkiInput`, so forms work as usual
 * (`formControl`, `ngModel`, `value`, `type`…):
 * `<trakki-text-field label="Station" hint="Station name or stop number">
 *   <input trakkiInput placeholder="Search stations" /></trakki-text-field>`.
 * The field wires the label, hint and error to the input for screen
 * readers, and sets `aria-invalid` when there's an error.
 *
 * Focus shows the two-layer ring (as on the Button) plus a border in the
 * line's colour (`theme/focus-accent`) — the one playful detail.
 */
@Component({
  selector: 'trakki-text-field',
  imports: [Icon],
  templateUrl: './text-field.html',
  styleUrl: './text-field.scss',
  encapsulation: ViewEncapsulation.None,
  host: {
    '[class]': "'trakki-text-field trakki-text-field--' + size()",
    '[class.trakki-text-field--error]': '!!error()',
  },
})
export class TextField {
  /** Always shown — a placeholder is not a label. */
  readonly label = input.required<string>();

  /** Help below the field. Replaced by the error when there is one. */
  readonly hint = input<string>();

  /** What went wrong and how to fix it. Marks the input invalid. */
  readonly error = input<string>();

  readonly size = input<TextFieldSize>('default');

  /** Optional leading icon, e.g. `magnifying-glass` for search. */
  readonly icon = input<IconName>();

  readonly inputId = `trakki-text-field-${nextId++}`;
  protected readonly messageId = `${this.inputId}-message`;

  /** The id the input points at for its description, if there's a message. */
  readonly describedBy = computed(() => (this.error() || this.hint() ? this.messageId : null));
}

/**
 * Marks the native input inside a `<trakki-text-field>` and wires it to the
 * field's label, hint and error.
 */
@Directive({
  selector: 'input[trakkiInput], textarea[trakkiInput]',
  host: {
    class: 'trakki-text-field__input',
    '[id]': 'field.inputId',
    '[attr.aria-describedby]': 'field.describedBy()',
    '[attr.aria-invalid]': "field.error() ? 'true' : null",
  },
})
export class TextFieldInput {
  protected readonly field = inject(TextField);
}
