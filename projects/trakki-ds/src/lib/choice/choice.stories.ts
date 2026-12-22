import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { Checkbox, CheckboxInput, Radio, RadioInput } from './choice';

const meta: Meta = {
  title: 'Components/Checkbox & Radio',
  component: Checkbox,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [Checkbox, CheckboxInput, Radio, RadioInput] })],
  parameters: {
    docs: {
      description: {
        component:
          'Checkbox for any number of choices, radio for exactly one (Figma: **Checkbox & Radio** page). Conventional on purpose — people must ' +
          'recognise them instantly. Project a native input (`ttcCheckbox` / `ttcRadio`) and the label as content; the whole row is clickable. ' +
          'The playful detail: a selected radio is a station, in the line’s tint — try the Theme toolbar. Focus adds the line colour, as on the Text field.',
      },
    },
  },
};
export default meta;
type Story = StoryObj;

const LEGEND = 'font: var(--ttc-font-weight-semibold) var(--ttc-font-size-14) / var(--ttc-line-height-20) var(--ttc-font-family-body), system-ui, sans-serif; margin-bottom: var(--ttc-space-gap-s); padding: 0;';
const FIELDSET = 'display: grid; gap: var(--ttc-space-gap-s); border: none; margin: 0; padding: 0;';

/** Filter All alerts by line. */
export const Checkboxes: Story = {
  render: () => ({
    template: `
      <fieldset style="${FIELDSET}">
        <legend style="${LEGEND}">Lines</legend>
        <ttc-checkbox><input type="checkbox" ttcCheckbox checked /> Line 1 Yonge-University</ttc-checkbox>
        <ttc-checkbox><input type="checkbox" ttcCheckbox checked /> Line 2 Bloor-Danforth</ttc-checkbox>
        <ttc-checkbox><input type="checkbox" ttcCheckbox /> Line 4 Sheppard</ttc-checkbox>
        <ttc-checkbox><input type="checkbox" ttcCheckbox disabled /> Line 5 Eglinton (opening soon)</ttc-checkbox>
      </fieldset>`,
  }),
};

/** Choose a sort order — the selected radio is a station. */
export const Radios: Story = {
  render: () => ({
    template: `
      <fieldset style="${FIELDSET}">
        <legend style="${LEGEND}">Sort alerts by</legend>
        <ttc-radio><input type="radio" ttcRadio name="sort" checked /> Newest first</ttc-radio>
        <ttc-radio><input type="radio" ttcRadio name="sort" /> Most severe first</ttc-radio>
        <ttc-radio><input type="radio" ttcRadio name="sort" /> Line order</ttc-radio>
        <ttc-radio><input type="radio" ttcRadio name="sort" disabled /> Distance (needs your location)</ttc-radio>
      </fieldset>`,
  }),
};

/** The station's centre takes each line's tint. */
export const Themes: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 32px;">
        ${['base', '1', '2', '3', '4', '5']
          .map(
            (l) => `
          <div data-line="${l}" style="display: grid; gap: 8px;">
            <ttc-radio><input type="radio" ttcRadio name="t${l}" checked /> ${l === 'base' ? 'TTC base' : 'Line ' + l}</ttc-radio>
            <ttc-checkbox><input type="checkbox" ttcCheckbox checked /> Checked</ttc-checkbox>
          </div>`,
          )
          .join('')}
      </div>`,
  }),
};
