import { Component, input } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'danger';
export type ButtonSize = 'large' | 'default' | 'small';
export type ButtonTone = 'default' | 'on-colour';

/**
 * Triggers an action. Matches the Figma `Button` component set 1:1:
 * `variant` × `size`, with hover / active / focus / disabled states
 * driven by CSS (and design tokens) rather than inputs.
 *
 * - **primary** — the main action on a view (one per view). Black: red is
 *   reserved for danger.
 * - **secondary** — supporting actions; outlined.
 * - **tertiary** — quiet actions next to content ("Edit my lines"): an
 *   underlined label, no fill or border. Still a button: use a Link when it
 *   goes somewhere.
 * - **danger** — destructive actions (Delete, Remove). Pair with a
 *   confirmation step; colour alone is a weak signal.
 */
@Component({
  selector: 'trakki-button',
  templateUrl: './button.html',
  styleUrl: './button.scss',
  host: { class: 'trakki-button-host' },
})
export class Button {
  /** Visual variant. */
  readonly variant = input<ButtonVariant>('primary');

  /**
   * Large is 56px (Label/L) — for heroes and line blocks, one per view.
   * Default is 40px (Body M), small is 28px (Body S).
   */
  readonly size = input<ButtonSize>('default');

  /**
   * `on-colour` is for buttons inside a hero (line block): borderless solid fills
   * from the Theme tokens (Figma: "Button / On colour"). Applies to the
   * primary and secondary variants.
   */
  readonly tone = input<ButtonTone>('default');

  /** Disables the native `<button>` and applies the disabled style. */
  readonly disabled = input(false);

  /**
   * Makes it a toggle button (`aria-pressed`): set true or false for an on/off
   * action like "Add to My lines". Leave unset for an ordinary button. Change
   * the label with it ("In My lines") so the state isn't only announced.
   */
  readonly pressed = input<boolean>();

  /** Native button type. Defaults to `button` so it never submits a form by accident. */
  readonly type = input<'button' | 'submit' | 'reset'>('button');
}
