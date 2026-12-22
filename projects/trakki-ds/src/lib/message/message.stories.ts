import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { Button } from '../button/button';
import { Loading } from '../loading/loading';
import { Message } from './message';

const meta: Meta = {
  title: 'Components/Message',
  component: Message,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [Message, Loading, Button] })],
  parameters: {
    docs: {
      description: {
        component:
          'A calm block that stands in for content (Figma: **Message** page): an error, a page that’s coming soon, later an empty state. ' +
          'Icon, heading, text, optional actions. Errors are announced (`role="alert"`). Write the point first, then what to do.',
      },
    },
  },
};
export default meta;
type Story = StoryObj;

/** Our failure: honest, with a next step. */
export const Error: Story = {
  render: () => ({
    template: `
      <div style="max-width: 560px;">
        <trakki-message tone="error" heading="We can't load live times right now.">
          Try again in a minute. Planned closures and station information still work.
          <trakki-button actions variant="secondary">Try again</trakki-button>
        </trakki-message>
      </div>`,
  }),
};

/** A page that isn't built yet. */
export const ComingSoon: Story = {
  render: () => ({
    template: `
      <div style="max-width: 560px;">
        <trakki-message heading="My lines is coming soon.">Pick the lines you ride, and see only what affects you.</trakki-message>
      </div>`,
  }),
};

/** Loading: a station travelling along a short track. */
export const LoadingState: Story = {
  name: 'Loading',
  render: () => ({ template: `<trakki-loading label="Loading live times" />` }),
};
