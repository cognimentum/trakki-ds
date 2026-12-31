# Design tokens: the source

These JSON files hold Trakki's design values: colour, type, spacing, radius
and layout. They come from the Figma variables and are the source for the CSS.

```
Figma variables
   ▼  npm run tokens:sync
tokens/                        source, JSON (this folder)
   ▼  npm run tokens:build
projects/trakki-ds/tokens/     result, CSS
```

| File | Holds |
|---|---|
| `primitives.json` | Raw values, such as `colour/yellow/500` |
| `tokens.json`, `tokens.dark.json` | What a colour is for, in Light and Dark (Dark is still a copy of Light) |
| `sizing.json` | Spacing, radius and component sizes |
| `theme.base.json`, `theme.line-1.json` to `theme.line-5.json` | The six looks |
| `layout.phone.json`, `layout.wide.json` | Sizes that change with the screen |
| `style-dictionary.config.mjs` | The build settings, the only file written by hand |

**Don't edit the JSON or the CSS by hand.** The next sync or build replaces
them. Change the value in Figma, then follow the
[token pipeline guide](../docs/token-pipeline.md).

The CSS is inside the library because Angular's packaging tool only ships
files from the library's own folder.
