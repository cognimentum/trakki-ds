# trakki-ds

The Angular component library of [Trakki](../../README.md), a design system
inspired by Toronto's transit system. Not an official TTC product.

It isn't published to npm. The showcase app in this workspace imports it
from its build.

## Use it

1. Build the library from the repo root:

   ```bash
   npm install
   npx ng build trakki-ds
   ```

2. Load the token CSS and the fonts once, in the `styles` list of
   `angular.json`:

   ```json
   "styles": [
     "dist/trakki-ds/styles/variables.css",
     "dist/trakki-ds/styles/themes.css",
     "dist/trakki-ds/styles/layout.css",
     "@fontsource/radio-canada/400.css",
     "@fontsource/radio-canada/600.css",
     "@fontsource/radio-canada/700.css",
     "@fontsource/radio-canada-big/700.css"
   ]
   ```

3. Import a component and use it:

   ```ts
   import { Component } from '@angular/core';
   import { Button } from 'trakki-ds';

   @Component({
     selector: 'app-example',
     imports: [Button],
     template: `<trakki-button variant="primary">Plan trip</trakki-button>`,
   })
   export class Example {}
   ```

## Work on it

Run these from the repo root:

```bash
npm run storybook                     # every component, on port 6006
npx ng test trakki-ds --watch=false   # component tests
npm run a11y:test                     # axe on every story
```

Each component has its own folder in `src/lib/`, with its code, styles, tests
and stories. Components use only `var(--trakki-…)` tokens. The files in
`tokens/` are generated: see
[`docs/token-pipeline.md`](../../docs/token-pipeline.md).
