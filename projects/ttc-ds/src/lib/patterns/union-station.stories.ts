import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { AccessibilityStatus } from '../accessibility-status/accessibility-status';
import { Accordion, AccordionItem } from '../accordion/accordion';
import { Button } from '../button/button';
import { Card, CardDetail } from '../card/card';
import { CountBadge } from '../count-badge/count-badge';
import { Hero } from '../hero/hero';
import { LineStatus } from '../line-status-board/line-status';
import { Link } from '../link/link';
import { RouteTrack } from '../route-track/route-track';
import { StatusSummary } from '../status-summary/status-summary';

/**
 * Union station — a pattern, not a component: the first station page,
 * answering "can I get through step-free?" before anything else. Hero (line
 * theme) → Status Summary (the station's step-free status) → elevators and
 * escalators → lines at this station → entrances (Cards, step-free first)
 * → more about the station (Accordion). One page, no tabs. Each section is a
 * station on the Route Track. Figma: `::Patterns::` → Union Station.
 */
const meta: Meta = {
  title: 'Patterns/Union Station',
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [
        Hero,
        Button,
        Link,
        StatusSummary,
        LineStatus,
        CountBadge,
        AccessibilityStatus,
        Card,
        CardDetail,
        Accordion,
        AccordionItem,
        RouteTrack,
      ],
    }),
  ],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'A **pattern**: a station page, step-free first. Hero → Status Summary (the station’s step-free status, not line service) → ' +
          'elevators and escalators → lines at this station → entrances (Cards, step-free first) → more about the station (Accordion). ' +
          'One page, no tabs. When every elevator and escalator works, the list folds into one Accordion row.',
      },
    },
  },
};
export default meta;
type Story = StoryObj;

const ROW = 'display: flex; gap: var(--ttc-space-gap-2xl); padding: 0 var(--ttc-space-64);';
const GROUP =
  'flex: 1; min-width: 0; display: flex; flex-direction: column; gap: var(--ttc-space-gap-s); padding: var(--ttc-space-inset-m) 0 var(--ttc-space-gap-l);';
const HEAD = 'display: flex; align-items: center; gap: var(--ttc-space-gap-s); margin: 0;';
// Heading/M
const H2 =
  'margin: 0; font: var(--ttc-font-weight-bold) var(--ttc-font-size-24) / var(--ttc-line-height-32) var(--ttc-font-family-heading), system-ui, sans-serif;';
const CARDS = 'display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: var(--ttc-space-gap-l);';

const section = (content: string, gap = '') => `
  <section style="${ROW}">
    <div style="${GROUP} ${gap}">${content}</div>
    <ttc-route-track station />
  </section>`;
const head = (name: string, count?: number, noun?: string) =>
  `<div style="${HEAD}"><h2 style="${H2}">${name}</h2>${count ? `<ttc-count-badge count="${count}" label="${noun}" />` : ''}</div>`;

const HERO = `
  <ttc-hero line="1" eyebrow="Line 1" heading="Union" description="Line 1 Yonge-University. Connects to GO Transit and UP Express.">
    <ttc-button actions tone="on-colour" size="large">Plan trip</ttc-button>
  </ttc-hero>`;

const LINES = section(`
  <div style="${HEAD}"><h2 style="${H2}">Lines at this station</h2><a ttcLink variant="standalone" href="#" style="margin-left: auto;">Line 1 page</a></div>
  <div role="list"><ttc-line-status line="1" name="Yonge-University" status="delays">Slow trains near St Clair · until 9 am</ttc-line-status></div>`);

const ENTRANCES = section(`
  ${head('Entrances', 3, 'entrances')}
  <div style="${CARDS}">
    <ttc-card heading="Front Street">
      <ttc-card-detail icon="elevator">Step-free</ttc-card-detail>
      <ttc-card-detail icon="clock">6 am – 1:30 am</ttc-card-detail>
      <ttc-card-detail icon="map-pin">Front Street West, by the GO concourse</ttc-card-detail>
    </ttc-card>
    <ttc-card heading="York Street">
      <ttc-card-detail icon="elevator">Step-free</ttc-card-detail>
      <ttc-card-detail icon="clock">6 am – 1:30 am</ttc-card-detail>
      <ttc-card-detail icon="map-pin">York and Front</ttc-card-detail>
    </ttc-card>
    <ttc-card heading="Bay Street">
      <ttc-card-detail icon="stairs">Stairs only</ttc-card-detail>
      <ttc-card-detail icon="clock">6 am – 10 pm</ttc-card-detail>
      <ttc-card-detail icon="map-pin">Bay and Front</ttc-card-detail>
    </ttc-card>
  </div>`);

const MORE = section(`
  ${head('More about Union')}
  <ttc-accordion>
    <ttc-accordion-item label="Hours" meta="Open today">Open daily, 6 am – 1:30 am. Sundays from 8 am.</ttc-accordion-item>
    <ttc-accordion-item label="Connections" meta="GO Transit · UP Express">Connect to GO Transit and UP Express inside the station, through the GO concourse.</ttc-accordion-item>
    <ttc-accordion-item label="Facilities">Washrooms on the concourse. Bike racks at the York Street entrance.</ttc-accordion-item>
  </ttc-accordion>`);

const ELEVATOR_OUT = `<ttc-accessibility-status status="out-of-service" location="Elevator to the Line 1 platform" until="Oct 12" updated="Updated 7:48 am">Use the elevator at the Front Street entrance.</ttc-accessibility-status>`;

/** An elevator is out: the summary says so first, then each elevator and escalator with what to do instead. */
export const ElevatorOutOfService: Story = {
  render: () => ({
    template: `
      <div data-line="1" style="padding-bottom: var(--ttc-space-48);">
        ${HERO}
        <ttc-status-summary status="no-service" label="Out of service" stretch="1 elevator out of service · use Front Street" updated="Updated 7:48 am" />
        ${section(`
          ${head('Elevators and escalators', 3, 'elevators and escalators')}
          ${ELEVATOR_OUT}
          <ttc-accessibility-status device="escalator-up" status="planned" location="Escalator up from the Line 1 platform" until="Sun close">Use the elevator or the stairs beside it.</ttc-accessibility-status>
          <ttc-accessibility-status status="in-service" location="Elevator from Front Street to the concourse" />`)}
        ${LINES}
        ${ENTRANCES}
        ${MORE}
      </div>`,
  }),
};

/** All working: one calm summary row, and the elevator list folds into one line. */
export const AllWorking: Story = {
  render: () => ({
    template: `
      <div data-line="1" style="padding-bottom: var(--ttc-space-48);">
        ${HERO}
        <ttc-status-summary status="normal" label="In service" stretch="All elevators and escalators working" updated="Updated 7:48 am" />
        ${section(`
          <ttc-accordion>
            <ttc-accordion-item label="3 elevators and escalators" meta="All in service">
              <ttc-accessibility-status status="in-service" location="Elevator to the Line 1 platform" />
              <ttc-accessibility-status device="escalator-up" status="in-service" location="Escalator up from the Line 1 platform" />
              <ttc-accessibility-status status="in-service" location="Elevator from Front Street to the concourse" />
            </ttc-accordion-item>
          </ttc-accordion>`)}
        ${LINES}
        ${ENTRANCES}
        ${MORE}
      </div>`,
  }),
};
