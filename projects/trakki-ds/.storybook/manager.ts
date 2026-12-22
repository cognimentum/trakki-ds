/// <reference types="vite/client" />
import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';
import regular from '@fontsource/radio-canada/files/radio-canada-latin-400-normal.woff2';
import semibold from '@fontsource/radio-canada/files/radio-canada-latin-600-normal.woff2';
import bold from '@fontsource/radio-canada/files/radio-canada-latin-700-normal.woff2';

// Storybook's own frame (sidebar, toolbar, panels) in the Trakki look. It
// can't read the tokens, so the colours below are copies: colour/red/500,
// colour/neutral/900 (TTC black) and colour/white.

// The Trakki logo in the sidebar: the App bar's red station and wordmark,
// exported from Figma (App bar → Brand) with the letters as shapes. Storybook
// follows the reader's light or dark setting, so the logo does too.
const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;

addons.setConfig({
  theme: create({
    base: dark ? 'dark' : 'light',
    brandTitle: 'Trakki',
    brandImage: dark ? './logo-on-dark.svg' : './logo.svg',
    fontBase: '"Radio Canada", system-ui, sans-serif',
  }),
});

const fontFace = (weight: number, url: string) =>
  `@font-face { font-family: 'Radio Canada'; font-weight: ${weight}; font-display: swap; src: url(${url}) format('woff2'); }`;

const style = document.createElement('style');
style.textContent = [
  fontFace(400, regular),
  fontFace(600, semibold),
  fontFace(700, bold),
  // Component icons in Trakki red, story icons in Trakki black (white on
  // dark, like the logo); a selected row keeps its white icon
  `.sidebar-item[data-selected='false'] svg[type='component'] { color: #da251d; }`,
  `.sidebar-item[data-selected='false'] svg[type='story'] { color: ${dark ? '#ffffff' : '#0a0b0c'}; }`,
].join('\n');
document.head.append(style);
