import { Component, input } from '@angular/core';
import { Hero, Message, TrackSection } from 'trakki-ds';

/** A calm placeholder, now used for addresses with no page. */
@Component({
  selector: 'app-coming-soon-page',
  imports: [Hero, Message, TrackSection],
  template: `
    <trakki-hero line="base" [heading]="heading()" headingLevel="1" />
    <trakki-track-section>
      <trakki-message [heading]="message()">{{ body() }}</trakki-message>
    </trakki-track-section>
  `,
  host: { 'data-line': 'base' },
})
export class ComingSoonPage {
  // Bound from the route's data (withComponentInputBinding)
  readonly heading = input.required<string>();
  readonly message = input.required<string>();
  readonly body = input.required<string>();
}
