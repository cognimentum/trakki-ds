import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { LineBadge } from '../line-badge/line-badge';
import { StatusPill } from './status-pill';

const meta: Meta<StatusPill> = {
  title: 'Components/Status Pill',
  component: StatusPill,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [LineBadge] })],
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
        ${['normal', 'delays', 'major-delays', 'no-service', 'planned'].map((s) => `<ttc-status-pill status="${s}" />`).join('')}
      </div>`,
  }),
};

const rows: [string, string, string, string][] = [
  ['1', 'Yonge-University', 'normal', ''],
  ['2', 'Bloor-Danforth', 'delays', 'Delays up to 10 min'],
  ['4', 'Sheppard', 'no-service', ''],
  ['5', 'Eglinton', 'planned', 'Closed this weekend'],
];

/** A preview of the Line status board: line badge, name and status per line. */
export const InContext: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <ul style="list-style: none; margin: 0; padding: 0; width: 560px; border: 1px solid var(--ttc-color-border-default); border-radius: var(--ttc-radius-container); font-family: var(--ttc-font-family-body); font-weight: var(--ttc-font-weight-bold); color: var(--ttc-color-text-primary);">
        ${rows
          .map(
            ([line, name, status, label], i) => `
          <li style="display: flex; align-items: center; gap: 12px; padding: 12px 16px; ${i ? 'border-top: 1px solid var(--ttc-color-border-default);' : ''}">
            <ttc-line-badge line="${line}" decorative />
            <span style="flex: 1;">Line ${line} ${name}</span>
            <ttc-status-pill status="${status}">${label}</ttc-status-pill>
          </li>`,
          )
          .join('')}
      </ul>`,
  }),
};
