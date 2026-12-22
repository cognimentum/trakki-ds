import type { Meta, StoryObj } from '@storybook/angular-vite';
import { StatusSummary } from './status-summary';

const meta: Meta<StatusSummary> = {
  title: 'Components/Status Summary',
  component: StatusSummary,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A line’s status in one row, right under the Hero (Figma: **Status Summary** page): Status pill, the affected stretch and when ' +
          'it was updated, in the line’s tint with the route track passing through. With several active alerts, roll them up — the ' +
          'worst status and the stretches.',
      },
    },
  },
  argTypes: {
    line: { control: 'inline-radio', options: ['base', '1', '2', '3', '4', '5'] },
    status: { control: 'inline-radio', options: ['normal', 'delays', 'major-delays', 'no-service', 'planned'] },
  },
  args: { line: '2', status: 'delays', stretch: 'Kipling → Jane', updated: 'Updated 7:48 am', track: true },
};
export default meta;
type Story = StoryObj<StatusSummary>;

export const Playground: Story = {};

/** Two active alerts, rolled up: the worst status and both stretches. */
export const RolledUp: Story = {
  args: { status: 'major-delays', stretch: '2 alerts · Kipling → Jane · Main Street' },
};

/** All good: one calm row. */
export const AllGood: Story = {
  args: { status: 'normal', stretch: 'All 31 stations' },
};
