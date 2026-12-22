import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { AccessibilityStatus } from '../accessibility-status/accessibility-status';
import { Alert } from '../alert/alert';
import { Button } from '../button/button';
import { Hero } from '../hero/hero';
import { LineBadge } from '../line-badge/line-badge';
import { LineChip, LineChipInput } from '../line-chip/line-chip';
import { Link } from '../link/link';
import { Segment, SegmentedControl, SegmentInput } from '../segmented-control/segmented-control';
import { StatusSummary } from '../status-summary/status-summary';
import { TrackSection } from '../track-section/track-section';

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
        Link,
        StatusSummary,
        LineBadge,
        LineChip,
        LineChipInput,
        SegmentedControl,
        Segment,
        SegmentInput,
        Alert,
        AccessibilityStatus,
        TrackSection,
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

const COLUMN = 'display: flex; flex-direction: column;';
const LEGEND =
  'padding: 0; margin-bottom: var(--trakki-space-gap-s); font: var(--trakki-font-weight-semibold) var(--trakki-font-size-14) / var(--trakki-line-height-20) var(--trakki-font-family-body), system-ui, sans-serif;';

const HERO = `<trakki-hero line="base" heading="Service alerts" description="Every subway line, right now. Choose your lines to see only what affects you." />`;
const SUMMARY = `<trakki-status-summary line="base" status="major-delays" stretch="5 alerts on your lines · 2 delays, 2 elevators, 1 closure" updated="Updated 7:48 am" />`;

const filters = (by?: 'type' | 'line') => `
  <trakki-track-section [station]="false">
    <div style="${COLUMN} gap: var(--trakki-space-gap-l); padding: var(--trakki-space-gap-xl) 0 var(--trakki-space-gap-m);">
      <fieldset style="display: flex; flex-wrap: wrap; gap: var(--trakki-space-gap-s); border: none; margin: 0; padding: 0;">
        <legend style="${LEGEND}">My lines</legend>
        <trakki-line-chip line="1"><input type="checkbox" trakkiLineChip checked /> Yonge-University</trakki-line-chip>
        <trakki-line-chip line="2"><input type="checkbox" trakkiLineChip checked /> Bloor-Danforth</trakki-line-chip>
        <trakki-line-chip line="4"><input type="checkbox" trakkiLineChip /> Sheppard</trakki-line-chip>
        <trakki-line-chip line="5"><input type="checkbox" trakkiLineChip /> Eglinton</trakki-line-chip>
        <trakki-line-chip icon="elevator"><input type="checkbox" trakkiLineChip /> Step-free</trakki-line-chip>
      </fieldset>
      ${
        by
          ? `<trakki-segmented-control label="Group by">
        <trakki-segment><input type="radio" trakkiSegment name="group" value="type" ${by === 'type' ? 'checked' : ''} /> By type</trakki-segment>
        <trakki-segment><input type="radio" trakkiSegment name="group" value="line" ${by === 'line' ? 'checked' : ''} /> By line</trakki-segment>
      </trakki-segmented-control>`
          : ''
      }
    </div>
  </trakki-track-section>`;

const group = (attrs: string, items: string) => `<trakki-track-section ${attrs}>${items}</trakki-track-section>`;

const typeHead = (name: string, count: number, noun: string) => `heading="${name}" count="${count}" countLabel="${noun}"`;
const lineGroup = (line: string, name: string, count: number, items: string) =>
  group(
    `heading="${name}" count="${count}" countLabel="alerts"`,
    `<trakki-line-badge lead line="${line}" decorative /><a action trakkiLink variant="standalone" href="#">Line ${line} page</a>${items}`,
  );

const MAIN = `<trakki-alert line="2" status="major-delays" heading="Trains not stopping at Main Street" meta="Posted 7:30 am · until 10 am">Use Victoria Park or Woodbine instead. Shuttle buses run between them.</trakki-alert>`;
const ST_CLAIR = `<trakki-alert line="1" status="delays" heading="Slow trains near St Clair" meta="Posted 7:10 am · until 9 am">Track work is slowing trains between St Clair and Summerhill. Allow an extra 5 minutes.</trakki-alert>`;
const WEEKEND = `<trakki-alert line="2" status="planned" heading="Sat–Sun: no trains Broadview to Warden" meta="Sat 6 am – Sun close">Shuttle buses run every 5 minutes, stopping at every station.</trakki-alert>`;
const UNION = `<trakki-accessibility-status status="out-of-service" location="Elevator to the Line 1 platform · Union" until="Oct 12" updated="Updated 7:48 am" line="1">Use the elevator at the Front Street entrance.</trakki-accessibility-status>`;
const BLOOR_YONGE = `<trakki-accessibility-status status="out-of-service" location="Elevator to the Line 2 platform · Bloor-Yonge" until="6 pm" updated="Updated 7:48 am" line="2">Use the next step-free station on Line 2.</trakki-accessibility-status>`;

/** The default when the rider has saved lines: what kind of problem. Elevators get their own group. */
export const ByType: Story = {
  render: () => ({
    template: `
      <div data-line="base" style="padding-bottom: var(--trakki-space-48);">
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
      <div data-line="base" style="padding-bottom: var(--trakki-space-48);">
        ${HERO}
        ${SUMMARY}
        ${filters('line')}
        ${lineGroup('1', 'Yonge-University', 2, ST_CLAIR + UNION)}
        ${lineGroup('2', 'Bloor-Danforth', 3, MAIN + BLOOR_YONGE + WEEKEND)}
      </div>`,
  }),
};

/** Nothing on the rider's lines: a calm message, and everything else one tap away. */
export const AllClear: Story = {
  render: () => ({
    template: `
      <div data-line="base" style="padding-bottom: var(--trakki-space-48);">
        ${HERO}
        <trakki-status-summary line="base" status="normal" stretch="Yonge-University and Bloor-Danforth" updated="Updated 7:48 am" />
        ${filters()}
        ${group(
          `heading="No alerts on your lines."`,
          `<p style="margin: 0; font: var(--trakki-font-weight-regular) var(--trakki-font-size-16) / var(--trakki-line-height-24) var(--trakki-font-family-body), system-ui, sans-serif;">Line 4 Sheppard has 1 alert.</p>
           <div><trakki-button variant="secondary">Show all lines</trakki-button></div>`,
        )}
      </div>`,
  }),
};

/** The same screen at phone width (375). */
export const ByTypePhone: Story = { ...ByType, globals: { viewport: { value: 'phone', isRotated: false } } };

/** The same screen at phone width (375). */
export const ByLinePhone: Story = { ...ByLine, globals: { viewport: { value: 'phone', isRotated: false } } };

/** The same screen at phone width (375). */
export const AllClearPhone: Story = { ...AllClear, globals: { viewport: { value: 'phone', isRotated: false } } };
