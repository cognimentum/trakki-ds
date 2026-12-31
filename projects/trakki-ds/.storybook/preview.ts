import { componentWrapperDecorator, type Preview } from '@storybook/angular-vite';
import { applyForcedStates, nameRoot } from './forced-states';
import { storySource } from './story-source';
// What a consuming app's root styles would import too (from
// trakki-ds/styles/*.css). Storybook reads the library's own source tree.
import '../tokens/variables.css';
import '../tokens/theme-dark.css';
import '../tokens/themes.css';
import '../tokens/layout.css';
// Self-hosted fonts. Not bundled with the library — @fontsource/radio-canada
// is an optional peer dependency; components fall back to system-ui.
import '@fontsource/radio-canada/400.css';
import '@fontsource/radio-canada/600.css';
import '@fontsource/radio-canada/700.css';
import '@fontsource/radio-canada-big/700.css';

const preview: Preview = {
  beforeEach: nameRoot,
  afterEach: applyForcedStates,
  // Contextual line themes (project-spec §1): the toolbar sets data-line on
  // a wrapper, exactly how an app would theme a section.
  globalTypes: {
    line: {
      description: 'Line theme',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: [
          { value: 'base', title: 'TTC base' },
          { value: '1', title: 'Line 1 — Yonge–University' },
          { value: '2', title: 'Line 2 — Bloor–Danforth' },
          { value: '3', title: 'Line 3 — Scarborough' },
          { value: '4', title: 'Line 4 — Sheppard' },
          { value: '5', title: 'Line 5 — Eglinton' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { line: 'base' },
  decorators: [
    componentWrapperDecorator(
      (story) => `<div [attr.data-line]="line">${story}</div>`,
      ({ globals }) => ({ line: globals['line'] ?? 'base' }),
    ),
  ],
  parameters: {
    controls: { matchers: { color: /(background|color)$/i } },
    docs: { source: { transform: storySource } },
    // Mobile-first (project-spec §1): design at 375, check reflow at 320
    // (WCAG 1.4.10); Wide starts at 768 (layout.css).
    viewport: {
      options: {
        reflow: { name: 'Reflow — 320', styles: { width: '320px', height: '640px' }, type: 'mobile' },
        phone: { name: 'Phone — 375', styles: { width: '375px', height: '812px' }, type: 'mobile' },
        wide: { name: 'Wide — 1280', styles: { width: '1280px', height: '900px' }, type: 'desktop' },
      },
    },
    // A violation fails `npm run a11y:test`.
    a11y: { test: 'error' },
  },
};

export default preview;
