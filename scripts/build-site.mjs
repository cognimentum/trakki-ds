#!/usr/bin/env node
// Builds the whole public site into dist/site:
//
//   /             projects/home-page (static, styled with the token CSS)
//   /app/         the companion app (transit-app)
//   /storybook/   Storybook
//   /404.html     the app again: GitHub Pages serves it for unknown paths,
//                 so a direct link to /app/plan opens the app on that page
//
//   npm run site:build                        → for the /trakki-ds/ address
//   SITE_BASE=/other/ npm run site:build      → for another address
import { spawn } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = process.env.SITE_BASE ?? '/trakki-ds/';
if (!/^\/([\w.-]+\/)*$/.test(base)) throw new Error(`SITE_BASE must start and end with "/", got "${base}"`);

const run = (...args) =>
  new Promise((resolve, reject) => {
    spawn('npx', args, { cwd: root, stdio: 'inherit' }).on('exit', (code) =>
      code === 0 ? resolve() : reject(new Error(`Failed: npx ${args.join(' ')}`)),
    );
  });

// The app imports the library from its build, so the library goes first
await run('ng', 'build', 'trakki-ds');
await Promise.all([
  run('ng', 'build', 'transit-app', '--base-href', `${base}app/`),
  run('ng', 'run', 'trakki-ds:build-storybook'),
]);

const out = path.join(root, 'dist/site');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const copy = (from, to = '') => cpSync(path.join(root, from), path.join(out, to), { recursive: true });

copy('projects/home-page');
copy('dist/trakki-ds/styles', 'styles');
copy('projects/trakki-ds/.storybook/public/favicon.svg', 'favicon.svg');
for (const [family, weight] of [['radio-canada', 400], ['radio-canada', 600], ['radio-canada-big', 700]]) {
  const file = `${family}-latin-${weight}-normal.woff2`;
  copy(`node_modules/@fontsource/${family}/files/${file}`, `fonts/${file}`);
}
copy('dist/transit-app/browser', 'app');
copy('dist/transit-app/browser/index.html', '404.html');
copy('storybook-static', 'storybook');

for (const page of ['index.html', 'app/index.html', 'storybook/index.html', '404.html']) {
  if (!existsSync(path.join(out, page))) throw new Error(`Missing dist/site/${page}`);
}
console.log(`Built the site for ${base} in dist/site`);
