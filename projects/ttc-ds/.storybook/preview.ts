import { componentWrapperDecorator, type Preview } from '@storybook/angular-vite';
import { setCompodocJson } from '@storybook/addon-docs/angular';
import docJson from '../documentation.json';
// What a consuming app's root styles would import too (from
// ttc-ds/styles/*.css). Storybook reads the library's own source tree.
import '../tokens/variables.css';
import '../tokens/theme-dark.css';
import '../tokens/themes.css';
// Self-hosted fonts. Not bundled with the library — @fontsource/radio-canada
// is an optional peer dependency; components fall back to system-ui.
import '@fontsource/radio-canada/400.css';
import '@fontsource/radio-canada/600.css';
import '@fontsource/radio-canada/700.css';
import '@fontsource/radio-canada-big/700.css';

setCompodocJson(docJson);

const preview: Preview = {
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
    a11y: { test: 'todo' },
  },
};

export default preview;
