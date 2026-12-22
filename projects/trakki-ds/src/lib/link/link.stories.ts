import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { Link } from './link';

const meta: Meta = {
  title: 'Components/Link',
  component: Link,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [Link] })],
  parameters: {
    docs: {
      description: {
        component:
          'Takes the rider somewhere (Figma: **Link** page). Body text colour with an underline — the underline, not the colour, says “link”. ' +
          'Put `ttcLink` on a real `<a href>`. `variant="standalone"` adds SemiBold and an arrow that slides on hover; `tone="on-colour"` is ' +
          'for a Hero or a line block. Use a Button to do something.',
      },
    },
  },
};
export default meta;
type Story = StoryObj;

const BODY = 'margin: 0; font: var(--ttc-font-weight-regular) var(--ttc-font-size-16) / var(--ttc-line-height-24) var(--ttc-font-family-body), system-ui, sans-serif;';

/** Inline, in rider copy: it takes the surrounding text's size and weight. */
export const Inline: Story = {
  render: () => ({
    template: `<p style="${BODY}">Elevator out of service at Union. <a ttcLink href="#">Plan a step-free route</a></p>`,
  }),
};

/** Standalone: “go somewhere”, with an arrow that slides on hover. */
export const Standalone: Story = {
  render: () => ({ template: `<a ttcLink variant="standalone" href="#">Line 1 page</a>` }),
};

/** On a line block or a Hero. */
export const OnColour: Story = {
  render: () => ({
    template: `
      <div data-line="2" style="display: flex; gap: var(--ttc-space-gap-xl); padding: var(--ttc-space-inset-m) var(--ttc-space-inset-l); background: var(--ttc-theme-block);">
        <a ttcLink variant="standalone" tone="on-colour" href="#">All alerts</a>
        <a ttcLink variant="standalone" tone="on-colour" href="#">Station list</a>
      </div>`,
  }),
};

/** Hover and focus, forced with the pseudo-states addon. */
export const States: Story = {
  parameters: { pseudo: { hover: ['.state-hover a'], focusVisible: ['.state-focus a'] } },
  render: () => ({
    template: `
      <div style="display: grid; gap: 16px; justify-items: start;">
        <span class="state-hover"><a ttcLink variant="standalone" href="#">Hover</a></span>
        <span class="state-focus"><a ttcLink variant="standalone" href="#">Focus</a></span>
      </div>`,
  }),
};
