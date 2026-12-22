import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { Button } from '../button/button';
import { Icon } from './icon';
import { ICONS } from './icons.generated';

const names = Object.keys(ICONS);

const meta: Meta<Icon> = {
  title: 'Foundations/Icons',
  component: Icon,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [Button] })],
  parameters: {
    docs: {
      description: {
        component:
          'The curated [Phosphor](https://phosphoricons.com) set (MIT). Only icons listed in `icons/icons.json` ship — add a name there and run ' +
          '`npm run icons:build`. Icons take the text colour and are decorative unless given a `label`. Figma: **Icons** page.',
      },
    },
  },
  argTypes: {
    name: { control: 'select', options: names },
    weight: { control: 'inline-radio', options: ['regular', 'bold'] },
    size: { control: 'inline-radio', options: ['small', 'default', 'large'] },
  },
  args: { name: 'elevator', weight: 'regular', size: 'large' },
};
export default meta;
type Story = StoryObj<Icon>;

export const Playground: Story = {};

/** Every icon in the set, in both weights. */
export const Gallery: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 16px; font-family: var(--trakki-font-family-body); font-size: var(--trakki-font-size-12); color: var(--trakki-color-text-primary);">
        ${names
          .map(
            (n) => `<div style="display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px;">
              <span style="display: flex; gap: 12px;"><trakki-icon name="${n}" size="large" /><trakki-icon name="${n}" weight="bold" size="large" /></span>${n}</div>`,
          )
          .join('')}
      </div>`,
  }),
};

/** Icons inside buttons: before or after the label. The button sets the icon size (16 / 20 / 24); use Bold next to the SemiBold label, as in Figma. */
export const InButtons: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div style="display: flex; gap: 16px; align-items: center;">
        <trakki-button size="large"><trakki-icon name="magnifying-glass" weight="bold" />Plan trip</trakki-button>
        <trakki-button variant="secondary">Service alerts<trakki-icon name="arrow-right" weight="bold" /></trakki-button>
        <trakki-button size="small" variant="secondary"><trakki-icon name="elevator" weight="bold" />Elevators</trakki-button>
      </div>`,
  }),
};
