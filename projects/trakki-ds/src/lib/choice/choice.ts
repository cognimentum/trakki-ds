import { Component, Directive, ViewEncapsulation } from '@angular/core';

import { Icon } from '../icon/icon';

/**
 * Checkbox — any number of choices. Matches the Figma `Checkbox` set.
 * Project a native checkbox marked `ttcCheckbox` and the label as content,
 * so forms work as usual:
 * `<ttc-checkbox><input type="checkbox" ttcCheckbox /> Line 2 Bloor-Danforth</ttc-checkbox>`.
 * The whole row is the label, so it's all clickable. Group checkboxes in a
 * `<fieldset>` with a `<legend>`.
 */
@Component({
  selector: 'ttc-checkbox',
  imports: [Icon],
  template: `
    <label class="ttc-choice__row">
      <ng-content select="input" />
      <span class="ttc-choice__control" aria-hidden="true">
        <ttc-icon class="ttc-choice__check" name="check" weight="bold" size="small" />
      </span>
      <span class="ttc-choice__label"><ng-content /></span>
    </label>
  `,
  styleUrl: './choice.scss',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'ttc-choice ttc-choice--checkbox' },
})
export class Checkbox {}

/**
 * Radio — exactly one choice. Matches the Figma `Radio` set. Selected is a
 * station: a TTC-black ring with the line's light tint in the centre.
 * `<ttc-radio><input type="radio" ttcRadio name="sort" /> Newest first</ttc-radio>`.
 * Radios with the same `name` form a group; wrap them in a `<fieldset>`.
 */
@Component({
  selector: 'ttc-radio',
  template: `
    <label class="ttc-choice__row">
      <ng-content select="input" />
      <span class="ttc-choice__control" aria-hidden="true"></span>
      <span class="ttc-choice__label"><ng-content /></span>
    </label>
  `,
  styleUrl: './choice.scss',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'ttc-choice ttc-choice--radio' },
})
export class Radio {}

/** Marks the native checkbox inside a `<ttc-checkbox>`. */
@Directive({
  selector: 'input[type=checkbox][ttcCheckbox]',
  host: { class: 'ttc-choice__input' },
})
export class CheckboxInput {}

/** Marks the native radio inside a `<ttc-radio>`. */
@Directive({
  selector: 'input[type=radio][ttcRadio]',
  host: { class: 'ttc-choice__input' },
})
export class RadioInput {}
