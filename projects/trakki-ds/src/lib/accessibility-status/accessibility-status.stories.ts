import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { CountBadge } from '../count-badge/count-badge';
import { AccessibilityStatus } from './accessibility-status';

const meta: Meta<AccessibilityStatus> = {
  title: 'Components/Accessibility Status',
  component: AccessibilityStatus,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [CountBadge] })],
  parameters: {
    docs: {
      description: {
        component:
          'One elevator or escalator (Figma: **Accessibility Status** page): what and where, its status, what to do instead, until when. ' +
          'The status reuses the Status pill, so severity reads the same everywhere. Plain on purpose — it’s the one alert a rider can’t ' +
          'work around. Project the alternative.',
      },
    },
  },
  argTypes: {
    device: { control: 'inline-radio', options: ['elevator', 'escalator-up', 'escalator-down'] },
    status: { control: 'inline-radio', options: ['out-of-service', 'planned', 'in-service'] },
    line: { control: 'inline-radio', options: [undefined, '1', '2', '4', '5'] },
  },
  args: { device: 'elevator', status: 'out-of-service', location: 'Elevator to the Line 1 platform · Union', until: 'Oct 12', updated: 'Updated 7:48 am', line: '1' },
  render: (args) => ({
    props: args,
    template: `
      <div style="max-width: 560px;">
        <trakki-accessibility-status [device]="device" [status]="status" [location]="location" [until]="until" [updated]="updated" [line]="line">
          Use the elevator at the Front Street entrance.
        </trakki-accessibility-status>
      </div>`,
  }),
};
export default meta;
type Story = StoryObj<AccessibilityStatus>;

export const Playground: Story = {};

const HEADING = 'display: flex; align-items: center; gap: 8px; margin: 0 0 8px; font: var(--trakki-font-weight-bold) var(--trakki-font-size-20) / var(--trakki-line-height-28) var(--trakki-font-family-heading), system-ui, sans-serif;';

/** A station's elevators and escalators. */
export const Station: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <section style="max-width: 560px;">
        <h3 style="${HEADING}">Union · elevators and escalators</h3>
        <trakki-accessibility-status status="out-of-service" location="Elevator to the Line 1 platform" until="Oct 12" updated="Updated 7:48 am" line="1">Use the elevator at the Front Street entrance.</trakki-accessibility-status>
        <trakki-accessibility-status device="escalator-up" status="planned" location="Escalator up from the Line 1 platform" until="Sun close" line="1">Use the stairs or the elevator beside them.</trakki-accessibility-status>
        <trakki-accessibility-status status="in-service" location="Elevator from Front Street to the concourse" updated="Updated 7:48 am" />
      </section>`,
  }),
};

/** The Elevators group in All alerts, with its count. */
export const AllAlertsGroup: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <section style="max-width: 560px;">
        <h3 style="${HEADING}">Elevators <trakki-count-badge count="2" label="elevators out of service" /></h3>
        <trakki-accessibility-status status="out-of-service" location="Union · elevator to the Line 1 platform" until="Oct 12" line="1">Use the elevator at the Front Street entrance.</trakki-accessibility-status>
        <trakki-accessibility-status status="out-of-service" location="Bloor-Yonge · elevator to the Line 2 platform" until="6 pm" line="2">Use the next step-free station on Line 2.</trakki-accessibility-status>
      </section>`,
  }),
};
