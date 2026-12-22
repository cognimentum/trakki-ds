import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { LineStatus } from './line-status';
import { LineStatusBoard } from './line-status-board';

const meta: Meta<LineStatusBoard> = {
  title: 'Components/Line Status Board',
  component: LineStatusBoard,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [LineStatus] })],
  parameters: {
    docs: {
      description: {
        component:
          '"Is my line OK?" at a glance (Figma: **Line Status Board** page). A header — heading and when it was last updated — over one ' +
          '`<trakki-line-status>` row per line or station: line badge, name, status pill, and an optional detail line for cause and timing. ' +
          'Built from the Line Badge and Status Pill.',
      },
    },
  },
  argTypes: {
    headingLevel: { control: 'inline-radio', options: [2, 3, 4] },
  },
  args: { heading: 'Subway status', updated: 'Updated 2:14 pm', headingLevel: 2 },
  render: (args) => ({
    props: args,
    template: `
      <trakki-line-status-board [heading]="heading" [updated]="updated" [headingLevel]="headingLevel" style="max-width: 560px;">
        <trakki-line-status line="1" name="Yonge-University" />
        <trakki-line-status line="2" name="Bloor-Danforth" status="delays" label="Delays up to 10 min">Signal problem at Kipling · until 3 pm</trakki-line-status>
        <trakki-line-status line="4" name="Sheppard" status="no-service">Shuttle buses every 5 min</trakki-line-status>
        <trakki-line-status line="5" name="Eglinton" status="planned" label="Closed this weekend" />
      </trakki-line-status-board>`,
  }),
};
export default meta;
type Story = StoryObj<LineStatusBoard>;

/** The network board: every line. */
export const Playground: Story = {};

/** A line page's board: its stations, under that line's Hero. */
export const LineStations: Story = {
  args: { heading: 'Line 1 stations' },
  render: (args) => ({
    props: args,
    template: `
      <trakki-line-status-board [heading]="heading" [updated]="updated" style="max-width: 560px;">
        <trakki-line-status line="1" name="Finch" />
        <trakki-line-status line="1" name="Bloor-Yonge" status="delays" label="Delays up to 10 min">Crowded platform · trains every 6 min</trakki-line-status>
        <trakki-line-status line="1" name="Union" />
      </trakki-line-status-board>`,
  }),
};

/** Every status in a row, with and without a detail line. */
export const AllStatuses: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <trakki-line-status-board heading="All statuses" style="max-width: 560px;">
        <trakki-line-status line="1" name="Normal" />
        <trakki-line-status line="2" name="Delays" status="delays">With a detail line</trakki-line-status>
        <trakki-line-status line="3" name="Major delays" status="major-delays" />
        <trakki-line-status line="4" name="No service" status="no-service">Shuttle buses running</trakki-line-status>
        <trakki-line-status line="5" name="Planned" status="planned" />
      </trakki-line-status-board>`,
  }),
};
