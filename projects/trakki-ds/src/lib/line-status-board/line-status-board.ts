import { Component, input, numberAttribute } from '@angular/core';

/**
 * Line Status Board — "is my line OK?" at a glance: a header (heading +
 * when it was last updated) over one `<trakki-line-status>` row per line or
 * station. Matches the Figma `Line status board` component.
 *
 * ```html
 * <trakki-line-status-board heading="Subway status" updated="Updated 2:14 pm">
 *   <trakki-line-status line="1" name="Yonge-University" />
 *   <trakki-line-status line="2" name="Bloor-Danforth" status="delays">Signal problem at Kipling</trakki-line-status>
 * </trakki-line-status-board>
 * ```
 *
 * The heading is a real heading (level 2 by default — set `headingLevel` to
 * fit the page outline) and the rows are a list. `updated` is plain text,
 * formatted by the page.
 *
 * @contains LineStatus
 */
@Component({
  selector: 'trakki-line-status-board',
  templateUrl: './line-status-board.html',
  styleUrl: './line-status-board.scss',
  host: { class: 'trakki-line-status-board' },
})
export class LineStatusBoard {
  /** Board heading, e.g. "Subway status" or "Line 1 stations". */
  readonly heading = input.required<string>();

  /** Freshness, e.g. "Updated 2:14 pm". Hidden when empty. */
  readonly updated = input<string>();

  readonly headingLevel = input(2, { transform: numberAttribute });
}
