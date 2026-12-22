import type { StorybookConfig } from '@storybook/angular-vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dirname = path.dirname(fileURLToPath(import.meta.url));
// node_modules lives at the workspace root, two levels above this library
// project. Vite's dev server otherwise refuses (403) font files that
// resolve outside its detected project root.
const workspaceRoot = path.resolve(dirname, '../../../');

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|mdx)'],
  // The logo and the browser tab icon
  staticDirs: ['./public'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', 'storybook-addon-pseudo-states'],
  framework: {
    name: '@storybook/angular-vite',
    options: {
      compodoc: true,
      compodocArgs: ['-e', 'json', '-d', 'projects/trakki-ds'],
    },
  },
  async viteFinal(viteConfig) {
    viteConfig.server = viteConfig.server ?? {};
    viteConfig.server.fs = viteConfig.server.fs ?? {};
    viteConfig.server.fs.allow = [...(viteConfig.server.fs.allow ?? []), workspaceRoot];
    return viteConfig;
  },
};
export default config;
