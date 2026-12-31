import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { storybookAngularVitest } from '@storybook/angular-vite/vitest';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

const dirname = path.dirname(fileURLToPath(import.meta.url));
const configDir = path.join(dirname, '.storybook');

/**
 * `npm run a11y:test` — opens every story in a real browser and runs axe on
 * it. A violation fails the run (`a11y.test: 'error'` in preview.ts). The
 * component unit tests are separate: `ng test trakki-ds`.
 */
export default defineConfig({
  root: dirname,
  plugins: [storybookAngularVitest({ tsConfig: path.join(configDir, 'tsconfig.json') }), storybookTest({ configDir })],
  test: {
    name: 'storybook',
    browser: {
      enabled: true,
      headless: true,
      // The Chrome already on the machine, so nothing extra is downloaded.
      // GitHub's Ubuntu runners have it too.
      provider: playwright({ launchOptions: { channel: 'chrome' } }),
      instances: [{ browser: 'chromium' }],
    },
  },
});
