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
          'grouping, sorting — never what it is; filters are Line chips. A radio group: each `<trakki-segment>` projects a native radio marked ' +
          '`trakkiSegment`, so Tab and the arrow keys work as they do for any radios.',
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
      <trakki-segmented-control label="Group by">
        <trakki-segment><input type="radio" trakkiSegment name="group" value="type" checked /> By type</trakki-segment>
        <trakki-segment><input type="radio" trakkiSegment name="group" value="line" /> By line</trakki-segment>
      </trakki-segmented-control>`,
  }),
};

/** Up to four options. */
export const FourOptions: Story = {
  render: () => ({
    template: `
      <trakki-segmented-control label="Show">
        <trakki-segment><input type="radio" trakkiSegment name="show" checked /> Now</trakki-segment>
        <trakki-segment><input type="radio" trakkiSegment name="show" /> Today</trakki-segment>
        <trakki-segment><input type="radio" trakkiSegment name="show" /> This week</trakki-segment>
        <trakki-segment><input type="radio" trakkiSegment name="show" /> Planned</trakki-segment>
      </trakki-segmented-control>`,
  }),
};

/** Hover and focus, forced with the pseudo-states addon; and disabled. */
export const States: Story = {
  parameters: { pseudo: { hover: ['#hover .trakki-segment__row'], focusVisible: ['#focus .trakki-segment__input'] } },
  render: () => ({
    template: `
      <div style="display: grid; gap: 16px; justify-items: start;">
        <trakki-segmented-control id="hover" label="Hover">
          <trakki-segment><input type="radio" trakkiSegment name="h" checked /> By type</trakki-segment>
          <trakki-segment><input type="radio" trakkiSegment name="h" /> By line</trakki-segment>
        </trakki-segmented-control>
        <trakki-segmented-control id="focus" label="Focus">
          <trakki-segment><input type="radio" trakkiSegment name="f" checked /> By type</trakki-segment>
          <trakki-segment><input type="radio" trakkiSegment name="f" /> By line</trakki-segment>
        </trakki-segmented-control>
        <trakki-segmented-control label="Disabled">
          <trakki-segment><input type="radio" trakkiSegment name="d" checked disabled /> By type</trakki-segment>
          <trakki-segment><input type="radio" trakkiSegment name="d" disabled /> By line</trakki-segment>
        </trakki-segmented-control>
      </div>`,
  }),
};
