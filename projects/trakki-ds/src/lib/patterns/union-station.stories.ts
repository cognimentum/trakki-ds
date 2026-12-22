import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { AccessibilityStatus } from '../accessibility-status/accessibility-status';
import { Accordion, AccordionItem } from '../accordion/accordion';
import { Button } from '../button/button';
import { Card, CardDetail } from '../card/card';
import { Hero } from '../hero/hero';
import { LineStatus } from '../line-status-board/line-status';
import { Link } from '../link/link';
import { StatusSummary } from '../status-summary/status-summary';
import { TrackSection } from '../track-section/track-section';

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
        AccessibilityStatus,
        Card,
        CardDetail,
        Accordion,
        AccordionItem,
        TrackSection,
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

const CARDS = 'display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: var(--trakki-space-gap-l);';

const section = (content: string, attrs = '') => `<trakki-track-section ${attrs}>${content}</trakki-track-section>`;

const HERO = `
  <trakki-hero line="1" eyebrow="Line 1" heading="Union" description="Line 1 Yonge-University. Connects to GO Transit and UP Express.">
    <trakki-button actions tone="on-colour" size="large">Plan trip</trakki-button>
  </trakki-hero>`;

const LINES = section(
  `
  <a action trakkiLink variant="standalone" href="#">Line 1 page</a>
  <div role="list"><trakki-line-status line="1" name="Yonge-University" status="delays">Slow trains near St Clair · until 9 am</trakki-line-status></div>`,
  'heading="Lines at this station"',
);

const ENTRANCES = section(
  `
  <div style="${CARDS}">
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
  'heading="Entrances" count="3" countLabel="entrances"',
);

const MORE = section(
  `
  <trakki-accordion>
    <trakki-accordion-item label="Hours" meta="Open today">Open daily, 6 am – 1:30 am. Sundays from 8 am.</trakki-accordion-item>
    <trakki-accordion-item label="Connections" meta="GO Transit · UP Express">Connect to GO Transit and UP Express inside the station, through the GO concourse.</trakki-accordion-item>
    <trakki-accordion-item label="Facilities">Washrooms on the concourse. Bike racks at the York Street entrance.</trakki-accordion-item>
  </trakki-accordion>`,
  'heading="More about Union"',
);

const ELEVATOR_OUT = `<trakki-accessibility-status status="out-of-service" location="Elevator to the Line 1 platform" until="Oct 12" updated="Updated 7:48 am">Use the elevator at the Front Street entrance.</trakki-accessibility-status>`;

/** An elevator is out: the summary says so first, then each elevator and escalator with what to do instead. */
export const ElevatorOutOfService: Story = {
  render: () => ({
    template: `
      <div data-line="1" style="padding-bottom: var(--trakki-space-48);">
        ${HERO}
        <trakki-status-summary status="no-service" label="Out of service" stretch="1 elevator out of service · use Front Street" updated="Updated 7:48 am" />
        ${section(
          `
          ${ELEVATOR_OUT}
          <trakki-accessibility-status device="escalator-up" status="planned" location="Escalator up from the Line 1 platform" until="Sun close">Use the elevator or the stairs beside it.</trakki-accessibility-status>
          <trakki-accessibility-status status="in-service" location="Elevator from Front Street to the concourse" />`,
          'heading="Elevators and escalators" count="3" countLabel="elevators and escalators"',
        )}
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
      <div data-line="1" style="padding-bottom: var(--trakki-space-48);">
        ${HERO}
        <trakki-status-summary status="normal" label="In service" stretch="All elevators and escalators working" updated="Updated 7:48 am" />
        ${section(`
          <trakki-accordion>
            <trakki-accordion-item label="3 elevators and escalators" meta="All in service">
              <trakki-accessibility-status status="in-service" location="Elevator to the Line 1 platform" />
              <trakki-accessibility-status device="escalator-up" status="in-service" location="Escalator up from the Line 1 platform" />
              <trakki-accessibility-status status="in-service" location="Elevator from Front Street to the concourse" />
            </trakki-accordion-item>
          </trakki-accordion>`)}
        ${LINES}
        ${ENTRANCES}
        ${MORE}
      </div>`,
  }),
};

/** The same screen at phone width (375). */
export const ElevatorOutOfServicePhone: Story = { ...ElevatorOutOfService, globals: { viewport: { value: 'phone', isRotated: false } } };

/** The same screen at phone width (375). */
export const AllWorkingPhone: Story = { ...AllWorking, globals: { viewport: { value: 'phone', isRotated: false } } };
