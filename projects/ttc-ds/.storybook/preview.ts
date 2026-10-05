import type { Preview } from '@storybook/angular-vite';
import { setCompodocJson } from '@storybook/addon-docs/angular';
import docJson from '../documentation.json';
// What a consuming app's root styles would import too (from
// ttc-ds/styles/*.css). Storybook reads the library's own source tree.
import '../tokens/variables.css';
import '../tokens/theme-dark.css';
// Self-hosted fonts. Not bundled with the library — @fontsource/radio-canada
// is an optional peer dependency; components fall back to system-ui.
import '@fontsource/radio-canada/400.css';
import '@fontsource/radio-canada/600.css';
import '@fontsource/radio-canada/700.css';
import '@fontsource/radio-canada-big/700.css';

setCompodocJson(docJson);

const preview: Preview = {
  parameters: {
    controls: { matchers: { color: /(background|color)$/i } },
    a11y: { test: 'todo' },
  },
};

export default preview;
