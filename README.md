# Trakki

A design system inspired by Toronto's transit system, built end to end:
from tokens in Figma, through an automated pipeline, to an Angular
component library documented in Storybook.

A personal exploration of what it takes to build a design system end to
end, from first token to working component, with every decision
documented along the way.

Three drivers shape every decision: a **modern, playful** look — colour
blocks, big type and the route map as a signature shape —
**accessibility first** and **mobile-first**. Riders with access needs
are a main journey, not an edge case: step-free information is never
more than one step away. And riders check on a phone, often on a
platform, so every component and screen is designed for the phone
first.

**See it live:** [home page](https://cognimentum.github.io/trakki-ds/) ·
[components in Storybook](https://cognimentum.github.io/trakki-ds/storybook/?path=/docs/components-hero--docs) ·
[companion app](https://cognimentum.github.io/trakki-ds/app/)

*Not an official TTC product.*

I built it with AI assistance: Claude Code, connected to Figma and
Notion, helped me research options, build the Figma file, write the code
and keep these docs current. I set the direction and made the design
decisions.

![The same Hero component cycling through the TTC base theme and the Line 1 to Line 5 themes: black, yellow, green, blue, purple and orange](docs/images/hero-themes.gif)

*One `Hero` component, six themes — only the `line` attribute changes.*

## What you'll find here

- **Design tokens in Figma**: colour, typography, spacing and radius,
  organised in three layers (raw values → meaning → component).
- **A token pipeline** that turns those Figma variables into CSS
  variables with one command, so design and code can't drift apart.
- **Components designed in Figma and built in Angular**, documented the
  same way in both places, each with its own Accessibility section.
- **A decision log** explaining *why* things are the way they are,
  including the choices I changed my mind about.

## Worth a look

A few decisions that show how the system thinks:

- **Primary buttons are black, not TTC red.** Red is reserved for danger
  and errors, so it only ever means one thing.
- **Corner radius is grouped by family, not by size.** Buttons and
  inputs share one token, cards another, so "make every control square"
  is a single change.
- **Names are decided once, in Figma.** Each Figma variable carries its
  CSS name, and the pipeline uses it as is, so Figma's Dev Mode and the
  code always agree.
- **The palette matches the TTC's official standards:** TTC Red, TTC
  Black (a rich black, not `#000000`) and every subway line colour,
  checked against the TTC's own signage manual.
- **Every line has its own theme.** Content about Line 1 turns yellow,
  Line 2 green, and so on — one set of tokens, six looks, switched with a
  single `data-line` attribute.
- **The visual identity borrows from transit maps:** route lines and
  stations appear on the cover and on every component page — each doc
  page reads like a line, with one station per section.
- **Voice is a foundation too.** One voice for riders and for these docs,
  with the tone changing by situation — calm and direct when your line is
  down, warm when all lines are running.
- **Accessibility first, not just AA.** Elevator outages get their own
  filter and can be pinned first on every page; counts always add up (the
  real TTC site shows 4 outages in one place and 22 in another); colour is
  never the only signal — every status has a label and its own icon.
- **Mobile-first.** Riders check their line on a phone before they
  leave and on the platform. Every screen is designed narrow first, then
  widened.

The full reasoning is in the [decision log](docs/decision-log.md).

## Status

The library, its Figma file and the showcase app are built, in Light mode
with the TTC base theme and Lines 1–5. Now: finishing the design system for
version 1, with every component documented and checked.

The detailed roadmap is in [`docs/project-spec.md`](docs/project-spec.md) §9.

## Try it

You'll need Node.js 22 or later.

```bash
npm install
npm run storybook          # open http://localhost:6006
```

Other useful commands:

```bash
npx ng test trakki-ds --watch=false   # run the component tests
npx ng build trakki-ds                # build the library into dist/trakki-ds
npm run site                          # build and serve the home page, app and Storybook together
npm run tokens:refresh             # rebuild the CSS tokens from the Figma data
npm run tokens:test                # test the token pipeline
npm run icons:build                # regenerate icons after editing icons/icons.json
```

## Where things live

| What | Where |
|---|---|
| Figma file | [Trakki DS on Figma](https://www.figma.com/design/ZxE90SVOH7BjWXhYCtJLG7/Trakki-DS?node-id=428-20) |
| How the system works today | [`docs/project-spec.md`](docs/project-spec.md) |
| What the system promises on accessibility | [`docs/accessibility.md`](docs/accessibility.md) |
| Why each decision was made | [`docs/decision-log.md`](docs/decision-log.md) |
| The design behind a feature | [`docs/designs/`](docs/designs/) |
| Dated audits of the system | [`docs/audits/`](docs/audits/) |
| Getting tokens from Figma into CSS | [`docs/token-pipeline.md`](docs/token-pipeline.md) |
| How the Figma file was built | [`docs/figma-build-notes.md`](docs/figma-build-notes.md) |
| Angular library | [`projects/trakki-ds/`](projects/trakki-ds/) |
| The showcase app | [`projects/transit-app/`](projects/transit-app/) |
| The home page of the public site | [`projects/home-page/`](projects/home-page/) |
| Token source files | [`tokens/`](tokens/) |
| The icon list | [`icons/icons.json`](icons/icons.json) |
| Notes for AI coding agents | [`CLAUDE.md`](CLAUDE.md) |

## How it's built

- **Design:** Figma variables, text styles and components.
- **Tokens:** a sync script plus [Style Dictionary](https://styledictionary.com/)
  turn the Figma variables into CSS custom properties such as
  `--trakki-color-action-primary`. A `data-theme="dark"` attribute switches
  to the dark theme.
- **Code:** an Angular 21 component library (`trakki-ds`). Components are
  styled only with those CSS variables, never with hard-coded values.
- **Icons:** [Phosphor](https://phosphoricons.com) (MIT), curated — only
  the icons the system uses are generated into the library.
- **Docs and tests:** Storybook 10 and Vitest.

## Inspiration

I drew on Helsinki's design system for visual identity, Atlassian's for
how component pages are organised, Carbon's for thoroughness, and NS
(Dutch Railways) Tractie for token naming. My research notes,
reference links and early planning notes are in a private Notion
workspace.

## About

Made by **Carlos Jovel**, Design Engineer ·
[LinkedIn](https://www.linkedin.com/in/carlosjovel/)

---

### Keeping this README up to date

This README summarises [`docs/project-spec.md`](docs/project-spec.md),
which is the source of truth. When you change the project, update this
file in the same change if:

- a roadmap step in the spec (§9) is finished, or the current focus
  changes → update **Status**;
- a tool or framework choice is logged in the decision log → update
  **How it's built**;
- a new top-level doc or folder is added → add it to **Where things live**;
- the Figma file link changes → update it here, in `CLAUDE.md` and in
  the spec, which all repeat it.

If the spec and this README disagree, treat it as a bug and fix both
together. Writing style for all docs: spec §8, "Writing".
