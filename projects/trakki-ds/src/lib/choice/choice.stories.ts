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
          'recognise them instantly. Project a native input (`trakkiCheckbox` / `trakkiRadio`) and the label as content; the whole row is clickable. ' +
          'The playful detail: a selected radio is a station, in the line’s tint — try the Theme toolbar. Focus adds the line colour, as on the Text field.',
      },
    },
  },
};
export default meta;
type Story = StoryObj;

const LEGEND = 'font: var(--trakki-font-weight-semibold) var(--trakki-font-size-14) / var(--trakki-line-height-20) var(--trakki-font-family-body), system-ui, sans-serif; margin-bottom: var(--trakki-space-gap-s); padding: 0;';
const FIELDSET = 'display: grid; gap: var(--trakki-space-gap-s); border: none; margin: 0; padding: 0;';

/** Filter All alerts by line. */
export const Checkboxes: Story = {
  render: () => ({
    template: `
      <fieldset style="${FIELDSET}">
        <legend style="${LEGEND}">Lines</legend>
        <trakki-checkbox><input type="checkbox" trakkiCheckbox checked /> Line 1 Yonge-University</trakki-checkbox>
        <trakki-checkbox><input type="checkbox" trakkiCheckbox checked /> Line 2 Bloor-Danforth</trakki-checkbox>
        <trakki-checkbox><input type="checkbox" trakkiCheckbox /> Line 4 Sheppard</trakki-checkbox>
        <trakki-checkbox><input type="checkbox" trakkiCheckbox disabled /> Line 5 Eglinton (opening soon)</trakki-checkbox>
      </fieldset>`,
  }),
};

/** Choose a sort order — the selected radio is a station. */
export const Radios: Story = {
  render: () => ({
    template: `
      <fieldset style="${FIELDSET}">
        <legend style="${LEGEND}">Sort alerts by</legend>
        <trakki-radio><input type="radio" trakkiRadio name="sort" checked /> Newest first</trakki-radio>
        <trakki-radio><input type="radio" trakkiRadio name="sort" /> Most severe first</trakki-radio>
        <trakki-radio><input type="radio" trakkiRadio name="sort" /> Line order</trakki-radio>
        <trakki-radio><input type="radio" trakkiRadio name="sort" disabled /> Distance (needs your location)</trakki-radio>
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
            <trakki-radio><input type="radio" trakkiRadio name="t${l}" checked /> ${l === 'base' ? 'TTC base' : 'Line ' + l}</trakki-radio>
            <trakki-checkbox><input type="checkbox" trakkiCheckbox checked /> Checked</trakki-checkbox>
          </div>`,
          )
          .join('')}
      </div>`,
  }),
};
