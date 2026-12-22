import type { Meta, StoryObj } from '@storybook/angular-vite';
import { RouteTrack } from './route-track';

const meta: Meta<RouteTrack> = {
  title: 'Foundations/Route Track',
  component: RouteTrack,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'The system’s motif (Figma: **Route Track**, under Foundations): the line’s track in a 48px column with an optional station. ' +
          'Decorative and hidden from assistive tech. In a 48px column with a 64px right gutter it lines up with the Hero’s track, ' +
          'so stacked rows continue it. Colours follow the Theme (`data-line`).',
      },
    },
  },
  args: { station: true },
  render: (args) => ({
    props: args,
    template: `<div data-line="2" style="display: flex; height: 120px;"><trakki-route-track [station]="station" /></div>`,
  }),
};
export default meta;
type Story = StoryObj<RouteTrack>;

export const Playground: Story = {};
