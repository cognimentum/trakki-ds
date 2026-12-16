# TTC-Inspired Design System

A design system inspired by Toronto's transit system, built end to end:
from tokens in Figma, through an automated pipeline, to an Angular
component library documented in Storybook.

A portfolio piece by **Carlos Jovel**: a personal exploration of what
it takes to build a design system end to end, from first token to
working component, with every decision documented along the way.

Three drivers shape every decision: a **modern, playful** look — colour
blocks, big type and the route map as a signature shape —
**accessibility first** and **mobile-first**. Riders with access needs
are a main journey, not an edge case: step-free information is never
more than one step away. And riders check on a phone, often on a
platform, so every component and screen is designed for the phone
first.

*Not an official TTC product. "TTC-Inspired Design System" is a working
title.*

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

| Area | Where it stands |
|---|---|
| Colour tokens | Done (Light mode) |
| Typography, spacing, radius | Done: tokens, text styles and specimen pages |
| Token pipeline (Figma → CSS) | Done, with tests |
| Button | Done in Figma and Angular (three sizes, plus an on-colour tone), with Storybook and tests |
| Hero | Done in Figma and Angular: the bold page hero, in all six themes |
| Line Badge | Done in Figma and Angular: round line bullets and rectangular route numbers |
| Status Pill | Done in Figma and Angular: five service statuses, each with its own icon, so colour is never the only signal |
| Line Status Board | Done in Figma and Angular: "is my line OK?" at a glance — every line (or every station on one line) with its status in words and when it was last updated |
| Alert | Done in Figma and Angular: service alerts with a status pill for severity — a calm card for lists, a bold line-colour block, or plain text beside the route track on a line page |
| Accessibility Status | Done in Figma and Angular: one elevator or escalator — where, whether it works, what to do instead and until when |
| Segmented Control | Done in Figma and Angular: two to four options side by side, one chosen — how All alerts switches between grouping by type and by line |
| Link | Done in Figma and Angular: body text colour with an underline, inline or standalone with an arrow that slides on hover |
| Accordion | Done in Figma and Angular: folds hours, connections or a list that's all fine; the caret sits in a station that fills with the line colour when open |
| Card | Done in Figma and Angular: one thing riders pick between, like an entrance — a heading and short details (step-free, hours, where); a top edge in the line's colour |
| Track Section | Done in Figma and Angular: one section of a page on the route track — heading, content, and a station; every screen is built from it, so the track runs straight down from the Hero |
| Mobile-ready screens | Done: phone first — layout tokens with Phone and Wide modes, one breakpoint at 768px; titles wrap instead of squeezing; every screen checked at 375px and at 320px (no sideways scrolling) |
| Showcase app (M1) | Built: a mobile-first Angular app on the library — All alerts, line and station pages from typed fake data, five demo scenarios one click away, App bar with bottom tabs on a phone; not deployed until the project has a name |
| Showcase app (M2) | Built: Home is your own lines — pick them once, step-free outages first if you need them, a warm all-clear when all is well, planned closures on your lines in Coming up; "Add to My lines" on every line page; in Figma, a clickable Daily commuter journey (pick Line 2 → Home shows a disruption → the Line 2 page) |
| Showcase app (M3) | Built: every station of a line on the Line page, with the route diagram |
| Showcase app (M4) | Built: Plan a trip — pick two subway stations and learn first whether the trip is step-free today, with a way around a broken elevator, then read the trip as a line |
| Combobox | Done in Figma and Angular: type a few letters and pick a station — each suggestion shows its line and elevator state first |
| Count Badge | Done in Figma and Angular: a number in a lozenge — never round, because a circle with a number means a line |
| Line Chip | Done in Figma and Angular: pick or filter lines — a row of chips becomes a strip of line colours, wayfinding and selection in one; a Step-free chip (elevator icon) sits at the end of the row |
| Checkbox & Radio | Done in Figma and Angular: conventional on purpose, with one signature touch — a selected radio is a station, in the line's tint |
| Text Field | Done in Figma and Angular: label, input, hint or error, in three sizes that line up with the buttons; the field picks up the line's colour on focus |
| Status Summary | Done in Figma and Angular: a line's status in one row under the Hero, with the route track passing through |
| Trip Line | Done in Figma and Angular: one trip drawn as a line — where to board, transfer and get off, each part in its line's colour, with problems written on their station |
| Route Diagram | Done in Figma and Angular: a whole line on a phone — quiet stretches folded, the affected one grouped as a block, elevator outages on their own rows for step-free riders |
| Line Status pattern | Done: how a line page answers "is my line OK?" — Hero, status summary, active alerts as stops on the route track, the route diagram. The first **pattern**: a recipe made of components |
| All Alerts pattern | Done: every subway alert in one place — filter by your lines or Step-free, group by type or by line; every count adds up, and each group is a station on the route track |
| Union Station pattern | Done: the first station page, step-free first — what's out and what to do instead, then lines, entrance cards and the rest folded; no tabs |
| Icons | Done: a curated Phosphor set in Figma and `<ttc-icon>`, plus an optional icon in every Button |
| Line themes | Done: TTC base + Lines 1–5 as Figma modes and `data-line` CSS, with a Storybook switcher |
| Dark mode | Wired through the pipeline, but the colours aren't designed yet |
| Rename to Trakki, Storybook online | Next up |

The detailed roadmap is in [`docs/project-spec.md`](docs/project-spec.md) §9.

## Try it

You'll need Node.js 22 or later.

```bash
npm install
npm run storybook          # open http://localhost:6006
```

Other useful commands:

```bash
npx ng test ttc-ds --watch=false   # run the component tests
npx ng build ttc-ds                # build the library into dist/ttc-ds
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
| Getting tokens from Figma into CSS | [`docs/token-pipeline.md`](docs/token-pipeline.md) |
| How the Figma file was built | [`docs/figma-build-notes.md`](docs/figma-build-notes.md) |
| Angular library | [`projects/ttc-ds/`](projects/ttc-ds/) |
| Token source files | [`tokens/`](tokens/) |
| The icon list | [`icons/icons.json`](icons/icons.json) |
| Notes for AI coding agents | [`CLAUDE.md`](CLAUDE.md) |

## How it's built

- **Design:** Figma variables, text styles and components.
- **Tokens:** a sync script plus [Style Dictionary](https://styledictionary.com/)
  turn the Figma variables into CSS custom properties such as
  `--ttc-color-action-primary`. A `data-theme="dark"` attribute switches
  to the dark theme.
- **Code:** an Angular 21 component library (`ttc-ds`). Components are
  styled only with those CSS variables, never with hard-coded values.
- **Icons:** [Phosphor](https://phosphoricons.com) (MIT), curated — only
  the icons the system uses are generated into the library.
- **Docs and tests:** Storybook 10 and Vitest.

`ttc-ds` and the `--ttc-` prefix are placeholders: the project will be
called **Trakki**, and the code is renamed before the app goes live.

## Inspiration

I drew on Helsinki's design system for visual identity, Atlassian's for
how component pages are organised, Carbon's for thoroughness, and NS
(Dutch Railways) Tractie for token naming. My research notes,
reference links and early planning notes are in a private Notion
workspace.

## About

Made by **Carlos Jovel**, Design Engineer ·
[carlosjovel.com](https://carlosjovel.com) ·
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
