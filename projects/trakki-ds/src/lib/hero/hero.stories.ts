import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { Button } from '../button/button';
import { Hero } from './hero';

const meta: Meta<Hero> = {
  title: 'Components/Hero',
  component: Hero,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [Button] })],
  parameters: {
    docs: {
      description: {
        component:
          'The Bold-expression page hero (Figma: **Hero** page). A full-bleed theme colour (the "line block" pattern) with a display heading, ' +
          'on-colour buttons and a route track. `line` sets `data-line`, so all colour comes from the Theme tokens. ' +
          'Use one per view; pair it with calm Default-expression content below.',
      },
    },
  },
  argTypes: {
    line: { control: 'inline-radio', options: ['base', '1', '2', '3', '4', '5'] },
  },
  args: {
    line: '1',
    eyebrow: 'Line 1',
    heading: 'Yonge–University',
    description: '38 stations from Finch to Vaughan Metropolitan Centre, via Union.',
    showTrack: true,
  },
  render: (args) => ({
    props: args,
    template: `
      <trakki-hero [line]="line" [eyebrow]="eyebrow" [heading]="heading" [description]="description" [showTrack]="showTrack">
        <trakki-button actions tone="on-colour" size="large">Plan trip</trakki-button>
        <trakki-button actions tone="on-colour" size="large" variant="secondary">Service alerts</trakki-button>
      </trakki-hero>`,
  }),
};
export default meta;
type Story = StoryObj<Hero>;

export const Playground: Story = {};

const lines: [string, string, string, string][] = [
  ['base', 'All lines', 'Plan your trip', 'Real-time arrivals for every station on the subway.'],
  ['1', 'Line 1', 'Yonge–University', '38 stations from Finch to Vaughan Metropolitan Centre.'],
  ['2', 'Line 2', 'Bloor–Danforth', '31 stations from Kipling to Kennedy.'],
  ['3', 'Line 3', 'Scarborough', 'Retired in 2023 — kept as a palette test.'],
  ['4', 'Line 4', 'Sheppard', '5 stations from Sheppard–Yonge to Don Mills.'],
  ['5', 'Line 5', 'Eglinton', 'Light rail across Eglinton Avenue.'],
];

/** One component, six themes — only the `line` input changes. */
export const AllThemes: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 32px;">
        ${lines
          .map(
            ([line, eyebrow, heading, description]) => `
          <trakki-hero line="${line}" eyebrow="${eyebrow}" heading="${heading}" description="${description}">
            <trakki-button actions tone="on-colour" size="large">Plan trip</trakki-button>
            <trakki-button actions tone="on-colour" size="large" variant="secondary">Service alerts</trakki-button>
          </trakki-hero>`,
          )
          .join('')}
      </div>`,
  }),
};
