import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { AccessibilityStatus } from '../accessibility-status/accessibility-status';
import { Alert } from '../alert/alert';
import { Button } from '../button/button';
import { CountBadge } from '../count-badge/count-badge';
import { Hero } from '../hero/hero';
import { Icon } from '../icon/icon';
import { LineBadge } from '../line-badge/line-badge';
import { LineChip, LineChipInput } from '../line-chip/line-chip';
import { RouteTrack } from '../route-track/route-track';
import { Segment, SegmentedControl, SegmentInput } from '../segmented-control/segmented-control';
import { StatusSummary } from '../status-summary/status-summary';

/**
 * All alerts — a pattern, not a component: every subway alert in one place,
 * answering "what's affected, and where?". Hero → Status Summary → filters
 * (Line chips + Step-free) → Group by → groups (heading + Count badge, then
 * Alerts and Accessibility status rows), each group a station on the Route
 * Track. Every count equals the rows below it. Figma: `::Patterns::` → All
 * Alerts.
 */
const meta: Meta = {
  title: 'Patterns/All Alerts',
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [
        Hero,
        Button,
        Icon,
        StatusSummary,
        LineBadge,
        LineChip,
        LineChipInput,
        SegmentedControl,
        Segment,
        SegmentInput,
        CountBadge,
        Alert,
        AccessibilityStatus,
        RouteTrack,
      ],
    }),
  ],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'A **pattern**: the system-wide alerts page. Hero → Status Summary → My lines (Line chips + Step-free) → Group by (By type · ' +
          'By line) → groups, each a station on the Route Track. Every count equals the rows below it; elevators get their own group. ' +
          'The default grouping is decided once on page load — by type with saved lines, by line on a first visit — then the rider’s choice wins.',
      },
    },
  },
};
export default meta;
type Story = StoryObj;

const ROW = 'display: flex; gap: var(--ttc-space-gap-2xl); padding: 0 var(--ttc-space-64);';
const COLUMN = 'flex: 1; min-width: 0; display: flex; flex-direction: column; gap: var(--ttc-space-gap-s);';
const GROUP = `${COLUMN} padding: var(--ttc-space-inset-m) 0 var(--ttc-space-gap-l);`;
const HEAD = 'display: flex; align-items: center; gap: var(--ttc-space-gap-s); margin: 0;';
// Heading/M
const H2 =
  'margin: 0; font: var(--ttc-font-weight-bold) var(--ttc-font-size-24) / var(--ttc-line-height-32) var(--ttc-font-family-heading), system-ui, sans-serif;';
const LEGEND =
  'padding: 0; margin-bottom: var(--ttc-space-gap-s); font: var(--ttc-font-weight-semibold) var(--ttc-font-size-14) / var(--ttc-line-height-20) var(--ttc-font-family-body), system-ui, sans-serif;';
// A plain link until the system has a Link component
const LINK =
  'margin-left: auto; display: inline-flex; align-items: center; gap: var(--ttc-space-gap-xs); color: var(--ttc-color-text-primary); ' +
  'font: var(--ttc-font-weight-semibold) var(--ttc-font-size-14) / var(--ttc-line-height-20) var(--ttc-font-family-body), system-ui, sans-serif;';

const HERO = `<ttc-hero line="base" heading="Service alerts" description="Every subway line, right now. Choose your lines to see only what affects you." />`;
const SUMMARY = `<ttc-status-summary line="base" status="major-delays" stretch="5 alerts on your lines · 2 delays, 2 elevators, 1 closure" updated="Updated 7:48 am" />`;

const filters = (by?: 'type' | 'line') => `
  <div style="${ROW}">
    <div style="${COLUMN} gap: var(--ttc-space-gap-l); padding: var(--ttc-space-gap-xl) 0 var(--ttc-space-gap-m);">
      <fieldset style="display: flex; flex-wrap: wrap; gap: var(--ttc-space-gap-s); border: none; margin: 0; padding: 0;">
        <legend style="${LEGEND}">My lines</legend>
        <ttc-line-chip line="1"><input type="checkbox" ttcLineChip checked /> Yonge-University</ttc-line-chip>
        <ttc-line-chip line="2"><input type="checkbox" ttcLineChip checked /> Bloor-Danforth</ttc-line-chip>
        <ttc-line-chip line="4"><input type="checkbox" ttcLineChip /> Sheppard</ttc-line-chip>
        <ttc-line-chip line="5"><input type="checkbox" ttcLineChip /> Eglinton</ttc-line-chip>
        <ttc-line-chip icon="elevator"><input type="checkbox" ttcLineChip /> Step-free</ttc-line-chip>
      </fieldset>
      ${
        by
          ? `<ttc-segmented-control label="Group by">
        <ttc-segment><input type="radio" ttcSegment name="group" value="type" ${by === 'type' ? 'checked' : ''} /> By type</ttc-segment>
        <ttc-segment><input type="radio" ttcSegment name="group" value="line" ${by === 'line' ? 'checked' : ''} /> By line</ttc-segment>
      </ttc-segmented-control>`
          : ''
      }
    </div>
    <ttc-route-track />
  </div>`;

const group = (heading: string, items: string) => `
  <section style="${ROW}">
    <div style="${GROUP}">
      ${heading}
      ${items}
    </div>
    <ttc-route-track station />
  </section>`;

const typeHead = (name: string, count: number, noun: string) =>
  `<div style="${HEAD}"><h2 style="${H2}">${name}</h2><ttc-count-badge count="${count}" label="${noun}" /></div>`;
const lineHead = (line: string, name: string, count: number) =>
  `<div style="${HEAD}"><ttc-line-badge line="${line}" decorative /><h2 style="${H2}">${name}</h2><ttc-count-badge count="${count}" label="alerts" />` +
  `<a href="#" style="${LINK}"><ttc-icon name="arrow-right" size="small" />Line ${line} page</a></div>`;

const MAIN = `<ttc-alert line="2" status="major-delays" heading="Trains not stopping at Main Street" meta="Posted 7:30 am · until 10 am">Use Victoria Park or Woodbine instead. Shuttle buses run between them.</ttc-alert>`;
const ST_CLAIR = `<ttc-alert line="1" status="delays" heading="Slow trains near St Clair" meta="Posted 7:10 am · until 9 am">Track work is slowing trains between St Clair and Summerhill. Allow an extra 5 minutes.</ttc-alert>`;
const WEEKEND = `<ttc-alert line="2" status="planned" heading="Sat–Sun: no trains Broadview to Warden" meta="Sat 6 am – Sun close">Shuttle buses run every 5 minutes, stopping at every station.</ttc-alert>`;
const UNION = `<ttc-accessibility-status status="out-of-service" location="Elevator to the Line 1 platform · Union" until="Oct 12" updated="Updated 7:48 am" line="1">Use the elevator at the Front Street entrance.</ttc-accessibility-status>`;
const BLOOR_YONGE = `<ttc-accessibility-status status="out-of-service" location="Elevator to the Line 2 platform · Bloor-Yonge" until="6 pm" updated="Updated 7:48 am" line="2">Use the next step-free station on Line 2.</ttc-accessibility-status>`;

/** The default when the rider has saved lines: what kind of problem. Elevators get their own group. */
export const ByType: Story = {
  render: () => ({
    template: `
      <div data-line="base" style="padding-bottom: var(--ttc-space-48);">
        ${HERO}
        ${SUMMARY}
        ${filters('type')}
        ${group(typeHead('Delays', 2, 'delays'), MAIN + ST_CLAIR)}
        ${group(typeHead('Elevators', 2, 'elevators out of service'), UNION + BLOOR_YONGE)}
        ${group(typeHead('Closures', 1, 'closure'), WEEKEND)}
      </div>`,
  }),
};

/** The default on a first visit: one line at a time, each group linking to its line page. */
export const ByLine: Story = {
  render: () => ({
    template: `
      <div data-line="base" style="padding-bottom: var(--ttc-space-48);">
        ${HERO}
        ${SUMMARY}
        ${filters('line')}
        ${group(lineHead('1', 'Yonge-University', 2), ST_CLAIR + UNION)}
        ${group(lineHead('2', 'Bloor-Danforth', 3), MAIN + BLOOR_YONGE + WEEKEND)}
      </div>`,
  }),
};

/** Nothing on the rider's lines: a calm message, and everything else one tap away. */
export const AllClear: Story = {
  render: () => ({
    template: `
      <div data-line="base" style="padding-bottom: var(--ttc-space-48);">
        ${HERO}
        <ttc-status-summary line="base" status="normal" stretch="Yonge-University and Bloor-Danforth" updated="Updated 7:48 am" />
        ${filters()}
        ${group(
          `<h2 style="${H2}">No alerts on your lines.</h2>`,
          `<p style="margin: 0; font: var(--ttc-font-weight-regular) var(--ttc-font-size-16) / var(--ttc-line-height-24) var(--ttc-font-family-body), system-ui, sans-serif;">Line 4 Sheppard has 1 alert.</p>
           <div><ttc-button variant="secondary">Show all lines</ttc-button></div>`,
        )}
      </div>`,
  }),
};
