import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { Hero } from '../hero/hero';
import { Link } from '../link/link';
import { TrackSection } from './track-section';

const meta: Meta = {
  title: 'Components/Track Section',
  component: TrackSection,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [TrackSection, Hero, Link] })],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'One section of a page on the route track (Figma: **Track Section** page): an optional heading with a Count badge and an action, ' +
          'the content, and a station on the track. Stacked under a Hero, the sections continue its track. The station centres on the heading.',
      },
    },
  },
};
export default meta;
type Story = StoryObj;

const P = 'margin: 0;';

/** Under a Hero: heading + count, heading + action, no heading, and a stretch with no station. */
export const UnderAHero: Story = {
  render: () => ({
    template: `
      <div data-line="1" style="padding-bottom: var(--ttc-space-48);">
        <ttc-hero line="1" eyebrow="Line 1" heading="Union" />
        <ttc-track-section heading="Filters" [station]="false"><p style="${P}">A stretch of track with no stop.</p></ttc-track-section>
        <ttc-track-section heading="Entrances" count="3" countLabel="entrances"><p style="${P}">Front Street · York Street · Bay Street</p></ttc-track-section>
        <ttc-track-section heading="Lines at this station">
          <a action ttcLink variant="standalone" href="#">Line 1 page</a>
          <p style="${P}">Yonge-University · Delays</p>
        </ttc-track-section>
        <ttc-track-section><p style="${P}">3 elevators and escalators · All in service</p></ttc-track-section>
      </div>`,
  }),
};
