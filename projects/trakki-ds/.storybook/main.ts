import type { StorybookConfig } from '@storybook/angular-vite';
import type { StoryDocsProvider } from 'storybook/internal/types';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { markIncomplete } from './story-source.ts';

const dirname = path.dirname(fileURLToPath(import.meta.url));
// node_modules lives at the workspace root, two levels above this library
// project. Vite's dev server otherwise refuses (403) font files that
// resolve outside its detected project root.
const workspaceRoot = path.resolve(dirname, '../../../');

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|mdx)'],
  // The logo and the browser tab icon
  staticDirs: ['./public'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-vitest', 'storybook-addon-pseudo-states'],
  framework: '@storybook/angular-vite',
  // Step 1 of the docs' code examples: see story-source.ts.
  // (The cast: Storybook's type for this key describes the inner function only.)
  experimental_storyDocsProvider: (async (next: StoryDocsProvider): Promise<StoryDocsProvider> => async (input) => {
    const docs = await next(input);
    Object.values(docs?.stories ?? {}).forEach(markIncomplete);
    return docs;
  }) as unknown as StorybookConfig['experimental_storyDocsProvider'],
  async viteFinal(viteConfig) {
    viteConfig.server = viteConfig.server ?? {};
    viteConfig.server.fs = viteConfig.server.fs ?? {};
    viteConfig.server.fs.allow = [...(viteConfig.server.fs.allow ?? []), workspaceRoot];
    return viteConfig;
  },
};
export default config;
