import { Component, Directive, ViewEncapsulation } from '@angular/core';

import { Icon } from '../icon/icon';

/**
 * Checkbox — any number of choices. Matches the Figma `Checkbox` set.
 * Project a native checkbox marked `trakkiCheckbox` and the label as content,
 * so forms work as usual:
 * `<trakki-checkbox><input type="checkbox" trakkiCheckbox /> Line 2 Bloor-Danforth</trakki-checkbox>`.
 * The whole row is the label, so it's all clickable. Group checkboxes in a
 * `<fieldset>` with a `<legend>`.
 */
@Component({
  selector: 'trakki-checkbox',
  imports: [Icon],
  template: `
    <label class="trakki-choice__row">
      <ng-content select="input" />
      <span class="trakki-choice__control" aria-hidden="true">
        <trakki-icon class="trakki-choice__check" name="check" weight="bold" size="small" />
      </span>
      <span class="trakki-choice__label"><ng-content /></span>
    </label>
  `,
  styleUrl: './choice.scss',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'trakki-choice trakki-choice--checkbox' },
})
export class Checkbox {}

/**
 * Radio — exactly one choice. Matches the Figma `Radio` set. Selected is a
 * station: a TTC-black ring with the line's light tint in the centre.
 * `<trakki-radio><input type="radio" trakkiRadio name="sort" /> Newest first</trakki-radio>`.
 * Radios with the same `name` form a group; wrap them in a `<fieldset>`.
 */
@Component({
  selector: 'trakki-radio',
  template: `
    <label class="trakki-choice__row">
      <ng-content select="input" />
      <span class="trakki-choice__control" aria-hidden="true"></span>
      <span class="trakki-choice__label"><ng-content /></span>
    </label>
  `,
  styleUrl: './choice.scss',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'trakki-choice trakki-choice--radio' },
})
export class Radio {}

/** Marks the native checkbox inside a `<trakki-checkbox>`. */
@Directive({
  selector: 'input[type=checkbox][trakkiCheckbox]',
  host: { class: 'trakki-choice__input' },
})
export class CheckboxInput {}

/** Marks the native radio inside a `<trakki-radio>`. */
@Directive({
  selector: 'input[type=radio][trakkiRadio]',
  host: { class: 'trakki-choice__input' },
})
export class RadioInput {}
