#!/usr/bin/env node
// Runs every Style Dictionary build from tokens/style-dictionary.config.mjs:
// the light :root, the dark theme, and the contextual line themes. The CLI
// only takes one config, so this runner exists to do all of them in one
// step. Line themes are formatted in memory and concatenated into a single
// themes.css (one selector block per Theme mode).
import { writeFileSync } from 'node:fs';
import StyleDictionary from 'style-dictionary';
import light, { dark, themes } from '../tokens/style-dictionary.config.mjs';

for (const config of [light, dark]) {
  await new StyleDictionary(config).buildAllPlatforms();
}

const blocks = [];
for (const config of themes) {
  const [file] = await new StyleDictionary(config).formatPlatform('css');
  blocks.push(file.output.replace(/^\/\*\*[\s\S]*?\*\/\s*/, '').trim());
}
const out = 'projects/ttc-ds/tokens/themes.css';
writeFileSync(
  out,
  '/**\n * Do not edit directly, this file was auto-generated.\n * Contextual themes: TTC base (default) and one block per subway line.\n * Use data-line="1" … "5" on a section to theme it.\n */\n\n' + blocks.join('\n\n') + '\n',
);
console.log(`✔︎ ${out}`);
