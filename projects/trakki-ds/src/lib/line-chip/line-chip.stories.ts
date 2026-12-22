import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { LineChip, LineChipInput } from './line-chip';

const meta: Meta = {
  title: 'Components/Line Chip',
  component: LineChip,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [LineChip, LineChipInput] })],
  parameters: {
    docs: {
      description: {
        component:
          'Pick or filter lines (Figma: **Line Chip** page). Selected fills with the line’s colour, rings the badge and adds a check. ' +
          'Each chip carries its own line’s theme, so a row of chips is a strip of line colours — wayfinding and selection in one. ' +
          'Project a native checkbox (any number) or radio (one) marked `trakkiLineChip`, with the line’s name as content. ' +
          'The one chip that isn’t a line, Step-free, sets `icon` instead of `line`.',
      },
    },
  },
};
export default meta;
type Story = StoryObj;

const LEGEND = 'font: var(--trakki-font-weight-semibold) var(--trakki-font-size-14) / var(--trakki-line-height-20) var(--trakki-font-family-body), system-ui, sans-serif; margin-bottom: var(--trakki-space-gap-s); padding: 0;';
const FIELDSET = 'display: flex; flex-wrap: wrap; gap: var(--trakki-space-gap-s); border: none; margin: 0; padding: 0;';

/** Filter All alerts by line — choose any — plus Step-free (an icon in place of the badge, TTC base theme). */
export const Filter: Story = {
  render: () => ({
    template: `
      <fieldset style="${FIELDSET}">
        <legend style="${LEGEND}">Show alerts for</legend>
        <trakki-line-chip line="1"><input type="checkbox" trakkiLineChip checked /> Yonge-University</trakki-line-chip>
        <trakki-line-chip line="2"><input type="checkbox" trakkiLineChip checked /> Bloor-Danforth</trakki-line-chip>
        <trakki-line-chip line="4"><input type="checkbox" trakkiLineChip /> Sheppard</trakki-line-chip>
        <trakki-line-chip line="5"><input type="checkbox" trakkiLineChip /> Eglinton</trakki-line-chip>
        <trakki-line-chip icon="elevator"><input type="checkbox" trakkiLineChip /> Step-free</trakki-line-chip>
      </fieldset>`,
  }),
};

/** Pick one line — radios. */
export const PickOne: Story = {
  render: () => ({
    template: `
      <fieldset style="${FIELDSET}">
        <legend style="${LEGEND}">Line</legend>
        <trakki-line-chip line="1"><input type="radio" trakkiLineChip name="line" /> Yonge-University</trakki-line-chip>
        <trakki-line-chip line="2"><input type="radio" trakkiLineChip name="line" /> Bloor-Danforth</trakki-line-chip>
        <trakki-line-chip line="4"><input type="radio" trakkiLineChip name="line" checked /> Sheppard</trakki-line-chip>
        <trakki-line-chip line="5"><input type="radio" trakkiLineChip name="line" disabled /> Eglinton</trakki-line-chip>
      </fieldset>`,
  }),
};

/** Every line, selected: the strip of line colours. */
export const AllLines: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 8px;">
        ${[['1', 'Yonge-University'], ['2', 'Bloor-Danforth'], ['3', 'Scarborough'], ['4', 'Sheppard'], ['5', 'Eglinton']]
          .map(([l, n]) => `<trakki-line-chip line="${l}"><input type="checkbox" trakkiLineChip checked /> ${n}</trakki-line-chip>`)
          .join('')}
      </div>`,
  }),
};
