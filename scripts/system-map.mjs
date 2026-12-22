// System map — generates docs/system-map.md from the code, so it can't drift.
//
//   npm run system-map            write docs/system-map.md
//   node scripts/system-map.mjs --check   exit 1 if the file is out of date
//
// It reads every component and directive in projects/trakki-ds/src/lib:
// its selector, the components it imports (built from), the patterns and
// components that use it, and the tokens its styles use. Tokens used by
// two or more components are listed with every consumer — the list to
// check before splitting or changing a shared token.

import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const LIB = join(root, 'projects/trakki-ds/src/lib');
const TOKENS = join(root, 'tokens');
const OUT = join(root, 'docs/system-map.md');

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));

// CSS variable → Figma token name, from the generated token files
const figmaName = new Map();
const collectTokens = (node, path) => {
  if (node && typeof node === 'object') {
    const web = node.$extensions?.['com.figma']?.codeSyntax?.web;
    if (web) figmaName.set(web, path.join('/'));
    for (const [k, v] of Object.entries(node)) if (!k.startsWith('$')) collectTokens(v, [...path, k]);
  }
};
for (const f of readdirSync(TOKENS).filter((f) => f.endsWith('.json'))) collectTokens(JSON.parse(readFileSync(join(TOKENS, f), 'utf8')), []);

// Components and directives
const units = [];
// The JSDoc before the decorator may name components it holds through
// projection (<ng-content>), which imports can't show: ` * @contains LineStatus`.
const decorator = /(\/\*\*(?:(?!\*\/)[\s\S])*\*\/)?\s*@(Component|Directive)\(\{([\s\S]*?)\n\}\)\s*export class (\w+)/g;
for (const file of walk(LIB).filter((f) => f.endsWith('.ts') && !/\.(spec|stories)\.ts$|generated/.test(f))) {
  const src = readFileSync(file, 'utf8');
  for (const m of src.matchAll(decorator)) {
    const [, jsdoc = '', kind, body, name] = m;
    const contains = [...jsdoc.matchAll(/@contains\s+([\w, ]+)/g)].flatMap((c) => c[1].split(',').map((s) => s.trim())).filter(Boolean);
    const selector = /selector:\s*'([^']+)'/.exec(body)?.[1] ?? '';
    const imports = (/imports:\s*\[([^\]]*)\]/.exec(body)?.[1] ?? '').split(',').map((s) => s.trim()).filter(Boolean);
    const styleUrl = /styleUrl:\s*'([^']+)'/.exec(body)?.[1];
    const scss = styleUrl ? readFileSync(join(dirname(file), styleUrl), 'utf8') : '';
    const tokens = [...new Set([...scss.matchAll(/var\((--trakki-[a-z0-9-]+)\)/g)].map((t) => t[1]))].sort();
    units.push({ kind, name, selector, imports: [...imports, ...contains], contains, tokens, folder: basename(dirname(file)) });
  }
}
units.sort((a, b) => a.name.localeCompare(b.name));
const byName = new Map(units.map((u) => [u.name, u]));

// Patterns: stories under lib/patterns
const patterns = walk(join(LIB, 'patterns'))
  .filter((f) => f.endsWith('.stories.ts'))
  .map((f) => {
    const src = readFileSync(f, 'utf8');
    const title = /title:\s*'([^']+)'/.exec(src)?.[1] ?? basename(f);
    const uses = (/imports:\s*\[([^\]]*)\]/.exec(src)?.[1] ?? '').split(',').map((s) => s.trim()).filter((n) => byName.has(n));
    return { title, uses };
  });

const usedBy = new Map(units.map((u) => [u.name, []]));
for (const u of units) for (const i of u.imports) if (usedBy.has(i)) usedBy.get(i).push(u.name);
for (const p of patterns) for (const i of p.uses) usedBy.get(i).push(`*${p.title}*`);

// Tokens used by two or more components
const consumers = new Map();
for (const u of units) for (const t of u.tokens) consumers.set(t, [...(consumers.get(t) ?? []), u.name]);
const shared = [...consumers].filter(([, us]) => us.length >= 2).sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));
const EVERYWHERE = 5;
const wide = shared.filter(([, us]) => us.length >= EVERYWHERE);
const narrow = shared.filter(([, us]) => us.length < EVERYWHERE);
const tokenCells = (css) => `\`${figmaName.get(css) ?? '?'}\` | \`${css}\``;

const components = units.filter((u) => u.kind === 'Component');
const directives = units.filter((u) => u.kind === 'Directive');
// CheckboxInput pairs with Checkbox; fall back to the components in the same folder
const pairsWith = (d) => (byName.has(d.name.replace(/Input$/, '')) ? d.name.replace(/Input$/, '') : components.filter((c) => c.folder === d.folder).map((c) => c.name).join(', '));

const lines = [
  '# System map',
  '',
  '> **Generated — do not edit.** Run `npm run system-map` after changing a component; `npm run tokens:test` fails while this file is out of date. Source: `scripts/system-map.mjs`.',
  '',
  'What is connected to what, right now. *Why* it is that way lives in the [decision log](decision-log.md); how to use one component lives on its Figma doc page and in Storybook.',
  '',
  '## Components',
  '',
  '| Component | Selector | Built from | Used by |',
  '|---|---|---|---|',
  ...components.map((u) => `| ${u.name} | \`${u.selector}\` | ${u.imports.filter((i) => byName.has(i)).map((i) => (u.contains.includes(i) ? `${i} (projected)` : i)).join(', ') || '—'} | ${usedBy.get(u.name).join(', ') || '—'} |`),
  '',
  '## Directives',
  '',
  '| Directive | Selector | Pairs with |',
  '|---|---|---|',
  ...directives.map((d) => `| ${d.name} | \`${d.selector}\` | ${pairsWith(d) || '—'} |`),
  '',
  '## Patterns',
  '',
  '| Pattern | Built from |',
  '|---|---|',
  ...patterns.map((p) => `| ${p.title} | ${p.uses.join(', ')} |`),
  '',
  '## Shared tokens',
  '',
  `Tokens used by two or more components. Before splitting or changing one, check every consumer. To split, add a component token that aliases the shared one first, then change it.`,
  '',
  `### Shared by a few (2–${EVERYWHERE - 1} components)`,
  '',
  '| Token | CSS variable | Used by |',
  '|---|---|---|',
  ...narrow.map(([t, us]) => `| ${tokenCells(t)} | ${us.join(', ')} |`),
  '',
  `### Used widely (${EVERYWHERE}+ components)`,
  '',
  'Foundations most components rely on — a change here moves the whole system.',
  '',
  '| Token | CSS variable | Components |',
  '|---|---|---|',
  ...wide.map(([t, us]) => `| ${tokenCells(t)} | ${us.length} |`),
  '',
];
const out = lines.join('\n');

if (process.argv.includes('--check')) {
  const current = existsSync(OUT) ? readFileSync(OUT, 'utf8') : '';
  if (current !== out) {
    console.error('docs/system-map.md is out of date — run `npm run system-map`.');
    process.exit(1);
  }
  console.log('docs/system-map.md is up to date.');
} else {
  writeFileSync(OUT, out);
  console.log(`Wrote docs/system-map.md — ${components.length} components, ${directives.length} directives, ${patterns.length} patterns, ${shared.length} shared tokens.`);
}

export { out };
