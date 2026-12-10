import { Component, input } from '@angular/core';
import { Hero, Message, TrackSection } from 'ttc-ds';

/** A calm placeholder, now used for addresses with no page. */
@Component({
  selector: 'app-coming-soon-page',
  imports: [Hero, Message, TrackSection],
  template: `
    <ttc-hero line="base" [heading]="heading()" headingLevel="1" />
    <ttc-track-section>
      <ttc-message [heading]="message()">{{ body() }}</ttc-message>
    </ttc-track-section>
  `,
  host: { 'data-line': 'base' },
})
export class ComingSoonPage {
  // Bound from the route's data (withComponentInputBinding)
  readonly heading = input.required<string>();
  readonly message = input.required<string>();
  readonly body = input.required<string>();
}
