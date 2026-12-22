import { Combobox as AriaCombobox, ComboboxInput, ComboboxPopupContainer } from '@angular/aria/combobox';
import { Listbox, Option } from '@angular/aria/listbox';
import { Component, computed, effect, input, model, untracked } from '@angular/core';

import { Icon, IconName } from '../icon/icon';
import { LineBadge, LineNumber } from '../line-badge/line-badge';
import { TextField, TextFieldInput } from '../text-field/text-field';

export interface ComboboxOption {
  id: string;
  /** What the field shows once picked, and what typing matches. */
  label: string;
  lines: LineNumber[];
  /** Under the label: "Elevator out until 6 pm". Words, never colour alone. */
  note: string;
  icon?: IconName;
}

export interface ComboboxNoun {
  one: string;
  other: string;
}

/**
 * Combobox — a Text Field with suggestions (Figma: **Combobox** page).
 * Keyboard, focus and ARIA come from Angular Aria; the look is ours.
 */
@Component({
  selector: 'trakki-combobox',
  imports: [AriaCombobox, ComboboxInput, ComboboxPopupContainer, Listbox, Option, Icon, LineBadge, TextField, TextFieldInput],
  templateUrl: './combobox.html',
  styleUrl: './combobox.scss',
  host: { class: 'trakki-combobox' },
})
export class Combobox {
  readonly label = input.required<string>();
  readonly options = input.required<ComboboxOption[]>();
  readonly placeholder = input('');
  readonly error = input<string>();
  /** For the announced count: "3 stations". */
  readonly noun = input<ComboboxNoun>({ one: 'result', other: 'results' });

  /** The picked option's id. */
  readonly value = model<string | null>(null);
  /** What's in the field, so a form can say "No station called 'Unoin'". */
  readonly text = model('');

  private readonly picked = computed(() => this.options().find((o) => o.id === this.value()));

  protected readonly matches = computed(() => {
    const query = this.text().trim().toLowerCase();
    if (!query) return [];
    return this.options().filter((o) => {
      const label = ` ${o.label.toLowerCase().replaceAll('-', ' ')}`;
      return label.includes(` ${query.replaceAll('-', ' ')}`);
    });
  });

  protected readonly count = computed(() => {
    const n = this.matches().length;
    if (!n) return `No ${this.noun().other}`;
    return `${n} ${n === 1 ? this.noun().one : this.noun().other}`;
  });

  constructor() {
    effect(() => {
      const option = this.picked();
      if (option) untracked(() => this.text.set(option.label));
    });
  }

  protected type(text: string): void {
    this.text.set(text);
    if (this.picked() && this.picked()!.label !== text) this.value.set(null);
  }

  protected pick(ids: string[]): void {
    this.value.set(ids[0] ?? null);
  }
}
