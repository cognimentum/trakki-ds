import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { Card, CardDetail } from './card';

const meta: Meta = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [Card, CardDetail] })],
  parameters: {
    docs: {
      description: {
        component:
          'One thing riders pick between, like a station entrance (Figma: **Card** page). A heading, one to three details (an icon and ' +
          'one short line, read as a list), then any other content. The top edge is `theme/accent` — set `data-line` on a parent for the ' +
          'line’s colour; it’s decorative. Don’t put a list of the same thing in cards — use rows.',
      },
    },
  },
};
export default meta;
type Story = StoryObj;

/** The entrances at Union, step-free first, on the Line 1 page. */
export const UnionEntrances: Story = {
  render: () => ({
    template: `
      <div data-line="1" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; max-width: 1152px;">
        <trakki-card heading="Front Street">
          <trakki-card-detail icon="elevator">Step-free</trakki-card-detail>
          <trakki-card-detail icon="clock">6 am – 1:30 am</trakki-card-detail>
          <trakki-card-detail icon="map-pin">Front Street West, by the GO concourse</trakki-card-detail>
        </trakki-card>
        <trakki-card heading="York Street">
          <trakki-card-detail icon="elevator">Step-free</trakki-card-detail>
          <trakki-card-detail icon="clock">6 am – 1:30 am</trakki-card-detail>
          <trakki-card-detail icon="map-pin">York and Front</trakki-card-detail>
        </trakki-card>
        <trakki-card heading="Bay Street">
          <trakki-card-detail icon="stairs">Stairs only</trakki-card-detail>
          <trakki-card-detail icon="clock">6 am – 10 pm</trakki-card-detail>
          <trakki-card-detail icon="map-pin">Bay and Front</trakki-card-detail>
        </trakki-card>
      </div>`,
  }),
};

/** One detail and a body. */
export const WithBody: Story = {
  render: () => ({
    template: `
      <div data-line="1" style="max-width: 360px;">
        <trakki-card heading="Bay Street">
          <trakki-card-detail icon="stairs">Stairs only</trakki-card-detail>
          <p>Use Front Street or York Street for step-free access.</p>
        </trakki-card>
      </div>`,
  }),
};

/** The edge follows the theme: TTC red on network-wide pages, the line's colour on a line or station page. */
export const Themes: Story = {
  render: () => ({
    template: `
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; max-width: 1152px;">
        @for (line of ['', '1', '2']; track line) {
          <div [attr.data-line]="line || null">
            <trakki-card [heading]="line ? 'Line ' + line : 'TTC base'">
              <trakki-card-detail icon="elevator">Step-free</trakki-card-detail>
              <trakki-card-detail icon="clock">6 am – 1:30 am</trakki-card-detail>
            </trakki-card>
          </div>
        }
      </div>`,
  }),
};
