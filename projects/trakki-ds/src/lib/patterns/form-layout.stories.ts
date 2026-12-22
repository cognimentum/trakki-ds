import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { Button } from '../button/button';
import { Checkbox, CheckboxInput } from '../choice/choice';
import { Combobox } from '../combobox/combobox';
import { FieldGroup } from '../field-group/field-group';
import { LineChip, LineChipInput } from '../line-chip/line-chip';

const meta: Meta = {
  title: 'Patterns/Form layout',
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [Button, Checkbox, CheckboxInput, Combobox, FieldGroup, LineChip, LineChipInput] })],
  parameters: {
    docs: {
      description: {
        component: [
          '- **Order:** heading, fields in the rider’s order, options that change the answer, one main button.',
          '- **Columns:** one, 480px at most.',
          '- **Spacing:** `gap/m` between fields, `gap/xl` between sections.',
          '- **Grouping:** one question with several options gets a Field group. A single checkbox stands alone.',
          '- **Main button:** full width, last, never disabled.',
          '- **Errors:** next to what’s wrong. No error summary.',
          '- **After an error:** focus moves to the first field with a problem.',
          '- **Saved at once:** choices that save on change need no button.',
        ].join('\n'),
      },
    },
  },
};
export default meta;
type Story = StoryObj;

const FORM = 'display: flex; flex-direction: column; gap: var(--trakki-space-gap-m); max-width: 480px;';
// Heading/L
const HEADING = 'margin: 0; font: 700 var(--trakki-font-size-32) / var(--trakki-line-height-40) var(--trakki-font-family-heading), system-ui, sans-serif;';
const stations = [
  { id: 'dufferin', label: 'Dufferin', lines: ['2'], note: 'Line 2 Bloor-Danforth' },
  { id: 'union', label: 'Union', lines: ['1'], note: 'Line 1 Yonge-University' },
];

export const PlanATrip: Story = {
  render: () => ({
    props: { stations },
    template: `
      <form style="${FORM}">
        <h1 style="${HEADING}">Plan a trip</h1>
        <trakki-combobox label="From" placeholder="Search stations" [options]="stations" />
        <trakki-combobox label="To" placeholder="Search stations" [options]="stations" />
        <trakki-checkbox><input type="checkbox" trakkiCheckbox /> I need a step-free route</trakki-checkbox>
        <trakki-button size="large">Plan trip</trakki-button>
      </form>`,
    styles: [`::ng-deep trakki-button button { width: 100%; }`],
  }),
};

export const PickYourLines: Story = {
  render: () => ({
    template: `
      <div style="${FORM}">
        <h1 style="${HEADING}">Your lines</h1>
        <trakki-field-group label="My lines" hint="Choose one or more. We save your choice on this device." layout="row">
          <trakki-line-chip line="1" size="compact"><input type="checkbox" trakkiLineChip /> Yonge-University</trakki-line-chip>
          <trakki-line-chip line="2" size="compact"><input type="checkbox" trakkiLineChip /> Bloor-Danforth</trakki-line-chip>
        </trakki-field-group>
        <trakki-checkbox><input type="checkbox" trakkiCheckbox /> I need step-free routes</trakki-checkbox>
      </div>`,
  }),
};
