import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { LineStatus } from '../line-status-board/line-status';
import { LineStatusBoard } from '../line-status-board/line-status-board';
import { StatusPill } from './status-pill';

const meta: Meta<StatusPill> = {
  title: 'Components/Status Pill',
  component: StatusPill,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [LineStatusBoard, LineStatus] })],
  parameters: {
    docs: {
      description: {
        component:
          'Service status at a glance (Figma: **Status Pill** page). Each status has a tint, a label and its own icon — ' +
          'check-circle normal, clock delays, warning major delays, x-circle no service, calendar-blank planned — so colour is never the only signal. ' +
          'Project text to replace the default label.',
      },
    },
  },
  argTypes: {
    status: { control: 'inline-radio', options: ['normal', 'delays', 'major-delays', 'no-service', 'planned'] },
  },
  args: { status: 'normal' },
};
export default meta;
type Story = StoryObj<StatusPill>;

export const Playground: Story = {};

/** Every status with its default label. */
export const AllStatuses: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; align-items: flex-start; gap: 12px;">
        ${['normal', 'delays', 'major-delays', 'no-service', 'planned'].map((s) => `<trakki-status-pill status="${s}" />`).join('')}
      </div>`,
  }),
};

/** In context: the Line Status Board, one pill per line. */
export const InContext: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <trakki-line-status-board heading="Subway status" updated="Updated 2:14 pm" style="max-width: 560px;">
        <trakki-line-status line="1" name="Yonge-University" />
        <trakki-line-status line="2" name="Bloor-Danforth" status="delays" label="Delays up to 10 min" />
        <trakki-line-status line="4" name="Sheppard" status="no-service" />
        <trakki-line-status line="5" name="Eglinton" status="planned" label="Closed this weekend" />
      </trakki-line-status-board>`,
  }),
};
