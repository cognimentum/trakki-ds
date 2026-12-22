import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { Icon } from '../icon/icon';
import { LineBadge } from '../line-badge/line-badge';
import { CountBadge } from './count-badge';

const meta: Meta<CountBadge> = {
  title: 'Components/Count Badge',
  component: CountBadge,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [Icon, LineBadge] })],
  parameters: {
    docs: {
      description: {
        component:
          'A number in a lozenge, right after the thing it counts (Figma: **Count Badge** page). Always wider than tall — a circle with a number ' +
          'means a line. Announced with its noun (“2 alerts”); 99+ above 99. The count must match what’s shown below it.',
      },
    },
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'default'] },
    tone: { control: 'inline-radio', options: ['neutral', 'strong'] },
  },
  args: { count: 2, label: 'alerts', size: 'default', tone: 'neutral' },
};
export default meta;
type Story = StoryObj<CountBadge>;

export const Playground: Story = {};

const HEADING = 'display: flex; align-items: center; gap: 8px; margin: 0; font: var(--trakki-font-weight-bold) var(--trakki-font-size-20) / var(--trakki-line-height-28) var(--trakki-font-family-heading), system-ui, sans-serif;';

/** Group headings in All alerts, and the Step-free count. */
export const InContext: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div style="display: grid; gap: 16px;">
        <h3 style="${HEADING}">Delays <trakki-count-badge count="2" label="alerts" /></h3>
        <h3 style="${HEADING}">Elevators <trakki-count-badge count="2" label="elevators out of service" /></h3>
        <h3 style="${HEADING}">Closures <trakki-count-badge count="1" label="closure" /></h3>
        <p style="display: flex; align-items: center; gap: 8px; margin: 0; font-family: var(--trakki-font-family-body); font-weight: var(--trakki-font-weight-semibold);">
          <trakki-icon name="elevator" weight="bold" /> Step-free <trakki-count-badge count="2" label="elevators out of service" tone="strong" />
        </p>
      </div>`,
  }),
};

/** Next to a line badge: circle = line, lozenge = count. */
export const NextToALine: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <h3 style="${HEADING}"><trakki-line-badge line="2" decorative /> Bloor-Danforth <trakki-count-badge count="2" label="alerts" /></h3>`,
  }),
};
