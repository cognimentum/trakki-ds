import type { Meta, StoryObj } from '@storybook/angular-vite';
import { Alert } from './alert';

const STATUSES = ['normal', 'delays', 'major-delays', 'no-service', 'planned'];

const meta: Meta<Alert> = {
  title: 'Components/Alert',
  component: Alert,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A service alert (Figma: **Alert** page): what’s wrong, where, what to do and until when. The Status pill names the severity; ' +
          '**Default** adds an edge in the severity colour (for lists and network pages), **Bold** is a block in the line’s colour ' +
          '(once, on a line’s own page). Leave `line` empty for a network-wide alert. Project the body text.',
      },
    },
  },
  argTypes: {
    line: { control: 'inline-radio', options: [undefined, '1', '2', '3', '4', '5'] },
    status: { control: 'inline-radio', options: STATUSES },
    expression: { control: 'inline-radio', options: ['default', 'bold'] },
  },
  args: {
    line: '2',
    status: 'delays',
    expression: 'default',
    heading: 'Signal problem at Kipling',
    meta: 'Posted 1:52 pm · until 3 pm',
    label: undefined,
  },
  render: (args) => ({
    props: args,
    template: `
      <trakki-alert [line]="line" [status]="status" [expression]="expression" [heading]="heading" [meta]="meta" [label]="label" style="max-width: 640px;">
        Trains are moving slowly between Kipling and Jane. Allow an extra 10 minutes.
      </trakki-alert>`,
  }),
};
export default meta;
type Story = StoryObj<Alert>;

export const Playground: Story = {};

/** Every status, Default and Bold side by side. */
export const AllStatuses: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 480px)); gap: 24px; max-width: 984px;">
        ${STATUSES.map((s) =>
          ['default', 'bold']
            .map(
              (e) => `
          <trakki-alert line="2" status="${s}" expression="${e}" heading="Signal problem at Kipling" meta="Posted 1:52 pm · until 3 pm">
            Trains are moving slowly between Kipling and Jane.
          </trakki-alert>`,
            )
            .join(''),
        ).join('')}
      </div>`,
  }),
};

/** Bold in every theme: the line's block, or TTC base when there's no line. */
export const Themes: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 560px)); gap: 24px; max-width: 1144px;">
        <trakki-alert expression="bold" status="planned" heading="Service changes this weekend" meta="Posted 9:00 am · Sat–Sun">Lines 1 and 5 have planned closures. Check your line before you travel.</trakki-alert>
        <trakki-alert expression="bold" line="1" status="delays" heading="Delays at St Clair" meta="Posted 8:12 am">A train is held at St Clair for a medical emergency. Allow an extra 10 minutes.</trakki-alert>
        <trakki-alert expression="bold" line="2" status="delays" heading="Signal problem at Kipling" meta="Posted 1:52 pm · until 3 pm">Trains are moving slowly between Kipling and Jane.</trakki-alert>
        <trakki-alert expression="bold" line="3" status="no-service" heading="Line 3 is closed for good" meta="Since July 2023">Route 903 Kennedy–Scarborough Centre Express buses replace it, every 3 minutes at rush hour.</trakki-alert>
        <trakki-alert expression="bold" line="4" status="normal" heading="Service is back to normal" meta="Posted 4:40 pm">The earlier signal problem at Bayview is fixed.</trakki-alert>
        <trakki-alert expression="bold" line="5" status="planned" heading="Closed this weekend" meta="Sat 6 am – Sun close">No trains between Mount Dennis and Kennedy. Shuttle buses run every 5 minutes.</trakki-alert>
      </div>`,
  }),
};

/** A stack of Default alerts on a network page, newest first. */
export const Stack: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 16px; max-width: 720px;">
        <trakki-alert line="4" status="no-service" heading="No trains on Line 4" meta="Posted 2:05 pm · until end of service">Shuttle buses run between Sheppard-Yonge and Don Mills every 5 minutes.</trakki-alert>
        <trakki-alert line="2" status="delays" heading="Signal problem at Kipling" meta="Posted 1:52 pm · until 3 pm">Trains are moving slowly between Kipling and Jane. Allow an extra 10 minutes.</trakki-alert>
        <trakki-alert status="planned" heading="Elevator work at Union" meta="Posted 9:00 am · until Oct 12">The elevator to the Line 1 platform is out of service. Use the elevator at the Front St entrance.</trakki-alert>
      </div>`,
  }),
};
