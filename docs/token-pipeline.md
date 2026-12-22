# Token pipeline: Figma → CSS

How design tokens get from the Figma file into the Angular library. Run
this whenever variables change in Figma.

```
Figma variables
   │  1. Pull       (agent with Figma access → tokens/.figma-raw.json)
   ▼
tokens/.figma-raw.json
   │  2. Sync       npm run tokens:sync   (scripts/sync-tokens.mjs)
   ▼
tokens/primitives.json · tokens.json · tokens.dark.json · sizing.json · theme.*.json · layout.*.json
   │  3. Build      npm run tokens:build  (Style Dictionary)
   ▼
projects/trakki-ds/tokens/variables.css · theme-dark.css
   │  4. Use        components reference var(--trakki-…)
   ▼
Angular components · Storybook
```

Steps 2 and 3 run together with `npm run tokens:refresh`.

## Before you start

- In Figma, every variable must have a **WEB code syntax**
  (`var(--trakki-…)`). The sync step refuses variables without one. The
  naming rule is in [`project-spec.md`](project-spec.md) §8.
- Figma file: `ZxE90SVOH7BjWXhYCtJLG7` (link in the README).

## 1. Pull from Figma

**Why it's manual:** Figma's Variables REST API needs an Enterprise
plan, so there's no script that can fetch variables unattended. Instead
an AI agent with the Figma MCP connection (e.g. Claude Code) runs a
read-only script inside the file.

**Ask the agent:** *"Pull the token variables from Figma into
`tokens/.figma-raw.json` following `docs/token-pipeline.md`, then run
`npm run tokens:refresh`."*

What the agent does:

1. Runs the script below with `use_figma` **twice** — Figma truncates
   responses at 20KB — once with `['Primitives']`, once with
   `['Tokens', 'Sizing', 'Theme', 'Layout']`.
2. Merges both results into `tokens/.figma-raw.json` as
   `{ "collections": [...], "variables": [...] }`.

```js
const COLLECTIONS = ['Primitives']; // second run: ['Tokens', 'Sizing', 'Theme', 'Layout']
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const all = await figma.variables.getLocalVariablesAsync();
const byId = new Map(all.map(v => [v.id, v]));
const hex = c => '#' + [c.r, c.g, c.b, ...(Math.abs(c.a - 1) > 1e-6 ? [c.a] : [])]
  .map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
const val = (v, x) => (x && x.type === 'VARIABLE_ALIAS') ? `{${byId.get(x.id).name}}`
  : v.resolvedType === 'COLOR' ? hex(x) : v.resolvedType === 'FLOAT' ? Math.round(x * 1000) / 1000 : x;
const out = { collections: [], variables: [] };
for (const c of cols.filter(c => COLLECTIONS.includes(c.name))) {
  out.collections.push({ name: c.name, modes: c.modes.map(m => m.name) });
  for (const id of c.variableIds) { const v = byId.get(id);
    const o = { n: v.name, c: c.name, t: v.resolvedType, v: c.modes.map(m => val(v, v.valuesByMode[m.modeId])), s: v.scopes, w: v.codeSyntax.WEB };
    if (v.description) o.d = v.description;
    out.variables.push(o); }
}
return out;
```

Each variable in the dump: `n` name, `c` collection, `t` type, `v` one
value per mode (hex colour, number, string, or `{alias/name}`), `s`
scopes, `w` WEB code syntax, `d` description.

`tokens/.figma-raw.json` is gitignored — it's an intermediate file. The
generated `tokens/*.json` are committed.

## 2. Sync — `npm run tokens:sync`

`scripts/sync-tokens.mjs` turns the dump into
[DTCG](https://tr.designtokens.org/format/) token files, one per Figma
collection and mode:

| Figma collection / mode | File |
|---|---|
| Primitives | `tokens/primitives.json` |
| Tokens / Light | `tokens/tokens.json` |
| Tokens / Dark | `tokens/tokens.dark.json` |
| Sizing | `tokens/sizing.json` |
| Theme / TTC base, Line 1 … Line 5 | `tokens/theme.base.json`, `theme.line-1.json` … `theme.line-5.json` |
| Layout / Phone, Wide | `tokens/layout.phone.json`, `tokens/layout.wide.json` |

`Icon colour` is **not pulled**: it's Figma's stand-in for CSS
`currentColor` (icons in code take the text colour), so there is nothing
to build.

Aliases stay as references (`{colour.neutral.900}`), and each token
keeps its description and Figma code syntax. Curly braces inside a
description are swapped for `‹ ›`, because Style Dictionary would read
`{…}` as a reference.

**It stops instead of guessing** when it finds a new collection or mode,
a number variable whose scope it doesn't know, a variable without code
syntax, or an alias to a missing variable. The error says what to add —
usually a line in the script's `OUTPUTS` or `DIMENSION_SCOPES`.

Tests: `npm run tokens:test`.

## 3. Build — `npm run tokens:build`

`scripts/build-tokens.mjs` runs Style Dictionary
(`tokens/style-dictionary.config.mjs`) twice:

- `variables.css` — `:root` with primitives, Light semantics and sizing
- `theme-dark.css` — `[data-theme='dark']` with the Dark semantics only
- `themes.css` — the contextual line themes: TTC base on `:root` (and
  `[data-line='base']`), then `[data-line='1']` … `[data-line='5']`. Built
  in memory per Theme mode and concatenated by `scripts/build-tokens.mjs`
- `layout.css` — the responsive layout, mobile-first: Phone values on
  `:root`, Wide values inside `@media (min-width: 768px)`. The breakpoint
  lives in `tokens/style-dictionary.config.mjs` (`WIDE_FROM`), because CSS
  custom properties can't be used inside a media query
- `_breakpoints.scss` — the same breakpoint as a Sass variable
  (`$wide-from`), for component styles and consumers' media queries;
  shipped as `trakki-ds/styles/_breakpoints.scss`

CSS variable names come straight from each variable's Figma code syntax,
so Dev Mode and the CSS always match. Dimensions are emitted in px, and
semi-transparent colours as `rgba()`.

Both files are build output inside the library
(`projects/trakki-ds/tokens/`), because ng-packagr only ships files from
within the library folder. They're published as
`trakki-ds/styles/variables.css`, `theme-dark.css`, `themes.css` and
`layout.css`.

## 4. Check and commit

```bash
npm run tokens:refresh
git diff tokens/ projects/trakki-ds/tokens/   # review what changed
npx ng test trakki-ds --watch=false
npm run storybook                          # eyeball the components
```

Commit the generated `tokens/*.json` and `projects/trakki-ds/tokens/*.css`
together with any component changes.

## Using the tokens in an app

Import the stylesheets once, globally — components never import them:

```css
@import 'trakki-ds/styles/variables.css';
@import 'trakki-ds/styles/theme-dark.css'; /* optional: enables data-theme="dark" */
@import 'trakki-ds/styles/themes.css';     /* line themes: data-line="1" … "5" */
@import 'trakki-ds/styles/layout.css';     /* phone first, Wide from 768px */
```

Fonts are an optional peer dependency (`@fontsource/radio-canada`);
without them components fall back to `system-ui`.
