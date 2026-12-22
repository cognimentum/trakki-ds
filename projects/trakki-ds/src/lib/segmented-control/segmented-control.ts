import { Component, Directive, input, ViewEncapsulation } from '@angular/core';

let nextId = 0;

/**
 * Segmented Control — two to four options side by side, exactly one
 * chosen. Changes how the content below is shown (grouping, sorting), never
 * what it is — filters are Line chips. Matches the Figma `Segmented control`
 * and `Segment` set.
 *
 * A radio group: the label names it, and each `<trakki-segment>` projects a
 * native radio marked `trakkiSegment`, so Tab and the arrow keys work as they
 * do for any radios:
 * `<trakki-segmented-control label="Group by"><trakki-segment><input type="radio"
 * trakkiSegment name="group" value="type" checked /> By type</trakki-segment> …
 * </trakki-segmented-control>`.
 *
 * @contains Segment
 */
@Component({
  selector: 'trakki-segmented-control',
  template: `
    <span class="trakki-segmented-control__label" [id]="labelId">{{ label() }}</span>
    <span class="trakki-segmented-control__track"><ng-content /></span>
  `,
  styleUrl: './segmented-control.scss',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'trakki-segmented-control',
    role: 'radiogroup',
    '[attr.aria-labelledby]': 'labelId',
  },
})
export class SegmentedControl {
  /** Names the group, e.g. "Group by". */
  readonly label = input.required<string>();

  protected readonly labelId = `trakki-segmented-control-${nextId++}`;
}

/** One option in a `<trakki-segmented-control>`. Project a radio and its label. */
@Component({
  selector: 'trakki-segment',
  template: `
    <label class="trakki-segment__row">
      <ng-content select="input" />
      <span class="trakki-segment__pill"><ng-content /></span>
    </label>
  `,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'trakki-segment' },
})
export class Segment {}

/** Marks the native radio inside a `<trakki-segment>`. */
@Directive({
  selector: 'input[type=radio][trakkiSegment]',
  host: { class: 'trakki-segment__input' },
})
export class SegmentInput {}
