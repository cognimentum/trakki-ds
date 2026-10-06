import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { Segment, SegmentedControl, SegmentInput } from './segmented-control';

const meta: Meta = {
  title: 'Components/Segmented Control',
  component: SegmentedControl,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [SegmentedControl, Segment, SegmentInput] })],
  parameters: {
    docs: {
      description: {
        component:
          'Two to four options side by side, exactly one chosen (Figma: **Segmented Control** page). Changes how the content below is shown — ' +
          'grouping, sorting — never what it is; filters are Line chips. A radio group: each `<ttc-segment>` projects a native radio marked ' +
          '`ttcSegment`, so Tab and the arrow keys work as they do for any radios.',
      },
    },
  },
};
export default meta;
type Story = StoryObj;

/** The grouping switch in All alerts. */
export const GroupBy: Story = {
  render: () => ({
    template: `
      <ttc-segmented-control label="Group by">
        <ttc-segment><input type="radio" ttcSegment name="group" value="type" checked /> By type</ttc-segment>
        <ttc-segment><input type="radio" ttcSegment name="group" value="line" /> By line</ttc-segment>
      </ttc-segmented-control>`,
  }),
};

/** Up to four options. */
export const FourOptions: Story = {
  render: () => ({
    template: `
      <ttc-segmented-control label="Show">
        <ttc-segment><input type="radio" ttcSegment name="show" checked /> Now</ttc-segment>
        <ttc-segment><input type="radio" ttcSegment name="show" /> Today</ttc-segment>
        <ttc-segment><input type="radio" ttcSegment name="show" /> This week</ttc-segment>
        <ttc-segment><input type="radio" ttcSegment name="show" /> Planned</ttc-segment>
      </ttc-segmented-control>`,
  }),
};

/** Hover and focus, forced with the pseudo-states addon; and disabled. */
export const States: Story = {
  parameters: { pseudo: { hover: ['#hover .ttc-segment__row'], focusVisible: ['#focus .ttc-segment__input'] } },
  render: () => ({
    template: `
      <div style="display: grid; gap: 16px; justify-items: start;">
        <ttc-segmented-control id="hover" label="Hover">
          <ttc-segment><input type="radio" ttcSegment name="h" checked /> By type</ttc-segment>
          <ttc-segment><input type="radio" ttcSegment name="h" /> By line</ttc-segment>
        </ttc-segmented-control>
        <ttc-segmented-control id="focus" label="Focus">
          <ttc-segment><input type="radio" ttcSegment name="f" checked /> By type</ttc-segment>
          <ttc-segment><input type="radio" ttcSegment name="f" /> By line</ttc-segment>
        </ttc-segmented-control>
        <ttc-segmented-control label="Disabled">
          <ttc-segment><input type="radio" ttcSegment name="d" checked disabled /> By type</ttc-segment>
          <ttc-segment><input type="radio" ttcSegment name="d" disabled /> By line</ttc-segment>
        </ttc-segmented-control>
      </div>`,
  }),
};
