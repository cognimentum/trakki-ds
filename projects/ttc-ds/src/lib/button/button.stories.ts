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
          'Danger. Use one Primary per view; put Danger behind a confirmation step.',
      },
    },
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'danger'] },
    size: { control: 'inline-radio', options: ['large', 'default', 'small'] },
    disabled: { control: 'boolean' },
    type: { control: 'inline-radio', options: ['button', 'submit', 'reset'] },
    label: { control: 'text', description: 'Projected label content.' },
  },
  args: { variant: 'primary', size: 'default', disabled: false, type: 'button', label: 'Plan trip' },
  render: (args) => ({
    props: args,
    template: `<ttc-button [variant]="variant" [size]="size" [disabled]="disabled" [type]="type">{{ label }}</ttc-button>`,
  }),
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};

const variants: ButtonVariant[] = ['primary', 'secondary', 'danger'];
const sizes: ButtonSize[] = ['large', 'default', 'small'];
const states = ['default', 'hover', 'active', 'focus', 'disabled'] as const;

const cell = (variant: ButtonVariant, size: ButtonSize, state: (typeof states)[number]) =>
  `<td class="state-${state}"><ttc-button variant="${variant}" size="${size}" [disabled]="${state === 'disabled'}">Button</ttc-button></td>`;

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
      <table style="border-spacing: 32px 16px; font: 14px/20px var(--ttc-font-family-body), sans-serif; color: var(--ttc-color-text-secondary);">
        <tr><th></th>${states.map((s) => `<th style="font-weight: 400; text-align: left;">State=${s[0].toUpperCase() + s.slice(1)}</th>`).join('')}</tr>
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
  <div style="display: flex; flex-direction: column; gap: var(--ttc-space-gap-m); padding: var(--ttc-space-inset-l);
              background: var(--ttc-color-surface-subtle); border-radius: var(--ttc-radius-container); min-width: 280px;">
    <span style="font: 600 16px/24px var(--ttc-font-family-body), sans-serif; color: var(--ttc-color-text-secondary);">${title}</span>
    ${body}
  </div>`;

/** The Figma "Ready-made examples", built from the real component. */
export const Examples: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div style="display: flex; gap: 24px; flex-wrap: wrap; align-items: stretch;">
        ${card('Trip actions', `<div style="display: flex; gap: var(--ttc-space-gap-s);"><ttc-button>Plan trip</ttc-button><ttc-button variant="secondary">Save route</ttc-button></div>`)}
        ${card(
          'Search row',
          `<form style="display: flex; gap: var(--ttc-space-gap-s);" (submit)="$event.preventDefault()">
             <input placeholder="Station or address" aria-label="Station or address"
                    style="flex: 1; font: 16px/24px var(--ttc-font-family-body), sans-serif; padding: 7px 15px;
                           border: 1px solid var(--ttc-color-border-strong); border-radius: var(--ttc-radius-control);" />
             <ttc-button type="submit">Search</ttc-button>
           </form>`,
        )}
        ${card(
          'Destructive, with confirmation',
          `<strong style="font: 700 20px/28px var(--ttc-font-family-heading), sans-serif; color: var(--ttc-color-text-primary);">Remove “Commute home”?</strong>
           <div style="display: flex; gap: var(--ttc-space-gap-s);"><ttc-button variant="secondary">Cancel</ttc-button><ttc-button variant="danger">Remove trip</ttc-button></div>`,
        )}
      </div>`,
  }),
};
