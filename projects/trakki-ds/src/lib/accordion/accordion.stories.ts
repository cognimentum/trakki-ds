import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { Accordion, AccordionItem } from './accordion';

const meta: Meta = {
  title: 'Components/Accordion',
  component: Accordion,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [Accordion, AccordionItem] })],
  parameters: {
    docs: {
      description: {
        component:
          'Folds information riders need only sometimes (Figma: **Accordion** page). Native `<details>`/`<summary>`, so keyboard, screen ' +
          'readers and find-in-page work with no script. The caret sits in a station that fills with the line colour when the item opens — ' +
          'set `data-line` on a parent. Don’t fold anything a rider must act on.',
      },
    },
  },
};
export default meta;
type Story = StoryObj;

/** More about a station, in its line's theme. */
export const StationInfo: Story = {
  render: () => ({
    template: `
      <div data-line="1" style="max-width: 560px;">
        <trakki-accordion>
          <trakki-accordion-item label="Hours" meta="Open today" open>Open daily, 6 am – 1:30 am. Sundays from 8 am.</trakki-accordion-item>
          <trakki-accordion-item label="Connections" meta="GO Transit · UP Express">Connect to GO Transit and UP Express inside the station.</trakki-accordion-item>
          <trakki-accordion-item label="Fares">Pay with PRESTO, a credit or debit card, or your phone.</trakki-accordion-item>
        </trakki-accordion>
      </div>`,
  }),
};

/** A list where nothing needs action, folded to one line. */
export const AllFine: Story = {
  render: () => ({
    template: `
      <div style="max-width: 560px;">
        <trakki-accordion>
          <trakki-accordion-item label="3 elevators and escalators" meta="All in service">Every elevator and escalator at Union is working.</trakki-accordion-item>
        </trakki-accordion>
      </div>`,
  }),
};

/** One at a time: items sharing a name close the others. */
export const OneAtATime: Story = {
  render: () => ({
    template: `
      <div data-line="2" style="max-width: 560px;">
        <trakki-accordion>
          <trakki-accordion-item label="Hours" name="info" open>Open daily, 6 am – 1:30 am.</trakki-accordion-item>
          <trakki-accordion-item label="Fares" name="info">Pay with PRESTO, a credit or debit card, or your phone.</trakki-accordion-item>
        </trakki-accordion>
      </div>`,
  }),
};

/** Hover and focus, forced with the pseudo-states addon. */
export const States: Story = {
  parameters: { pseudo: { hover: ['.state-hover summary'], focusVisible: ['.state-focus summary'] } },
  render: () => ({
    template: `
      <div style="max-width: 560px; display: grid; gap: 16px;">
        <trakki-accordion class="state-hover"><trakki-accordion-item label="Hover">Panel</trakki-accordion-item></trakki-accordion>
        <trakki-accordion class="state-focus"><trakki-accordion-item label="Focus">Panel</trakki-accordion-item></trakki-accordion>
      </div>`,
  }),
};
