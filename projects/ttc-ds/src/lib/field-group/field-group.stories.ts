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
  <ttc-radio><input type="radio" ttcRadio name="sort" checked /> Newest first</ttc-radio>
  <ttc-radio><input type="radio" ttcRadio name="sort" /> By line</ttc-radio>`;

export const Stacked: Story = {
  render: () => ({ template: `<ttc-field-group label="Sort alerts by">${radios}</ttc-field-group>` }),
};

export const Row: Story = {
  render: () => ({
    template: `
      <ttc-field-group label="My lines" hint="Choose one or more. We save your choice on this device." layout="row">
        <ttc-line-chip line="1" size="compact"><input type="checkbox" ttcLineChip checked /> Yonge-University</ttc-line-chip>
        <ttc-line-chip line="2" size="compact"><input type="checkbox" ttcLineChip /> Bloor-Danforth</ttc-line-chip>
        <ttc-line-chip line="4" size="compact"><input type="checkbox" ttcLineChip /> Sheppard</ttc-line-chip>
        <ttc-line-chip line="5" size="compact"><input type="checkbox" ttcLineChip /> Eglinton</ttc-line-chip>
      </ttc-field-group>`,
  }),
};

export const WithError: Story = {
  render: () => ({
    template: `
      <ttc-field-group label="Alerts to show" error="Pick at least one.">
        <ttc-checkbox><input type="checkbox" ttcCheckbox /> Delays</ttc-checkbox>
        <ttc-checkbox><input type="checkbox" ttcCheckbox /> Planned closures</ttc-checkbox>
      </ttc-field-group>`,
  }),
};
