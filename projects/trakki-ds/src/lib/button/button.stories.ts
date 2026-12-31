import type { Meta, StoryObj } from '@storybook/angular-vite';
import { Button, ButtonSize, ButtonVariant } from './button';

type Args = Button & { label: string };

const meta: Meta<Args> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Mirrors the Figma **Button** component set (Components ▸ Button page): `variant` × `size`, with hover, ' +
          'active, focus and disabled states driven by CSS and design tokens. Primary is black — red is reserved for ' +
          'Danger. Use one Primary per view; put Danger behind a confirmation step. Tertiary is a quiet action: an ' +
          'underlined label, no fill — a button, so use a Link when it goes somewhere.',
      },
    },
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'tertiary', 'danger'] },
    size: { control: 'inline-radio', options: ['large', 'default', 'small'] },
    tone: { control: 'inline-radio', options: ['default', 'on-colour'] },
    disabled: { control: 'boolean' },
    type: { control: 'inline-radio', options: ['button', 'submit', 'reset'] },
    label: { control: 'text', description: 'Projected label content.' },
  },
  args: { variant: 'primary', size: 'default', tone: 'default', disabled: false, type: 'button', label: 'Plan trip' },
  render: (args) => ({
    props: args,
    template: `<trakki-button [variant]="variant" [size]="size" [tone]="tone" [disabled]="disabled" [type]="type">{{ label }}</trakki-button>`,
  }),
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};

const variants: ButtonVariant[] = ['primary', 'secondary', 'tertiary', 'danger'];
const sizes: ButtonSize[] = ['large', 'default', 'small'];
const states = ['default', 'hover', 'active', 'focus', 'disabled'] as const;

const cell = (variant: ButtonVariant, size: ButtonSize, state: (typeof states)[number]) =>
  `<td class="state-${state}"><trakki-button variant="${variant}" size="${size}" [disabled]="${state === 'disabled'}">Button</trakki-button></td>`;

/**
 * Every variant × size × state, laid out like the Figma "Variants & states" grid. Hover, active and focus
 * are forced with the pseudo-states addon so they can be compared side by side.
 */
export const VariantsAndStates: Story = {
  parameters: {
    pseudo: { hover: ['.state-hover button'], active: ['.state-active button'], focusVisible: ['.state-focus button'] },
    controls: { disable: true },
  },
  render: () => ({
    template: `
      <table style="border-spacing: 32px 16px; font: 14px/20px var(--trakki-font-family-body), sans-serif; color: var(--trakki-color-text-secondary);">
        <tr><td></td>${states.map((s) => `<th style="font-weight: 400; text-align: left;">State=${s[0].toUpperCase() + s.slice(1)}</th>`).join('')}</tr>
        ${variants
          .flatMap((v) =>
            sizes.map(
              (s) =>
                `<tr><th style="font-weight: 400; text-align: left;">variant="${v}" size="${s}"</th>${states.map((st) => cell(v, s, st)).join('')}</tr>`,
            ),
          )
          .join('')}
      </table>`,
  }),
};

const card = (title: string, body: string) => `
  <div style="display: flex; flex-direction: column; gap: var(--trakki-space-gap-m); padding: var(--trakki-space-inset-l);
              background: var(--trakki-color-surface-subtle); border-radius: var(--trakki-radius-container); min-width: 280px;">
    <span style="font: 600 16px/24px var(--trakki-font-family-body), sans-serif; color: var(--trakki-color-text-secondary);">${title}</span>
    ${body}
  </div>`;

/** The Figma "Ready-made examples", built from the real component. */
export const Examples: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div style="display: flex; gap: 24px; flex-wrap: wrap; align-items: stretch;">
        ${card(
          'Quiet action beside content',
          `<div style="display: flex; align-items: center; justify-content: space-between; gap: var(--trakki-space-gap-s);">
             <span style="font: 16px/24px var(--trakki-font-family-body), sans-serif; color: var(--trakki-color-text-primary);">Line 2 Bloor-Danforth</span>
             <trakki-button variant="tertiary">Edit my lines</trakki-button>
           </div>`,
        )}
        ${card('Trip actions', `<div style="display: flex; gap: var(--trakki-space-gap-s);"><trakki-button>Plan trip</trakki-button><trakki-button variant="secondary">Save route</trakki-button></div>`)}
        ${card(
          'Search row',
          `<form style="display: flex; gap: var(--trakki-space-gap-s);" (submit)="$event.preventDefault()">
             <input placeholder="Station or address" aria-label="Station or address"
                    style="flex: 1; font: 16px/24px var(--trakki-font-family-body), sans-serif; padding: 7px 15px;
                           border: 1px solid var(--trakki-color-border-strong); border-radius: var(--trakki-radius-control);" />
             <trakki-button type="submit">Search</trakki-button>
           </form>`,
        )}
        ${card(
          'Destructive, with confirmation',
          `<strong style="font: 700 20px/28px var(--trakki-font-family-heading), sans-serif; color: var(--trakki-color-text-primary);">Remove “Commute home”?</strong>
           <div style="display: flex; gap: var(--trakki-space-gap-s);"><trakki-button variant="secondary">Cancel</trakki-button><trakki-button variant="danger">Remove trip</trakki-button></div>`,
        )}
      </div>`,
  }),
};

/**
 * On colour — inside a hero (line block). Colours come from the Theme tokens, so use the **Theme** toolbar to see the
 * same buttons on every line colour (hover, active and focus are forced here for comparison).
 */
export const OnColour: Story = {
  parameters: {
    controls: { disable: true },
    pseudo: { hover: ['.state-hover button'], active: ['.state-active button'], focusVisible: ['.state-focus button'] },
  },
  render: () => ({
    template: `
      <div style="display: inline-grid; grid-template-columns: repeat(5, auto); gap: 24px; padding: 32px; background: var(--trakki-theme-block);">
        ${['primary', 'secondary', 'tertiary']
          .map((v) =>
            ['default', 'hover', 'active', 'focus', 'disabled']
              .map(
                (st) =>
                  `<div class="state-${st}"><trakki-button tone="on-colour" size="large" variant="${v}" [disabled]="${st === 'disabled'}">${st}</trakki-button></div>`,
              )
              .join(''),
          )
          .join('')}
      </div>`,
  }),
};
