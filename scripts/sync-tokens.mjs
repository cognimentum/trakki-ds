#!/usr/bin/env node
// Transforms the raw Figma variable dump (tokens/.figma-raw.json) into the
// DTCG token source files under tokens/. The dump is produced by an agent
// with Figma access (see docs/token-pipeline.md) — the Figma
// Variables REST API needs an Enterprise plan, so there is no unattended
// pull. This script only does the deterministic half: Figma shape -> DTCG.
//
// Output files mirror the Figma collections 1:1:
//   Primitives -> tokens/primitives.json
//   Tokens     -> tokens/tokens.json        (Light mode, the default)
//                 tokens/tokens.dark.json   (Dark mode)
//   Sizing     -> tokens/sizing.json
//   Theme      -> tokens/theme.<mode>.json   (TTC base, line-1 … line-5)
//   Layout     -> tokens/layout.phone.json  (Phone, the default)
//                 tokens/layout.wide.json   (Wide, from the breakpoint up)
//
// Every token keeps its Figma code syntax under
// $extensions["com.figma"].codeSyntax.web, and Style Dictionary names CSS
// variables from it — so the CSS name is decided once, in Figma, and never
// re-derived here (see project-spec §8).
//
// It throws instead of guessing on anything it doesn't recognise: an
// unknown collection or mode, a FLOAT scope with no agreed $type, a
// variable without code syntax, a dangling alias.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const workspaceRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rawPath = path.join(workspaceRoot, 'tokens', '.figma-raw.json');

// collection -> { mode name -> output file }
const OUTPUTS = {
  Primitives: { 'Mode 1': 'primitives.json' },
  Tokens: { Light: 'tokens.json', Dark: 'tokens.dark.json' },
  Sizing: { Default: 'sizing.json' },
  // Contextual themes (project-spec §1): TTC base for network-wide
  // content, one mode per subway line. Built into themes.css.
  Theme: {
    'TTC base': 'theme.base.json',
    'Line 1': 'theme.line-1.json',
    'Line 2': 'theme.line-2.json',
    'Line 3': 'theme.line-3.json',
    'Line 4': 'theme.line-4.json',
    'Line 5': 'theme.line-5.json',
  },
  // Responsive layout (project-spec §1, mobile-first): Phone on :root,
  // Wide inside one min-width media query. Built into layout.css.
  Layout: { Phone: 'layout.phone.json', Wide: 'layout.wide.json' },
};

// FLOAT scopes that mean "a pixel dimension".
const DIMENSION_SCOPES = new Set([
  'CORNER_RADIUS',
  'STROKE_FLOAT',
  'WIDTH_HEIGHT',
  'GAP',
  'FONT_SIZE',
  'LINE_HEIGHT',
  'EFFECT_FLOAT',
]);

export function toPath(name) {
  return name.split('/').map((s) => s.trim().toLowerCase().replace(/\s+/g, '-'));
}

export function cssNameFromCodeSyntax(web, variableName) {
  const match = /^var\((--[a-z0-9-]+)\)$/.exec(web ?? '');
  if (!match) {
    throw new Error(`"${variableName}": missing or malformed WEB code syntax (${web}) — set it in Figma first.`);
  }
  return match[1];
}

export function tokenFor(variable, rawValue) {
  let type;
  if (variable.t === 'COLOR') type = 'color';
  else if (variable.t === 'STRING') {
    if (!variable.s.includes('FONT_FAMILY')) {
      throw new Error(`"${variable.n}": STRING variable without FONT_FAMILY scope has no agreed $type.`);
    }
    type = 'fontFamily';
  } else if (variable.t === 'FLOAT') {
    if (variable.s.includes('FONT_WEIGHT')) type = 'fontWeight';
    else if (variable.s.some((s) => DIMENSION_SCOPES.has(s))) type = 'dimension';
    else throw new Error(`"${variable.n}": FLOAT with scopes [${variable.s}] isn't a known dimension or font-weight.`);
  } else {
    throw new Error(`"${variable.n}": unsupported type ${variable.t}.`);
  }

  let value;
  if (typeof rawValue === 'string' && /^\{.+\}$/.test(rawValue)) {
    value = `{${toPath(rawValue.slice(1, -1)).join('.')}}`;
  } else if (type === 'color') {
    if (!/^#([0-9A-F]{6}|[0-9A-F]{8})$/.test(rawValue)) throw new Error(`"${variable.n}": bad colour ${rawValue}`);
    value = rawValue;
  } else if (type === 'dimension') {
    value = `${rawValue}px`;
  } else {
    value = rawValue; // fontWeight number, fontFamily string
  }

  const token = { $value: value, $type: type };
  // Figma descriptions are free text; curly braces would be read by Style
  // Dictionary as token references ("{hue}-100"), so swap them for ‹ ›.
  if (variable.d) token.$description = variable.d.replace(/\{/g, '‹').replace(/\}/g, '›');
  token.$extensions = { 'com.figma': { codeSyntax: { web: cssNameFromCodeSyntax(variable.w, variable.n) } } };
  return token;
}

function setAtPath(tree, segments, leaf) {
  let node = tree;
  for (const s of segments.slice(0, -1)) node = node[s] ??= {};
  if (segments.at(-1) in node) throw new Error(`Duplicate token path ${segments.join('.')}`);
  node[segments.at(-1)] = leaf;
}

function sortKeysDeep(node) {
  if (typeof node !== 'object' || node === null || '$value' in node) return node;
  const num = (k) => /^\d+$/.test(k);
  const keys = Object.keys(node).sort((a, b) => (num(a) && num(b) ? a - b : a.localeCompare(b)));
  return Object.fromEntries(keys.map((k) => [k, sortKeysDeep(node[k])]));
}

export function transform(raw) {
  const byName = new Map(raw.variables.map((v) => [v.n, v]));
  const files = {};
  for (const collection of raw.collections) {
    const modeFiles = OUTPUTS[collection.name];
    if (!modeFiles) throw new Error(`Unknown collection "${collection.name}" — add it to OUTPUTS.`);
    collection.modes.forEach((mode, modeIndex) => {
      const file = modeFiles[mode];
      if (!file) throw new Error(`Unknown mode "${mode}" in "${collection.name}" — add it to OUTPUTS.`);
      const tree = {};
      for (const v of raw.variables.filter((x) => x.c === collection.name)) {
        const value = v.v[modeIndex];
        if (typeof value === 'string' && /^\{.+\}$/.test(value) && !byName.has(value.slice(1, -1))) {
          throw new Error(`"${v.n}" aliases unknown variable ${value}`);
        }
        setAtPath(tree, toPath(v.n), tokenFor(v, value));
      }
      files[file] = sortKeysDeep(tree);
    });
  }
  return files;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  if (!existsSync(rawPath)) {
    console.error(`Missing ${path.relative(workspaceRoot, rawPath)} — pull variables from Figma first (docs/token-pipeline.md, step 1).`);
    process.exit(1);
  }
  const files = transform(JSON.parse(readFileSync(rawPath, 'utf8')));
  // Everything is transformed before anything is written, so a failure
  // can't leave a half-updated set of token files.
  for (const [file, tree] of Object.entries(files)) {
    writeFileSync(path.join(workspaceRoot, 'tokens', file), JSON.stringify(tree, null, 2) + '\n');
  }
  const count = (t) => ('$value' in t ? 1 : Object.values(t).reduce((n, c) => n + count(c), 0));
  console.log('Synced tokens from Figma:\n' + Object.entries(files).map(([f, t]) => `  ${f}: ${count(t)} tokens`).join('\n'));
}
