import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { Alert } from '../alert/alert';
import { Button } from '../button/button';
import { Hero } from '../hero/hero';
import { LineStatus } from '../line-status-board/line-status';
import { LineStatusBoard } from '../line-status-board/line-status-board';
import { RouteTrack } from '../route-track/route-track';
import { StatusSummary } from '../status-summary/status-summary';

/**
 * Line status — a pattern, not a component: how a line page tells riders
 * "is my line OK?". Hero → Status Summary → active alerts (Plain), each in
 * a row beside a Route Track station → the station board. The rows use the
 * same 64px gutters and 48px track column as the Hero, so the track runs
 * straight down. Figma: `::Patterns::` → Line Status.
 */
const meta: Meta = {
  title: 'Patterns/Line Status',
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [Hero, Button, StatusSummary, Alert, RouteTrack, LineStatusBoard, LineStatus] })],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'A **pattern**: how a line page answers “is my line OK?”. Hero → Status Summary → active alerts (Alert `plain`), each beside a ' +
          'Route Track station → the station board. Rows use the Hero’s gutters (64px) and track column (48px), so the track runs straight down.',
      },
    },
  },
};
export default meta;
type Story = StoryObj;

const ROW = 'display: flex; gap: var(--ttc-space-gap-2xl); padding: 0 var(--ttc-space-64);';
const BOARD = `
  <div style="padding: var(--ttc-space-gap-xl) var(--ttc-space-64);">
    <ttc-line-status-board heading="Line 2 stations" updated="Updated 7:48 am">
      <ttc-line-status line="2" name="Kipling" status="delays" label="Delays up to 10 min">Signal problem · until 9 am</ttc-line-status>
      <ttc-line-status line="2" name="Jane" status="delays" label="Delays up to 10 min" />
      <ttc-line-status line="2" name="Main Street" status="major-delays" label="Not stopping" />
      <ttc-line-status line="2" name="Kennedy" />
    </ttc-line-status-board>
  </div>`;
const HERO = `
  <ttc-hero line="2" eyebrow="Line 2" heading="Bloor-Danforth" description="31 stations from Kipling to Kennedy, via St George and Bloor-Yonge.">
    <ttc-button actions tone="on-colour" size="large">Plan trip</ttc-button>
    <ttc-button actions tone="on-colour" variant="secondary" size="large">All alerts</ttc-button>
  </ttc-hero>`;

/** Active alerts: the summary rolls them up; each alert is a stop on the track. */
export const WithActiveAlerts: Story = {
  render: () => ({
    template: `
      <div data-line="2">
        ${HERO}
        <ttc-status-summary status="major-delays" stretch="2 alerts · Kipling → Jane · Main Street" updated="Updated 7:48 am" />
        <div style="${ROW}">
          <ttc-alert expression="plain" status="delays" heading="Signal problem at Kipling" meta="Posted 7:42 am · until 9 am" style="flex: 1;">
            Trains are moving slowly between Kipling and Jane. Allow an extra 10 minutes.
          </ttc-alert>
          <ttc-route-track station />
        </div>
        <div style="${ROW}">
          <ttc-alert expression="plain" status="major-delays" heading="Trains not stopping at Main Street" meta="Posted 7:30 am · until 10 am" style="flex: 1;">
            Use Victoria Park or Woodbine instead. Shuttle buses run between them.
          </ttc-alert>
          <ttc-route-track station />
        </div>
        ${BOARD}
      </div>`,
  }),
};

/** All good: the summary is one calm row and nothing follows. */
export const AllGood: Story = {
  render: () => ({
    template: `
      <div data-line="2">
        ${HERO}
        <ttc-status-summary status="normal" stretch="All 31 stations" updated="Updated 7:48 am" />
        <div style="padding: var(--ttc-space-gap-xl) var(--ttc-space-64);">
          <ttc-line-status-board heading="Line 2 stations" updated="Updated 7:48 am">
            <ttc-line-status line="2" name="Kipling" />
            <ttc-line-status line="2" name="Jane" />
            <ttc-line-status line="2" name="Main Street" />
            <ttc-line-status line="2" name="Kennedy" />
          </ttc-line-status-board>
        </div>
      </div>`,
  }),
};
