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
        <ttc-accordion>
          <ttc-accordion-item label="Hours" meta="Open today" open>Open daily, 6 am – 1:30 am. Sundays from 8 am.</ttc-accordion-item>
          <ttc-accordion-item label="Connections" meta="GO Transit · UP Express">Connect to GO Transit and UP Express inside the station.</ttc-accordion-item>
          <ttc-accordion-item label="Fares">Pay with PRESTO, a credit or debit card, or your phone.</ttc-accordion-item>
        </ttc-accordion>
      </div>`,
  }),
};

/** A list where nothing needs action, folded to one line. */
export const AllFine: Story = {
  render: () => ({
    template: `
      <div style="max-width: 560px;">
        <ttc-accordion>
          <ttc-accordion-item label="3 elevators and escalators" meta="All in service">Every elevator and escalator at Union is working.</ttc-accordion-item>
        </ttc-accordion>
      </div>`,
  }),
};

/** One at a time: items sharing a name close the others. */
export const OneAtATime: Story = {
  render: () => ({
    template: `
      <div data-line="2" style="max-width: 560px;">
        <ttc-accordion>
          <ttc-accordion-item label="Hours" name="info" open>Open daily, 6 am – 1:30 am.</ttc-accordion-item>
          <ttc-accordion-item label="Fares" name="info">Pay with PRESTO, a credit or debit card, or your phone.</ttc-accordion-item>
        </ttc-accordion>
      </div>`,
  }),
};

/** Hover and focus, forced with the pseudo-states addon. */
export const States: Story = {
  parameters: { pseudo: { hover: ['.state-hover summary'], focusVisible: ['.state-focus summary'] } },
  render: () => ({
    template: `
      <div style="max-width: 560px; display: grid; gap: 16px;">
        <ttc-accordion class="state-hover"><ttc-accordion-item label="Hover">Panel</ttc-accordion-item></ttc-accordion>
        <ttc-accordion class="state-focus"><ttc-accordion-item label="Focus">Panel</ttc-accordion-item></ttc-accordion>
      </div>`,
  }),
};
