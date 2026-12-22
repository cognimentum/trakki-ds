import { Component, computed, input, ViewEncapsulation } from '@angular/core';

import { Icon } from '../icon/icon';

export type FieldGroupLayout = 'stacked' | 'row';

let nextId = 0;

/**
 * Field group — one question with several options. Matches the Figma
 * `Field group` set. A native fieldset and legend, then a hint or an error,
 * then your own checkboxes, radios or line chips, so forms work as usual:
 * `<ttc-field-group label="Sort alerts by">
 *   <ttc-radio><input type="radio" ttcRadio name="sort" /> Newest first</ttc-radio>
 * </ttc-field-group>`.
 *
 * `row` is for chips: one line that scrolls sideways on a phone and wraps
 * from 768px. It bleeds into the page gutter, so place it in a container
 * padded by `layout/gutter`.
 */
@Component({
  selector: 'ttc-field-group',
  imports: [Icon],
  templateUrl: './field-group.html',
  styleUrl: './field-group.scss',
  encapsulation: ViewEncapsulation.None,
  host: {
    '[class]': "'ttc-field-group ttc-field-group--' + layout()",
    '[class.ttc-field-group--error]': '!!error()',
  },
})
export class FieldGroup {
  /** The visible title of the group. */
  readonly label = input.required<string>();

  /** Help under the title. Replaced by the error when there is one. */
  readonly hint = input<string>();

  /** What's missing or wrong, for the group as a whole. */
  readonly error = input<string>();

  readonly layout = input<FieldGroupLayout>('stacked');

  private readonly messageId = `ttc-field-group-${nextId++}-message`;

  protected readonly describedBy = computed(() => (this.error() || this.hint() ? this.messageId : null));
}
