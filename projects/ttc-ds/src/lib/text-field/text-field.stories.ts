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
          '`<input ttcInput>` so forms work as usual; the field wires the label, hint and error for screen readers. Focus shows the ' +
          'two-layer ring plus a border in the line’s colour (`theme/focus-accent`) — try the Theme toolbar and Tab into the field.',
      },
    },
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'default', 'large'] },
    icon: { control: 'inline-radio', options: [undefined, 'magnifying-glass', 'map-pin'] },
  },
  args: { label: 'Station', hint: 'Station name or stop number', error: '', size: 'default', placeholder: 'Search stations', disabled: false },
  render: (args) => ({
    props: args,
    template: `
      <ttc-text-field [label]="label" [hint]="hint" [error]="error" [size]="size" [icon]="icon" style="max-width: 360px;">
        <input ttcInput [placeholder]="placeholder" [disabled]="disabled" />
      </ttc-text-field>`,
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
        <ttc-text-field label="Small" size="small"><input ttcInput placeholder="Search stations" /></ttc-text-field>
        <ttc-text-field label="Default"><input ttcInput placeholder="Search stations" /></ttc-text-field>
        <ttc-text-field label="Large" size="large"><input ttcInput placeholder="Search stations" /></ttc-text-field>
      </div>`,
  }),
};

/** A trip planner card: large fields and a large button. */
export const TripPlanner: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <form data-line="1" style="display: grid; gap: 16px; max-width: 420px; padding: 24px; border: 1px solid var(--ttc-color-border-default); border-radius: var(--ttc-radius-container);">
        <ttc-text-field label="From" size="large"><input ttcInput value="Union" /></ttc-text-field>
        <ttc-text-field label="To" size="large"><input ttcInput placeholder="Station, stop or address" /></ttc-text-field>
        <div><ttc-button size="large" type="submit">Plan trip</ttc-button></div>
      </form>`,
  }),
};
