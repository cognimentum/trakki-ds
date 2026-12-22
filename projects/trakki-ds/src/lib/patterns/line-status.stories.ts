import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { Alert } from '../alert/alert';
import { Button } from '../button/button';
import { Hero } from '../hero/hero';
import { RouteDiagram } from '../route-diagram/route-diagram';
import type { RouteStation, RouteStretch } from '../route-diagram/route-layout';
import { TrackSection } from '../track-section/track-section';
import { StatusSummary } from '../status-summary/status-summary';

/**
 * Line status — a pattern, not a component: how a line page tells riders
 * "is my line OK?". Hero → Status Summary → active alerts (Plain), each in
 * a row beside a Route Track station → the Route Diagram. The rows use the
 * same 64px gutters and 48px track column as the Hero, so the track runs
 * straight down. Figma: `::Patterns::` → Line Status.
 */
const meta: Meta = {
  title: 'Patterns/Line Status',
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [Hero, Button, StatusSummary, Alert, TrackSection, RouteDiagram] })],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'A **pattern**: how a line page answers “is my line OK?”. Hero → Status Summary → active alerts (Alert `plain`), each beside a ' +
          'Route Track station → the Route Diagram. Rows use the Hero’s gutters (64px) and track column (48px), so the track runs straight down.',
      },
    },
  },
};
export default meta;
type Story = StoryObj;

const station = (id: string, name: string, more: Partial<RouteStation> = {}): RouteStation => ({ id, name, transfers: [], hasElevator: true, ...more });

const stations = (disrupted: boolean): RouteStation[] => [
  station('kipling', 'Kipling'),
  station('islington', 'Islington'),
  station('old-mill', 'Old Mill', { hasElevator: false }),
  station('jane', 'Jane'),
  station('spadina', 'Spadina', { transfers: ['1'] }),
  station('woodbine', 'Woodbine'),
  station('main-street', 'Main Street', disrupted ? { status: 'major-delays', label: 'Not stopping' } : {}),
  station('victoria-park', 'Victoria Park'),
  station('kennedy', 'Kennedy', { transfers: ['5'] }),
];
const stretches: RouteStretch[] = [{ from: 'kipling', to: 'jane', status: 'delays', label: 'Delays up to 10 min' }];

const DIAGRAM = `
  <div style="padding: var(--trakki-space-gap-xl) var(--trakki-layout-gutter);">
    <trakki-route-diagram line="2" heading="Line 2 stations" [stations]="stations" [stretches]="stretches" />
  </div>`;
const HERO = `
  <trakki-hero line="2" eyebrow="Line 2" heading="Bloor-Danforth" description="31 stations from Kipling to Kennedy, via St George and Bloor-Yonge.">
    <trakki-button actions tone="on-colour" size="large">Plan trip</trakki-button>
    <trakki-button actions tone="on-colour" variant="secondary" size="large">All alerts</trakki-button>
  </trakki-hero>`;

/** Active alerts: the summary rolls them up; each alert is a stop on the track. */
export const WithActiveAlerts: Story = {
  render: () => ({
    props: { stations: stations(true), stretches },
    template: `
      <div data-line="2">
        ${HERO}
        <trakki-status-summary status="major-delays" stretch="2 alerts · Kipling → Jane · Main Street" updated="Updated 7:48 am" />
        <trakki-track-section>
          <trakki-alert expression="plain" status="delays" heading="Signal problem at Kipling" meta="Posted 7:42 am · until 9 am">
            Trains are moving slowly between Kipling and Jane. Allow an extra 10 minutes.
          </trakki-alert>
        </trakki-track-section>
        <trakki-track-section>
          <trakki-alert expression="plain" status="major-delays" heading="Trains not stopping at Main Street" meta="Posted 7:30 am · until 10 am">
            Use Victoria Park or Woodbine instead. Shuttle buses run between them.
          </trakki-alert>
        </trakki-track-section>
        ${DIAGRAM}
      </div>`,
  }),
};

/** All good: the summary is one calm row; the diagram folds the quiet line. */
export const AllGood: Story = {
  render: () => ({
    props: { stations: stations(false), stretches: [] },
    template: `
      <div data-line="2">
        ${HERO}
        <trakki-status-summary status="normal" stretch="All 31 stations" updated="Updated 7:48 am" />
        ${DIAGRAM}
      </div>`,
  }),
};

/** The same screen at phone width (375). */
export const WithActiveAlertsPhone: Story = { ...WithActiveAlerts, globals: { viewport: { value: 'phone', isRotated: false } } };

/** The same screen at phone width (375). */
export const AllGoodPhone: Story = { ...AllGood, globals: { viewport: { value: 'phone', isRotated: false } } };
