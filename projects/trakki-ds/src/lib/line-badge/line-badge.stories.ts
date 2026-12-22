import type { Meta, StoryObj } from '@storybook/angular-vite';
import { LineBadge } from './line-badge';

const meta: Meta<LineBadge> = {
  title: 'Components/Line Badge',
  component: LineBadge,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'The round line bullet and the rectangular route number (Figma: **Line Badge** page). ' +
          'A line badge sets its own `data-line`, so it keeps its line colour inside any themed section — wayfinding, not theming. ' +
          'Turn on `ring` on a block of its own colour. Announced as "Line 1" / "Route 52"; set `decorative` when the name is written next to it.',
      },
    },
  },
  argTypes: {
    line: { control: 'inline-radio', options: ['1', '2', '3', '4', '5'] },
    routeType: { control: 'inline-radio', options: ['regular', 'express'] },
    size: { control: 'inline-radio', options: ['small', 'default', 'large'] },
  },
  args: { line: '1', size: 'large', ring: false, decorative: false, routeType: 'regular' },
};
export default meta;
type Story = StoryObj<LineBadge>;

export const Playground: Story = {};

const row = 'display: flex; align-items: center; gap: 16px;';

/** Line × Size — the same grid as the Figma component set. */
export const Lines: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 16px;">
        ${['small', 'default', 'large']
          .map((size) => `<div style="${row}">${['1', '2', '3', '4', '5'].map((l) => `<trakki-line-badge line="${l}" size="${size}" />`).join('')}</div>`)
          .join('')}
      </div>`,
  }),
};

/** Route badges grow with the number and are never narrower than they are tall. */
export const Routes: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 16px;">
        ${['small', 'default', 'large']
          .map(
            (size) => `<div style="${row}">
              ${['7', '52', '103', '504'].map((r) => `<trakki-line-badge route="${r}" size="${size}" />`).join('')}
              ${['900', '927'].map((r) => `<trakki-line-badge route="${r}" routeType="express" size="${size}" />`).join('')}
            </div>`,
          )
          .join('')}
      </div>`,
  }),
};

/** A Line 2 transfer keeps its colour on a Line 1 block; the Line 1 badge needs `ring` to stay visible. */
export const InContext: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 24px; font-family: var(--trakki-font-family-heading); font-weight: var(--trakki-font-weight-bold);">
        <div data-line="1" style="${row} padding: 32px; border-radius: var(--trakki-radius-container); background: var(--trakki-theme-block); color: var(--trakki-theme-on-block); font-size: var(--trakki-font-size-24);">
          <trakki-line-badge line="1" size="large" ring decorative /> Bloor-Yonge
          <span style="margin-left: 24px;">Transfer to</span> <trakki-line-badge line="2" size="large" />
        </div>
        <div style="${row} gap: 48px; color: var(--trakki-color-text-primary);">
          <span style="${row} gap: 8px;"><trakki-line-badge line="1" decorative /> Line 1 Yonge-University</span>
          <span style="${row} gap: 8px;"><trakki-line-badge line="2" decorative /> Line 2 Bloor-Danforth</span>
          <span style="${row} gap: 8px;"><trakki-line-badge line="4" decorative /> Line 4 Sheppard</span>
          <span style="${row} gap: 8px;"><trakki-line-badge line="5" decorative /> Line 5 Eglinton</span>
        </div>
      </div>`,
  }),
};
