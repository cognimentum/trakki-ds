import { Component, Directive, input, ViewEncapsulation } from '@angular/core';

let nextId = 0;

/**
 * Segmented Control — two to four options side by side, exactly one
 * chosen. Changes how the content below is shown (grouping, sorting), never
 * what it is — filters are Line chips. Matches the Figma `Segmented control`
 * and `Segment` set.
 *
 * A radio group: the label names it, and each `<ttc-segment>` projects a
 * native radio marked `ttcSegment`, so Tab and the arrow keys work as they
 * do for any radios:
 * `<ttc-segmented-control label="Group by"><ttc-segment><input type="radio"
 * ttcSegment name="group" value="type" checked /> By type</ttc-segment> …
 * </ttc-segmented-control>`.
 *
 * @contains Segment
 */
@Component({
  selector: 'ttc-segmented-control',
  template: `
    <span class="ttc-segmented-control__label" [id]="labelId">{{ label() }}</span>
    <span class="ttc-segmented-control__track"><ng-content /></span>
  `,
  styleUrl: './segmented-control.scss',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'ttc-segmented-control',
    role: 'radiogroup',
    '[attr.aria-labelledby]': 'labelId',
  },
})
export class SegmentedControl {
  /** Names the group, e.g. "Group by". */
  readonly label = input.required<string>();

  protected readonly labelId = `ttc-segmented-control-${nextId++}`;
}

/** One option in a `<ttc-segmented-control>`. Project a radio and its label. */
@Component({
  selector: 'ttc-segment',
  template: `
    <label class="ttc-segment__row">
      <ng-content select="input" />
      <span class="ttc-segment__pill"><ng-content /></span>
    </label>
  `,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'ttc-segment' },
})
export class Segment {}

/** Marks the native radio inside a `<ttc-segment>`. */
@Directive({
  selector: 'input[type=radio][ttcSegment]',
  host: { class: 'ttc-segment__input' },
})
export class SegmentInput {}
