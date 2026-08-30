# TTC Design System — Project Spec

This document is the living source of truth for architecture and design
decisions on the TTC-themed design system project. It is kept up to date as
decisions change; the historical record of *why* things were decided lives
in the [Decision Log](#decision-log) at the bottom.

Research links, inspiration, and general project-management notes stay in
Notion — this doc covers architecture and design decisions only.

**`README.md` (repo root) is a derived summary of this doc's current
state** — whenever a change here moves a roadmap step to done, changes
the current focus, or logs a new stack/framework decision, update
`README.md`'s Status/Stack sections in the same change. `CLAUDE.md`
(repo root, loaded automatically at the start of every agent session)
points at this doc and `README.md` rather than duplicating their
content — except the Figma file URL, which all three currently repeat;
update it in all three if it ever changes.

**Figma file:** https://www.figma.com/design/ZxE90SVOH7BjWXhYCtJLG7/TTCDS?node-id=428-20&t=CeC3q7VdPBR7jLkV-1

---

## 1. Overview

A TTC (Toronto Transit Commission)-themed design system, built as a
portfolio project to demonstrate design system architecture, design
tokens, theming, and component-driven development, implemented in
**Angular**. The user acts as both designer and developer, using Figma
for design tokens/components and this repo for implementation.

---

## 2. Token Architecture (current)

Three-layer token architecture:

1. **Primitive tokens** — raw palette values (e.g. `red-500`, `neutral-900`).
2. **Semantic tokens** — purpose-driven tokens (e.g. `text/primary`,
   `action/primary`, `surface/page`) that reference primitives.
3. **Component tokens** — component-specific tokens (e.g.
   `button/primary/background`) that reference semantic tokens.

Themes are changed by remapping semantic tokens to different primitives,
without touching components. This is the standard pattern used across
major production design systems (Material Design 3, Adobe Spectrum,
Salesforce Lightning), just under different layer names — see the
2026-08-15 decision log entry for the comparison.

**Status of the component token layer:** deferred, documented
conceptually only — see the 2026-08-30 decision log entry.

**Figma collection structure:** three collections, split by mode-need
rather than by category — `Primitives` (single mode, every raw value),
`Tokens` (color semantics only — color is the type most likely to need
Light/Dark branching), and `Sizing` (geometry role-tokens: radius,
spacing, padding — kept out of `Tokens` since geometry essentially
never varies by theme, and bundling it with color would force a
meaningless "dark-mode radius" onto every geometry token once Dark mode
(§7, step 7) lands). `Sizing` doesn't exist yet — it's created when
typography/spacing tokens are added (§7, step 8). See the 2026-08-30
decision log entry.

---

## 3. Color Palette (current)

Finalized in Figma, on the **Colour Swatches** page, as instances of a
`Base Swatch Row` component (one row per hue, built from a `Base Colour
Swatch` component per step). Registered here from that source on
2026-08-17.

- **Brand hues:** red, yellow, purple, blue, green, orange.
- Each hue has 4 steps lighter and 4 steps darker than its base, i.e. a
  9-step ramp per hue (`{hue}-100` through `{hue}-900`), light to dark.
- **Neutral scale:** `neutral-100` through `neutral-900`, plus explicit
  `white` and `black` tokens.
- `neutral-500` is treated as the visual midpoint.
- Pure black is avoided for text/surfaces in favor of `neutral-900`.
- Alpha-based tokens are used for overlays and shadows (see §4).

**Primitive values:**

| Step | red | yellow | purple | blue | green | orange |
|---|---|---|---|---|---|---|
| 100 | `#FFAEA8` | `#FFF38B` | `#ECB8D0` | `#B8D3FF` | `#C7E1B5` | `#FFE4BE` |
| 200 | `#FC897E` | `#FFE964` | `#DD8DB4` | `#8BBBFA` | `#91CD7F` | `#FFD098` |
| 300 | `#F4665A` | `#FFDB2D` | `#CC649A` | `#63A5F3` | `#60B960` | `#FDB975` |
| 400 | `#E9443A` | `#FED11C` | `#B83E80` | `#3E91E8` | `#3BB154` | `#F6A155` |
| 500 | `#DA251D` | `#F8C300` | `#A21A68` | `#1D7FDA` | `#00923F` | `#EB8738` |
| 600 | `#C51414` | `#D7A300` | `#911661` | `#1977C3` | `#007E2D` | `#D27331` |
| 700 | `#AD0C14` | `#AF8000` | `#801359` | `#146DAC` | `#00691D` | `#B9602A` |
| 800 | `#950613` | `#875C00` | `#6F0F50` | `#116295` | `#005210` | `#A04E23` |
| 900 | `#7A0112` | `#5E3A00` | `#5D0C45` | `#0D567D` | `#003B07` | `#873D1C` |

| Neutral scale | Value |
|---|---|
| `white` | `#FFFFFF` |
| `neutral-100` | `#D8DADD` |
| `neutral-200` | `#B1B5BA` |
| `neutral-300` | `#8A9097` |
| `neutral-400` | `#646B74` |
| `neutral-500` | `#3E4750` |
| `neutral-600` | `#31363F` |
| `neutral-700` | `#23262E` |
| `neutral-800` | `#16171D` |
| `neutral-900` | `#09090B` |
| `black` | `#000000` |

**Figma variables:** all 65 values above (63 hue steps + `white` + `black`)
exist as variables in a single-mode collection named `Primitives`,
grouped under `Colour/{hue}/{step}` (e.g. `Colour/red/100`,
`Colour/neutral/900`), scope `ALL_SCOPES`. Every swatch `Sample` fill
across all 7 rows in `Colour Swatches` is bound to its matching variable
rather than a static hex fill — see 2026-08-19 decision log entry. A
second, currently-empty collection named `Tokens` also exists, earmarked
for the semantic layer (§4) — not yet built.

---

## 4. Semantic Token Mapping (current — draft)

Light mode. Not yet built in Figma; drafted here first.

**Text**

| Token | Maps to | Notes |
|---|---|---|
| `text/primary` | `neutral-800` | Body/heading text, on page/surface backgrounds. Deliberately not pure black or `neutral-900` — see 2026-08-18 decision log entry |
| `text/secondary` | `neutral-700` | Supporting text, captions |
| `text/disabled` | `neutral-400` | Disabled labels |
| `text/inverse` | `neutral-100` | Text on dark/filled surfaces |
| `text/on-color` | `white`, falls back to `neutral-900` | Text placed on top of a brand-color swatch/fill (buttons, badges, chips). Pick whichever of the two passes WCAG AA (4.5:1); prefer white when both pass. See 2026-08-18 decision log entry |
| `text/link` | `blue-600` | |

**Surface**

| Token | Maps to | Notes |
|---|---|---|
| `surface/page` | `neutral-100` | App background |
| `surface/default` | `white` | Cards, inputs, base containers |
| `surface/subtle` | `neutral-200` | Nested/secondary containers |
| `surface/raised` | `white` + shadow token | Modals, popovers |
| `surface/inverse` | `neutral-900` | Dark panels, tooltips |

**Border**

| Token | Maps to | Notes |
|---|---|---|
| `border/default` | `neutral-300` | Standard dividers, input borders |
| `border/strong` | `neutral-500` | Emphasized borders |
| `border/focus` | `blue-500` | Reserved only for focus rings |

**Action**

| Token | Maps to | Notes |
|---|---|---|
| `action/primary` | `red-500` | Primary buttons/links. Confirmed against TTC's official brand red (Pantone 485 C / `#DA251D`) — see 2026-08-30 decision log entry |
| `action/primary-hover` | `red-600` | |
| `action/primary-active` | `red-700` | |
| `action/secondary` | `neutral-200` | Secondary button fill |
| `action/secondary-hover` | `neutral-300` | |
| `action/disabled` | `neutral-300` | |

**Feedback**

| Token | Maps to | Notes |
|---|---|---|
| `feedback/success` | `green-500` | |
| `feedback/warning` | `yellow-600` | Not 500 — usually fails contrast on white |
| `feedback/error` | `red-600` | Darker than `action/primary` to read distinctly |
| `feedback/info` | `blue-500` | |
| `feedback/*-subtle` (bg) | corresponding hue `-100` | For alert/toast backgrounds |

**Overlay / Alpha**

| Token | Value | Notes |
|---|---|---|
| `overlay/scrim` | `black @ 40%` | Modal backdrops |
| `overlay/hover` | `black @ 6%` | Hover wash over any surface |
| `shadow/default` | `black @ 12%` | Card elevation |

---

## 5. Open Questions

All three prior open questions were resolved on 2026-08-30 — see the
decision log. None currently outstanding.

---

## 6. Conventions & Naming

- Primitive tokens: `category/scale`, e.g. `red/500`, `neutral/900`.
- Semantic tokens: `purpose/subpurpose`, e.g. `text/primary`,
  `surface/page`.
- Naming should stay consistent and predictable across all layers.

---

## 7. Roadmap / Next Steps

1. ~~Build the neutral scale as a `Base Swatch Row` instance~~ — done
   2026-08-17. `white` and `black` were deliberately left out of this row
   and are planned as their own separate row.
2. ~~Create the primitive color variable collection (`Primitives`,
   grouped under `Colour/`) and bind the §3 values to it~~ — done
   2026-08-19. The `Tokens` collection exists for the semantic layer but
   is still empty (Component tokens later, pending §5).
3. Define semantic tokens in Figma per §4, Light mode.
4. Resolve open questions in §5.
5. ~~Run contrast checks; revise values where they fail~~ — done
   2026-08-18, see decision log. `text/on-color` still needs to be
   modeled as an actual variable/rule once semantic tokens are built (§4).
6. Build a small UI test frame (buttons, card, text hierarchy, input,
   alert, tabs, nav item) using only semantic tokens.
7. Add Dark mode by remapping semantic tokens to different primitives.
8. Typography and spacing tokens — spacing/radius tokens go in a new
   `Sizing` collection (§2), not into `Tokens`.
9. Component design in Figma.
10. Implementation in Angular.
11. Storybook or docs site.

---

## Decision Log

### 2026-08-30 — Geometry tokens will live in a separate `Sizing` collection, not `Tokens`

**Decided:** When spacing/radius tokens are added (§7, step 8), they go
into a new `Sizing` Figma variable collection — single mode, never
theme-branched — not into the `Tokens` collection alongside color
semantics.

**Why:** Adopted from a sibling design-system project's own token
architecture. Their reasoning: a Figma variable collection is a
mode-sharing boundary, not a category label — modes are set per
collection, not per variable. `Tokens` exists specifically because color
semantics are the type most likely to need Light/Dark modes (§7, step
7). Geometry (radius, spacing, padding) essentially never varies by
theme, so folding it into `Tokens` now would force every future geometry
token to carry a meaningless, unused "dark-mode" value once that
collection actually gains a second mode. Splitting them up front avoids
a retrofit once Dark mode lands.

**Status:** Decided now, ahead of need — `Sizing` itself isn't created
until §7 step 8 actually adds geometry tokens.

### 2026-08-30 — Resolved: component token layer deferred; `feedback/*-subtle` deferred

**Decided:** Two of the three §5 open questions are resolved as "not yet" —
deliberately deferred rather than decided either way permanently:

- The component token layer (§2) stays documented conceptually only.
  It will not be built out in Figma or code until a real component
  (e.g. Button) exists to define it against.
- `feedback/*-subtle` background tokens are not defined yet. They'll be
  added once the Alert/Toast component is actually designed.

**Why:** Both are forms of the same mistake — defining a token or layer
before there's a concrete consumer to validate it against means guessing
its shape (component token layer) or its value (subtle-background
contrast) with nothing real to check against. Building either now, ahead
of need, is the over-engineering this project already rejected once for
a 4-layer token architecture (see 2026-08-15 entry's alternatives). The
third open question (`action/primary` hue) is resolved separately below.

### 2026-08-30 — Resolved: `action/primary` is `red`, confirmed against real TTC branding

**Decided:** `action/primary` maps to `red-500`, no longer marked draft.

**Why:** TTC's official brand color is Pantone 485 C / `#DA251D` — an
exact match to the `red-500` primitive already registered in §3 from the
Figma swatches. This was the open question precisely because `red` had
only been chosen for looking like TTC subway branding, not verified
against TTC's actual brand standard; it now is.

### 2026-08-30 — Implementation framework: Angular

**Decided:** Components will be implemented in Angular, not React.

**Why:** Settles the "React or Angular" option left open since project
inception, ahead of starting the implementation phase (§7, step 11).

### 2026-08-15 — Token architecture: 3 layers (primitive/semantic/component)

**Decided:** Use a 3-layer token architecture: primitive → semantic →
component.

**Why:** This is the pattern used, under different names, by nearly every
major production design system:

| System | Layer 1 | Layer 2 | Layer 3 |
|---|---|---|---|
| Material Design 3 | Reference | System | Component |
| Adobe Spectrum | Global | Alias | Component |
| Salesforce Lightning | Global | Alias | Component |
| IBM Carbon | Global | — | Component (2-tier) |
| This project | Primitive | Semantic | Component |

There is no formal spec (e.g. the W3C Design Tokens Community Group
format) mandating a specific number of layers — it defines token
*format*, not architecture. 3 layers is convention, not requirement, but
matches what a portfolio reviewer would recognize as correct practice.

**Alternatives considered:**
- 2-layer (primitive + semantic only, no component layer) — simpler, used
  by IBM Carbon; considered but left open pending §5.
- 4+ layers (e.g. an added "system" tier for multi-brand support) —
  rejected as over-engineering for a single-brand solo project.

### 2026-08-17 — Primitive color values registered

**Decided:** The six brand hue ramps (red, yellow, purple, blue, green,
orange — 9 steps each) and the neutral scale (9 steps + white + black)
are finalized and recorded in §3, sourced directly from the `Colour
Swatches` page in Figma via the MCP connection.

**Why:** All six hue ramps are now built the same way — a `Base Swatch
Row` component instance per hue, each row holding nine `Base Colour
Swatch` instances with a labeled step and hex value — so the palette is
internally consistent and ready to convert into Figma variables (§7).

### 2026-08-18 — Two on-color text tokens instead of one, and grey-900 as the dark fallback

**Decided:** Split "dark text" into two separate semantic tokens instead
of one shared value:

- `text/primary` (body text on page/surface backgrounds) stays
  `neutral-800` (`#16171D`) — unchanged from the original intent of
  avoiding pure black for everyday text.
- New token `text/on-color` (text placed on top of a brand-color
  swatch/fill) uses `white`, falling back to `neutral-900` (`#09090B`)
  when white fails WCAG AA.

**Why:** A full contrast audit was run across all 63 swatches (7 hues ×
9 steps, using WCAG's relative-luminance formula) picking whichever of
white/`neutral-800` gave higher contrast against each swatch. Three
swatches failed AA (4.5:1) even with the better of the two:
`green-500` (4.41), `blue-500` (4.34), `orange-700` (4.40).

Two fixes were possible: darken the *background* hue/lightness on a
per-swatch basis, or darken the *fallback text* globally. The text fix
was chosen because switching the on-color dark fallback from
`neutral-800` to `neutral-900` is provably safe — darker text can only
ever increase contrast against a light-enough background, so re-checking
all 63 swatches confirmed zero regressions and exactly the 3 target
fixes. The background-hue fix was rejected: it would require a
different, bespoke lightness nudge per swatch, breaking the consistent
step-delta already established for the palette (§3).

A single shared token (defaulting everything to `neutral-900`) was also
rejected: `neutral-800` already has a huge contrast margin on page
backgrounds (17.9:1 on white, 12.8:1 on `surface/page`) where the softer
grey was always the point, and forcing `neutral-900` everywhere would
undo that just to fix 3 unrelated swatches. Splitting into two
context-specific tokens (`text/primary` vs `text/on-color`) fixes the
real problem without touching the unrelated one — the same pattern as
Material Design's `on-surface` vs `on-primary` roles.

The Figma audit (contrast-ratio labels on every swatch in `Colour
Swatches`) was re-run with this fallback and now shows no failing
swatches across any of the 7 rows.

**Follow-up:** The neutral scale is still a loose, unlabeled reference
row rather than a `Base Swatch Row` instance; converting it is tracked
in §7, step 1.

### 2026-08-19 — Primitive colors converted to Figma variables

**Decided:** All 65 primitive values from §3 (7 hue ramps × 9 steps,
plus `white` and `black`) exist as Figma variables in a single-mode
collection named `Primitives`, grouped under `Colour/`, and every
swatch `Sample` fill across the 7 rows in `Colour Swatches` is bound to
its matching variable instead of a static hex fill. A second, empty
collection named `Tokens` was also created, earmarked for the semantic
layer (§4).

**Why:** This is the mechanical step that makes the primitive layer
(§2) real rather than documented-only — with fills bound to variables,
changing a primitive's value now propagates everywhere it's used,
which is the entire point of a token system. This also unblocks the
semantic layer (§4): semantic variables in `Tokens` will alias these
primitive variables rather than duplicating raw hex values.

**Naming:** `Colour/{hue}/{step}`, e.g. `Colour/red/100`,
`Colour/neutral/900` — matches the `category/scale` convention in §6,
with an added `Colour/` grouping folder since `Primitives` may hold
other categories (spacing, typography, etc.) later. Collection and
group names here are what's actually in the file, superseding the
`Primitives / Color` / `Semantic / Color` naming sketched in §7 before
this was built.

**Scopes:** left at `ALL_SCOPES` rather than narrowed per-property.
Unlike semantic or component tokens — which are scoped to a specific
use (e.g. `TEXT_FILL` only) per the usual guidance — primitives are raw
building blocks referenced by many future semantic tokens across fills,
strokes, and text, so a broad scope is appropriate here rather than a
gap to close later.
