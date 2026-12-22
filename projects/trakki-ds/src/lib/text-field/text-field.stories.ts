import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { Button } from '../button/button';
import { TextField, TextFieldInput } from './text-field';

type Args = TextField & { placeholder: string; disabled: boolean };

const meta: Meta<Args> = {
  title: 'Components/Text Field',
  component: TextField,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [TextFieldInput, Button] })],
  parameters: {
    docs: {
      description: {
        component:
          'A label, an input, and a hint or an error (Figma: **Text Field** page). Sizes line up with the Button (28 / 40 / 56). Project a native ' +
          '`<input trakkiInput>` so forms work as usual; the field wires the label, hint and error for screen readers. Focus shows the ' +
          'two-layer ring plus a border in the line’s colour (`theme/focus-accent`) — try the Theme toolbar and Tab into the field.',
      },
    },
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'default', 'large'] },
    icon: { control: 'inline-radio', options: [undefined, 'magnifying-glass', 'map-pin'] },
  },
  args: { label: 'Station', hint: 'Station name or stop number', error: '', size: 'default', icon: undefined, placeholder: 'Search stations', disabled: false },
  render: (args) => ({
    props: args,
    template: `
      <trakki-text-field [label]="label" [hint]="hint" [error]="error" [size]="size" [icon]="icon" style="max-width: 360px;">
        <input trakkiInput [placeholder]="placeholder" [disabled]="disabled" />
      </trakki-text-field>`,
  }),
};
export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};

/** Search: the leading icon. */
export const Search: Story = { args: { label: 'Find a station', icon: 'magnifying-glass' } };

/** An error replaces the hint, with an icon — never colour alone. */
export const WithError: Story = { args: { error: 'No station called “Unoin”. Check the spelling.' } };

export const Disabled: Story = { args: { disabled: true } };

/** Small, default and large line up with the Button sizes. */
export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div style="display: grid; gap: 24px; max-width: 360px;">
        <trakki-text-field label="Small" size="small"><input trakkiInput placeholder="Search stations" /></trakki-text-field>
        <trakki-text-field label="Default"><input trakkiInput placeholder="Search stations" /></trakki-text-field>
        <trakki-text-field label="Large" size="large"><input trakkiInput placeholder="Search stations" /></trakki-text-field>
      </div>`,
  }),
};

/** A trip planner card: large fields and a large button. */
export const TripPlanner: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <form data-line="1" style="display: grid; gap: 16px; max-width: 420px; padding: 24px; border: 1px solid var(--trakki-color-border-default); border-radius: var(--trakki-radius-container);">
        <trakki-text-field label="From" size="large"><input trakkiInput value="Union" /></trakki-text-field>
        <trakki-text-field label="To" size="large"><input trakkiInput placeholder="Station, stop or address" /></trakki-text-field>
        <div><trakki-button size="large" type="submit">Plan trip</trakki-button></div>
      </form>`,
  }),
};
