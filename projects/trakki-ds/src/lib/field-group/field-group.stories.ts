import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { Checkbox, CheckboxInput, Radio, RadioInput } from '../choice/choice';
import { LineChip, LineChipInput } from '../line-chip/line-chip';
import { FieldGroup } from './field-group';

const meta: Meta = {
  title: 'Components/Field Group',
  component: FieldGroup,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [FieldGroup, Checkbox, CheckboxInput, Radio, RadioInput, LineChip, LineChipInput] })],
  parameters: {
    docs: {
      description: {
        component:
          'One question with several options (Figma: **Field Group** page). Use it when two or more choices share a title. ' +
          'A single checkbox stands alone. `row` is for line chips.',
      },
    },
  },
};
export default meta;
type Story = StoryObj;

const radios = `
  <trakki-radio><input type="radio" trakkiRadio name="sort" checked /> Newest first</trakki-radio>
  <trakki-radio><input type="radio" trakkiRadio name="sort" /> By line</trakki-radio>`;

export const Stacked: Story = {
  render: () => ({ template: `<trakki-field-group label="Sort alerts by">${radios}</trakki-field-group>` }),
};

export const Row: Story = {
  render: () => ({
    template: `
      <trakki-field-group label="My lines" hint="Choose one or more. We save your choice on this device." layout="row">
        <trakki-line-chip line="1" size="compact"><input type="checkbox" trakkiLineChip checked /> Yonge-University</trakki-line-chip>
        <trakki-line-chip line="2" size="compact"><input type="checkbox" trakkiLineChip /> Bloor-Danforth</trakki-line-chip>
        <trakki-line-chip line="4" size="compact"><input type="checkbox" trakkiLineChip /> Sheppard</trakki-line-chip>
        <trakki-line-chip line="5" size="compact"><input type="checkbox" trakkiLineChip /> Eglinton</trakki-line-chip>
      </trakki-field-group>`,
  }),
};

export const WithError: Story = {
  render: () => ({
    template: `
      <trakki-field-group label="Alerts to show" error="Pick at least one.">
        <trakki-checkbox><input type="checkbox" trakkiCheckbox /> Delays</trakki-checkbox>
        <trakki-checkbox><input type="checkbox" trakkiCheckbox /> Planned closures</trakki-checkbox>
      </trakki-field-group>`,
  }),
};
