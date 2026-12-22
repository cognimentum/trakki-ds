import type { Meta, StoryObj } from '@storybook/angular-vite';

import { Combobox, ComboboxOption } from './combobox';

const OPTIONS: ComboboxOption[] = [
  { id: 'dufferin', label: 'Dufferin', lines: ['2'], note: 'Elevator out until 6 pm', icon: 'elevator' },
  { id: 'dundas-west', label: 'Dundas West', lines: ['2'], note: 'Step-free', icon: 'elevator' },
  { id: 'dupont', label: 'Dupont', lines: ['1'], note: 'Step-free', icon: 'elevator' },
  { id: 'christie', label: 'Christie', lines: ['2'], note: 'No elevator', icon: 'stairs' },
  { id: 'spadina', label: 'Spadina', lines: ['1', '2'], note: 'Step-free', icon: 'elevator' },
];

const meta: Meta<Combobox> = {
  title: 'Components/Combobox',
  component: Combobox,
  tags: ['autodocs'],
  args: { label: 'From', placeholder: 'Search stations', options: OPTIONS, noun: { one: 'station', other: 'stations' } },
};
export default meta;
type Story = StoryObj<Combobox>;

/** Type "du" to see line and elevator state before picking. */
export const Playground: Story = {};

export const Picked: Story = { args: { value: 'dufferin' } };

export const WithError: Story = { args: { text: 'Unoin', error: 'No station called “Unoin”. Check the spelling.' } };
