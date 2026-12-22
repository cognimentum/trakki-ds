import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { Button } from '../button/button';
import { AppBar, NavLink } from './app-bar';

const meta: Meta = {
  title: 'Components/App Bar',
  component: AppBar,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [AppBar, NavLink, Button] })],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'The app’s top bar and main navigation, in the TTC base theme (Figma: **App Bar** page). Phone first: the links sit in a tab bar at ' +
          'the bottom, in thumb reach; from the Wide breakpoint (768px) they move into the top bar. One `<nav>`, real anchors; mark the ' +
          'current page with `aria-current="page"` — that shows the station.',
      },
    },
  },
};
export default meta;
type Story = StoryObj;

const BAR = `
  <ttc-app-bar>
    <a brand href="#">Transit</a>
    <a ttcNavLink icon="subway" href="#">My lines</a>
    <a ttcNavLink icon="warning" href="#" aria-current="page">Alerts</a>
    <a ttcNavLink icon="map-pin" href="#">Stations</a>
    <a ttcNavLink icon="path" href="#">Plan</a>
    <ttc-button actions tone="on-colour" variant="secondary">Demo</ttc-button>
  </ttc-app-bar>`;

/** Wide: the links sit in the top bar. */
export const Wide: Story = {
  render: () => ({ template: `<div style="min-height: 240px;">${BAR}</div>` }),
  globals: { viewport: { value: 'wide', isRotated: false } },
};

/** Phone: a tab bar at the bottom, in thumb reach. */
export const Phone: Story = {
  render: () => ({ template: `<div style="min-height: 560px;">${BAR}</div>` }),
  globals: { viewport: { value: 'phone', isRotated: false } },
};
