#!/usr/bin/env node
// Runs every Style Dictionary build from tokens/style-dictionary.config.mjs:
// the light :root, the dark theme, the contextual line themes and the
// responsive layout (Phone / Wide → layout.css). The CLI
// only takes one config, so this runner exists to do all of them in one
// step. Line themes are formatted in memory and concatenated into a single
// themes.css (one selector block per Theme mode).
import { writeFileSync } from 'node:fs';
import StyleDictionary from 'style-dictionary';
import light, { dark, themes, layout, WIDE_FROM } from '../tokens/style-dictionary.config.mjs';

for (const config of [light, dark]) {
  await new StyleDictionary(config).buildAllPlatforms();
}

const blocks = [];
for (const config of themes) {
  const [file] = await new StyleDictionary(config).formatPlatform('css');
  blocks.push(file.output.replace(/^\/\*\*[\s\S]*?\*\/\s*/, '').trim());
}
const out = 'projects/trakki-ds/tokens/themes.css';
writeFileSync(
  out,
  '/**\n * Do not edit directly, this file was auto-generated.\n * Contextual themes: TTC base (default) and one block per subway line.\n * Use data-line="1" … "5" on a section to theme it.\n */\n\n' + blocks.join('\n\n') + '\n',
);
console.log(`✔︎ ${out}`);

// Layout: Phone on :root, Wide inside one min-width media query.
const layoutBlocks = [];
for (const config of layout) {
  const [file] = await new StyleDictionary(config).formatPlatform('css');
  layoutBlocks.push(file.output.replace(/^\/\*\*[\s\S]*?\*\/\s*/, '').trim());
}
const indent = (css) => css.split('\n').map((l) => (l ? `  ${l}` : l)).join('\n');
const layoutOut = 'projects/trakki-ds/tokens/layout.css';
writeFileSync(
  layoutOut,
  '/**\n * Do not edit directly, this file was auto-generated.\n * Responsive layout, mobile-first: Phone values on :root, Wide values\n' +
    ` * from ${WIDE_FROM} up.\n */\n\n` +
    layoutBlocks[0] +
    `\n\n@media (min-width: ${WIDE_FROM}) {\n${indent(layoutBlocks[1])}\n}\n`,
);
console.log(`✔︎ ${layoutOut}`);

// The breakpoint for component styles: CSS custom properties can't be used
// in a media query, so components @use this Sass variable instead.
const breakpointOut = 'projects/trakki-ds/tokens/_breakpoints.scss';
writeFileSync(
  breakpointOut,
  `// Do not edit directly, this file was auto-generated (scripts/build-tokens.mjs).\n// Wide layout from here up; phone styles are the default (mobile-first).\n$wide-from: ${WIDE_FROM};\n`,
);
console.log(`✔︎ ${breakpointOut}`);
