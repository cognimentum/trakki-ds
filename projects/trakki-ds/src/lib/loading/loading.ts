import { Component, input } from '@angular/core';

/**
 * Loading — a station travelling along a short stretch of track, with the
 * words beside it. Matches the Figma `Loading` component.
 *
 * Announced politely (role="status"), so a screen reader says "Loading
 * live times" once. Under reduced motion the station stands still; the
 * words carry it. Show it only while something is actually loading.
 */
@Component({
  selector: 'trakki-loading',
  template: `
    <span class="trakki-loading__track" aria-hidden="true"><span class="trakki-loading__station"></span></span>
    <span class="trakki-loading__label">{{ label() }}</span>
  `,
  styleUrl: './loading.scss',
  host: { class: 'trakki-loading', role: 'status' },
})
export class Loading {
  /** What's loading, in the rider voice: "Loading live times". */
  readonly label = input('Loading');
}
