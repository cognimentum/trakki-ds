# TTC-Inspired Design System — Project Spec

This document is the living source of truth for architecture and design
decisions on the TTC-inspired design system project. It describes the
**current state only** and is kept up to date as decisions change. The
historical record of *why* things were decided lives in
[`decision-log.md`](decision-log.md), newest first; how-the-Figma-file-was-built
notes (Plugin API gotchas, layout fixes) live in
[`figma-build-notes.md`](figma-build-notes.md). "See the YYYY-MM-DD
decision log entry" references below point into `decision-log.md`.

Research links, inspiration, and general project-management notes stay in
Notion — this doc covers architecture and design decisions only. Notion:
[**Transit**](https://app.notion.com/p/2b2ad8c9fe9f80ab89daff35ee054f8f)
(project page), including the
[**🔖 Reference Links**](https://app.notion.com/p/3b3ad8c9fe9f804cac0ac738eb47939f)
database of design systems, Figma libraries and articles used as
inspiration. These are private to the owner's Notion workspace.

**`README.md` (repo root) is a derived summary of this doc's current
state** — whenever a change here moves a roadmap step to done, changes
the current focus, or logs a new stack/framework decision, update
`README.md`'s Status/Stack sections in the same change. Every new
decision gets a dated entry at the **top** of `decision-log.md` in the
same change that updates this doc. `CLAUDE.md`
(repo root, loaded automatically at the start of every agent session)
points at this doc and `README.md` rather than duplicating their
content — except the Figma file URL, which all three currently repeat;
update it in all three if it ever changes.

**Figma file:** https://www.figma.com/design/ZxE90SVOH7BjWXhYCtJLG7/Trakki-DS?node-id=428-20

---

## 1. Overview

A design system inspired by the TTC (Toronto Transit Commission),
built as a portfolio project to demonstrate design system architecture,
design tokens, theming, and component-driven development, implemented
in **Angular**. The user acts as both designer and developer, using
Figma for design tokens/components and this repo for implementation.

**Inspired by, not a replica.** TTC branding (its red, its subway-line
colours, its feel) is the starting point, not a spec to reproduce. This
is not an official TTC product.

**Visual direction: modern and playful.** The system should feel as
contemporary and characterful as Helsinki's design system, but through
Toronto's own transit language. Six principles, used to judge every
visual decision:

*Modern*
1. **Flat and confident.** Flat colour, no gradients; shadows only when
   elevation means something (a dialog over a page).
2. **Type does the work.** Hierarchy comes from big size contrast, not
   decoration; large headings can be lighter in weight.
3. **Restraint.** Generous space, few borders, one accent per view.

*Playful*
4. **Colour as wayfinding.** Line colours are used as bold theme blocks,
   not only as small accents — like the subway's own colour coding.
   Every colour block has an approved text colour that passes WCAG AA.
5. **The route is our shape.** The track-and-station motif is the
   signature element — edges, dividers, progress, loading — the way
   Helsinki uses its wave.
6. **A local, human voice.** Toronto and transit references, friendly
   copy, small surprises in examples and empty states.

*Guardrail:* playful never at the cost of accessibility or the tokens —
AA contrast always, and every value comes from a token.

**Accessibility first** (2026-10-06) — more than a guardrail, a design
driver. Riders with access needs are a primary journey, not an edge
case: **step-free information is never more than one step away** — a
Step-free filter wherever alerts are listed, an optional "I need
step-free routes" preference that pins elevator and escalator alerts
first everywhere, and elevator counts in a line's Status summary. Every
component page keeps its Accessibility section; colour is never the only
signal.

**The claim** (2026-12-16): components are built and tested to meet WCAG
2.2 AA, which covers the WCAG 2.0 AA web requirement of Ontario's AODA.
What the system handles, what a page author handles and how each
component is checked are in [`accessibility.md`](accessibility.md).

**Accepted contrast exceptions** — graphics under 3:1 (WCAG 1.4.11) that
are kept because nothing depends on seeing them. This list holds accepted
exceptions only: a real failure is fixed, not listed. Ratios are
calculated from the tokens.

| What | Ratio | Why it's accepted |
|---|---|---|
| `Alert`, Default: warning edge (`yellow-600` on white) | 2.30:1 | The Status pill carries the severity in words and an icon |
| `Button / On colour`: edge of the white button on `yellow-500` | 1.64:1 | The label identifies the button |
| `Route diagram`: track and station rings, Line 1 (`yellow-600`) | 2.30:1 on white · 1.84:1 in a stretch block | Station names, transfers and statuses are all written out |
| `Route diagram`: track and station rings, Line 5 (`orange-600`) | 2.70:1 in a stretch block (3.37:1 on white) | The same |
| `Trip line`: track and station rings, Line 1 (`yellow-600`) | 2.30:1 on white | Station names, transfers and statuses are all written out |

**Mobile-first** (2026-10-06) — a design driver at the same level as
accessibility first. Riders check their line on a phone, before leaving
and on the platform, so every component and screen is designed at
phone width first, then widened. A screen isn't done until its phone
layout is; every pattern page shows one (the doc audit checks). Design
at 375px, check reflow at 320px (WCAG 1.4.10 — nothing scrolls
sideways). The three Step 2 screens are mobile-ready (2026-10-07): the
`Layout` collection (§2), phone frames on every pattern page, phone
stories in Storybook.

**Direction check** (2026-10-05) — the pointer for every design path:
- **Target feel: Helsinki** — expressive: colour blocking, big type, a
  signature shape, generous space, a friendly voice.
- **Counterpoint: Atlassian** — productive: calm, systematic, dense,
  neutral. Respected, but a more formal path than ours.
- This is the same split as our **expression axis** (Bold ≈ expressive,
  Default ≈ productive); even Default keeps some Helsinki warmth.
- Every visual proposal says in one line how it is modern and playful.
  Functional components (forms, tables) get **a functional core plus one
  playful detail** — never more.

**Two axes: expression × theme** (agreed direction from the
`Visual direction` exploration, 2026-10-04 — not yet built as tokens):

- **Expression — how loud a screen is.** *Default* (calm, functional:
  white cards, colour as small accents, 40px buttons) and *Bold*
  (expressive: full-bleed colour block, Bold display type, route track,
  56px on-colour buttons). Both are valid; Carbon calls the same split
  "productive vs expressive". Typical use: Bold for heroes and key
  moments, Default for lists, forms and settings — often on the same
  page.
- **Theme — whose colour it is.** *TTC base* for network-wide content:
  white, black, and TTC red as the brand accent (in Bold, a black block
  with a red route track — the same look as `Component Header`). *Line
  themes* (Line 1 yellow, Line 2 green, …) only for content about that
  line. A multi-line place (a station) gets one themed section per line.
- **Line bullets always keep their line colour** in every theme — that's
  wayfinding, not theming. **Built 2026-10-05** as the `Line badge`
  component / `<ttc-line-badge>`: each badge sets its own Theme mode
  (`data-line` in code), and turns on a `Ring` (2px `theme/on-block`)
  when it sits on a block of its own colour.
- **Mechanism (built 2026-10-04):** the `Theme` variable collection,
  modes `TTC base` and `Line 1`–`Line 5`, with nine tokens, each aliasing
  a primitive per mode:

  | Token | Role | TTC base | Line themes |
  |---|---|---|---|
  | `theme/block` | Line-block colour field | TTC black | `{hue}-500` |
  | `theme/on-block` | Text on the block | white | TTC black (Lines 1, 2, 3, 5) · white (Line 4) |
  | `theme/track` | Route track, one step darker | `red-500` | `{hue}-600` |
  | `theme/accent` | Small accents (Default expression) | `red-500` | `{hue}-500` |
  | `theme/subtle` | Light tint (Default expression) | `neutral-50` | `{hue}-100` |
  | `theme/block-action` / `-text` | Primary on-colour button | white / black | black / white (Line 4: white / black) |
  | `theme/block-action-secondary` / `-text` | Secondary on-colour button — a tint of the line colour on the opposite side from the Primary | `neutral-700` / white | `{hue}-100` / `{hue}-900` (Line 3: TTC-black text; Line 4: `purple-700` / white) |

  Text on every block passes AA: white on TTC black 19.7:1 and on Line 4
  7.3:1; black on Line 1 12.0, Line 5 7.6, Line 2 4.9, Line 3 4.7.
  In Figma a frame picks a theme by setting its `Theme` mode; in code a
  section sets `data-line="1"` … `"5"` (`themes.css`), with TTC base on
  `:root`. Storybook has a **Theme** toolbar and a Foundations/Themes
  story. **Built on it (2026-10-04):** `Button / On colour` (Figma set,
  20 variants) = `<ttc-button tone="on-colour">`, and the `Hero`
  component = `<ttc-hero line="1">` (named by role; "line block" stays
  the name of the visual pattern and the `theme/block` tokens). Five more theme tokens support
  them: `theme/block-action(-secondary)-hover/-active` and
  `theme/station` (route-station centre: `{hue}-100`, white on TTC base —
  reads as see-through white while staying a flat colour). On a block
  the focus ring uses `theme/block` for the gap and `theme/on-block` for
  the ring, so it never disappears on the black TTC-base block.
  `theme/focus-accent` (2026-10-05): a text field's border on focus —
  the line's `{hue}-500`, TTC black on the base theme (not red, which
  would read as an error). An extra signal; the ring stays the indicator.

**Ideas parked for later:** a **pastel direction** — line blocks at the
`300` step with black text everywhere (exploration J) felt friendly and
playful but weakened line recognition (purple reads pink). Not for the
Bold hero; worth revisiting for a different element or a separate
visual direction.

**Signature patterns** (chosen in the `Visual direction` exploration,
2026-10-04 — agreed direction, not yet built as components or tokens):

| Pattern | Rule | Design terms |
|---|---|---|
| **Line block** | A hero or key section as a full-bleed line-colour field (e.g. Line 1 yellow), with approved AA text colours. **Built** as the `Hero` component, `<ttc-hero>` | Full-bleed colour field, high chroma, theming by line, colour blocking |
| **Display heading** | XXL (64px) Radio Canada Big **Bold** on line blocks | Display type, extreme scale contrast (~3.6:1 vs body), high visual weight |
| **Route track** | A vertical line in the block's colour **one step darker** (e.g. `yellow-600` on `yellow-500`), bleeding off the top and bottom, one station near the top, on the opposite side from left-aligned content | Signature motif, tone-on-tone, bleed, asymmetric balance |
| **Large hero buttons** | The Button's `Large` size — **56px** (Helsinki's height): `Label/L` (18/24 SemiBold), 16px vertical / 32px horizontal padding. **Built** in Figma, tokens and Angular | Matches the display-type scale; 48px touch target and more |
| **On-colour buttons** | Inside a line block, buttons are **borderless solid fills** from the Theme tokens. Elsewhere Secondary keeps its outline. **Built:** `Button / On colour`, `tone="on-colour"` | Flat solid-fill buttons, colour blocking |

On-colour buttons rely on their label to identify them (white on
`yellow-500` is ~1.7:1 at the edge, which WCAG 1.4.11 allows when the
boundary isn't needed to recognise the control); they must not be used
on light surfaces, where a white borderless button would disappear.

**Name: Trakki** (decided 2026-10-27). "Track" with a playful
spelling; the double *k* keeps the "track-ee" sound. Free on npm (`trakki`
and `trakki-ds`). It replaces `ttc-ds`, the `--ttc-` CSS prefix (§8), the
`ttc-` selectors and the repo name together, in the rename (M0, before
deploy). **Spelling decided (2026-11-20):** the full word as the prefix —
package `trakki-ds`, CSS variables `--trakki-`, selectors `trakki-`, repo
and library folder `trakki-ds`. The app keeps its `app-` prefix. Until the
rename, `ttc` stays in code. **Figma already uses the
name (2026-10-29):** the files are *Trakki DS* (the library) and *Trakki
app*, the library cover says Trakki, and the App bar wordmark is
"Trakki". Variable code syntax keeps `--ttc-` until the code rename. The
other candidates and why they lost are in the decision log (2026-10-27).

**Guiding principle — explore, don't just document.** This is a
portfolio piece, so the goal is to show what's *possible*, not only to
follow established practice. When a choice is between the safe,
conventional answer and one that explores or demonstrates something
more interesting, exploring is a legitimate reason to pick the latter —
as long as the decision log records why. Decisions are expected to be
revisited: pick a path, try it, change it if it doesn't hold up. §2's
recurring test still applies to token *structure*, so exploration
doesn't turn into speculative tokens.

**Scope and decision rights** (2026-10-16). Use this to decide whether a
request belongs in the system, and who decides it. An agent applies this
scope and never widens it: a request that doesn't fit is deferred or
declined, with the reason, and nothing gets built.

*Covered now, and how deep:*

| Area | Depth |
|---|---|
| Foundations: tokens, colour, type, spacing and radius, icons, layout, voice and tone | Figma variables and code from one pipeline; Light mode; the TTC base theme and the Line 1–5 themes |
| Components (the `::Components::` pages) | All four: Figma component set, doc page, Angular component with tests, Storybook stories |
| Patterns (`::Patterns::`) | A Figma doc page and a Storybook story; no component of their own |
| Showcase app (§9 Step 4) | The one consumer. Its screens use the published library only, with fixture data and demo scenarios |
| Platforms | The web (Angular 21), Figma, Storybook. Designed for phones first, then widened |
| Network | Subway Lines 1–5, their stations, and alerts about them |

*Deferred: planned, but not yet:*

| Work | Waits on |
|---|---|
| Dark mode values (the mode exists, still a copy of Light) | §9 step 7 |
| Live TTC data | M6, behind `TransitDataSource` |
| The rename to Trakki in code and the repo (`ttc` → `trakki`, and Figma code syntax with it). Figma names done 2026-10-29 | On the route list (Notion *Now*) |
| Line 6 Finch West: colour and Theme mode | An open follow-up (§9) |
| Pages for bus and streetcar routes (Route 504 King and others) | After M6. The app covers the subway first. Route badges already exist for routes named in alerts |
| Voice checks, release notes | After v1 |
| Custom Select | A screen that needs one |
| Anything in the Notion *Ideas* database (Parked) | Its own note there |

*Out of scope, and why:*

- **Native iOS or Android apps, and other frameworks.** One web library in
  Angular is the whole demonstration.
- **Official TTC branding.** It's inspired by the TTC, not an official
  product: no logo, no claim to be the TTC.
- **Accounts, sign-in, fares and payments.** It's a portfolio demo, so it
  keeps no rider data beyond preferences in the browser.
- **Other cities and agencies.** The system speaks Toronto's transit language.
- **Other teams or products.** It has one owner, and the showcase app is
  its only consumer.

*Who decides:*

- **The owner** (designer and developer, one person) is accountable for
  everything, and has the final say on direction, principles, scope,
  names, tokens and components. Only the owner publishes the Figma
  library and approves anything public: a deploy, a shared link, a post.
- **An agent may do these without asking:** read anything in scope; run
  tests, builds and the read-only audits; make the change it was asked
  for; fix what the audits find within that change; update the docs to
  match. Every change runs the `ds-change` skill.
- **An agent asks first before:** adding a token, component, variant or
  pattern; renaming anything published; changing a principle, a driver or
  this scope; changing rider copy rules or the five status names;
  committing; and anything outward-facing. It recommends one option and
  says why.
- **An agent never:** handles secrets, such as the ngrok token; edits
  generated files by hand; copies library components locally into the
  app file; counts a suggestion as a decision until the owner agrees.
- **Review:** the owner reviews every change. The automated checks run
  first: unit tests, `tokens:test`, the doc audit and the app audit.
- **When a request is unclear:** ask the owner and name what's missing.
  **When it keeps going round in circles:** park it in the Notion
  *Ideas* database.
- **Capacity:** one person, part-time. One app milestone at a time;
  system work goes alongside it and never blocks screens.
- **Continuity:** with one owner, knowledge lives in the docs, not in
  memory: this spec, the decision log, the skills, the Notion roadmaps.

**Finish line for v1** (2026-12-10, reframed 2026-12-16). **Trakki is a
design system. The app is its first consumer, there to prove it.** The
project is a portfolio piece reviewed in six areas: design system, proof
in use, front door, accessibility, UX process and AI readiness. Each has
one sentence that says when it's done. New work counts toward v1 only if
an area's sentence would be false without it; anything else is parked in
the Notion *Ideas* database. In the app, build something only if it proves
something about the system that nothing else does, or fixes something that
would mislead a rider. The current area is **design system**: a reviewer
can follow **any** component from Figma to code. The sentences
and the process are on the Notion
[Finish line](https://app.notion.com/p/432ad8c9fe9f81279fcec001cf84dd2f)
page; the score is on *Now*.

**Design system in v1:** the foundations, every current component and
pattern, plus **Field group** (a legend and one error for the group) and a
**Form layout** pattern (order, grouping, where errors go). A component is
finished with all four parts in the table above. Add a component only if a
realistic rider task can't be built well with what exists. One family
audit, two new components at most (Field group is one), then the list is
closed and new gaps go to *Ideas*. The [family audit](family-audit.md)
(2026-12-16) added only Field group, so **the list is closed**. Select, Switch, error summary, Tabs and
overlays stay out.

**Parked until v1 ships:** M5 and M6 (§9), Dark mode, Line 6, the POLISH
style pass and tooling side work.
Parking M5 doesn't park proof an area needs: that becomes a box in the
area.

**Also in v1** (2026-12-21): Code Connect, starting with one component and
then the six the app uses most; one Storybook page showing every component's
status and accessibility results; and one simple case study page on the
owner's site.

**Three spaces, one reader each** (2026-12-21):

| Space | Reader | Lives in |
|---|---|---|
| Workshop | The owner and agents | Notion |
| Manual | Someone inspecting or using the system | This repo, Storybook, Figma |
| Story | Someone deciding whether to hire the owner | The case study on the owner's site |

**Figma pages,** in order, with `::Name::` pages as section dividers
(empty pages used only as labels in the page list):

- `Cover` — 1920×1080 file cover: dark `surface/inverse` background,
  six subway-line tracks (one per hue, `{hue}-500`), title in the
  heading family. No TTC logo — this isn't an official TTC product.
- `::Foundations::` — `Colour` (TTC official colours + swatches, §3),
  `Typography` (type specimen, §5), `Spacing & Radius` (specimen, §6),
  `Icons` (the curated Phosphor set, one component set per icon with
  `Weight = Regular | Bold`). The Status Pill uses them too: one icon
  per status (check-circle, clock, warning, x-circle, calendar-blank),
  and `Route Track` — the motif (track + optional station) as a small
  decorative component set (`Align = Body | Heading`: the station centres
  on a 24px body line or a 32px Heading/M line) with a light motif page,
  not a full doc page
- `::Components::` — `Button` (component sets `Button` and `Button / On
  colour` + documentation page) and `Hero` (component +
  documentation page showing all six themes) and `Line Badge`
  (component sets `Line badge` and `Route badge` + documentation
  page) and `Status Pill` (component set + documentation page) and
  `Field Group` (component set, Layout × State, with a slot + documentation
  page) and
  `Line Status Board` (component set `Line status row` + component
  `Line status board` + documentation page) and `Alert` (component set,
  Expression × Status — Default, Bold, Plain — + documentation page with
  Themes & tones) and `Status Summary` (component + documentation page)
  and `Text Field` (component set, Size × State, + documentation page
  with Themes & tones) and `Checkbox & Radio` (two component sets on one
  documentation page with Themes & tones) and `Line Chip` (component set +
  documentation page with Themes & tones) and `Count Badge` (component set
  + documentation page) and `Accessibility Status` (component set +
  documentation page) and `Segmented Control` (`Segment` set +
  `Segmented control` component + documentation page) and `Link`
  (component set + documentation page) and `Accordion` (`Accordion item`
  set + documentation page) and `Card` (`Card` + `Card detail`
  components + documentation page with Themes & tones) and `Track
  Section` (component with a native Content slot + documentation page
  with Themes & tones) and `Route Diagram` (`Route diagram station` and
  `Route diagram fold` sets + `Route diagram stretch` and `Route diagram`
  components with native slots + documentation page) and `Trip Line`
  (`Trip line` set + `Trip line single stop` and `Trip line alert`
  components + documentation page), §9 step 9
- `::Patterns::` — documented recipes that compose components; no
  component of their own. `Line Status` (Hero → Status Summary → Plain
  alerts beside Route Track stations → Route Diagram) and `All Alerts`
  (Hero → Status Summary → My lines chips + Step-free → Group by → groups,
  each a station on the Route Track) and `Union Station` (Hero →
  step-free Status Summary → elevators and escalators → lines → entrance
  Cards → Accordion; the first station page). Pattern pages:
  **Examples · Anatomy · Usage · Accessibility · Code**
- `::Explorations::` — each page has a two-letter code and every
  option carries a unique ID (`code-option`), on its label and its layer:
  `VD — Visual direction` (VD-A Default vs VD-B Bold, VD-E Expression ×
  Theme, VD-F…K), `DT — Doc template` (DT-A … DT-G), `AC — Alert in
  context` (AC-A … AC-D, AC-A2 … AC-D2, AC-1a … AC-2c) and `LS — Line page
  structure` (LS-A, LS-B) and `LP — Line page` (LP-1, LP-2 decided base;
  LP-A … LP-D active-alert looks) and `AA — All alerts` (AA-1 by type, AA-2 by
  line, AA-3 all clear — grey boxes) and `US — Union station` (US-1
  elevator out of service, US-2 all working — grey boxes) and `NM — Naming`
  (NM-A … NM-D: the name shortlist as wordmarks, on a phone, in code) and `RD —
  Route diagram` (RD-1 … RD-3: three folded looks for the M3 route
  diagram on a phone; **RD-2 decided**, with a neutral tint; RD-4, elevator
  outages as their own rows for step-free riders, also decided) and `TP — Trip
  planner` (TP-1 … TP-3: three phone layouts for M4; **TP-3 decided**, the trip drawn as a line; TP-4 empty form and TP-5 station
  suggestions, drafts). A new exploration page gets a new code; IDs are
  never reused.
- `::Base::` — `Base` (documentation building blocks: `Component
  Header`, used by every Foundations and Components page; `Base Swatch
  Row`; and `Header (legacy)`, kept only for archived pages)
- `::Archive::` — kept for history, not part of the documented system:
  `UI Test Frame` (the token test frame, retired — see §9 step 6),
  `Colours Scratchpad` (the original palette exploration), and
  `Single page` (an empty frame).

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

**Status of the component token layer:** started 2026-10-04 with the
Button — `button/secondary/border` in `Tokens`, and `Button/*`
padding/gap tokens in `Sizing`. Still added only when a real component
needs them. See the 2026-10-04 Button decision log entry.

**Figma collection structure:** four collections, split by mode-need
rather than by category — `Primitives` (single mode, every raw value),
`Tokens` (color semantics only — color is the type most likely to need
Light/Dark branching), and `Sizing` (geometry role-tokens: radius,
spacing, padding — kept out of `Tokens` since geometry essentially
never varies by theme, and bundling it with color would force a
meaningless "dark-mode radius" onto every geometry token once Dark mode
(§9, step 7) lands). `Sizing` was created 2026-10-04 with the spacing
and radius role tokens (§6). See the 2026-08-30 decision log entry.
`Theme` (added 2026-10-04) holds the contextual line themes — one mode
per theme (TTC base, Line 1–5; Figma allows 10 modes per collection on
this account), separate from `Tokens` so line theme and Light/Dark
combine freely (§1). `Layout` (added 2026-10-07, mobile-first) holds the
responsive layout tokens — modes `Phone` (the default, as in code) and
`Wide`: `layout/gutter` (16 / 64),
`layout/title-min` (160), `track/size` (24 / 48), `track/line` (8 / 16),
`track/ring` (4 / 10), `track/dot` (16 / 32), `track/dot-transfer`
(20 / 40), `track/station-offset-body` (16 / 4) and
`-heading` (20 / 8), `hero/padding-block` (48 / 80),
`hero/station-offset` (50 / 70), `layout/track-gap` (12 / 48), `hero/title-size` and
`-line-height` (48/56 / 64/72). In Figma a frame picks a mode (every
existing doc frame is pinned to Wide; phone frames set Phone); in code
`layout.css` puts Phone on `:root` and Wide inside one
`min-width: 768px` media query. **Wrap, don't break:** a title beside a
pill or link starts at `layout/title-min` and the pill wraps below it
when there's no room — no breakpoint, so it also works in a narrow
column. Positions can't be bound in Figma, so station offsets are tokens
set as auto-layout padding. `Icon colour` (added 2026-10-07, **Figma
only**, not pulled into code): one variable, `icon/colour`, with modes
`Primary` (text/primary), `Secondary`, `On block` (theme/on-block) and
`Error` (feedback/error). Every icon glyph is bound to it — Figma's
stand-in for CSS `currentColor`, which is what code already uses.
Components set the mode (Nav link, Message), so the colour survives an
icon swap; never override a glyph fill by hand. **Master theme rule:**
a component's master sets a Theme mode only when the code component
sets its own `data-line` — Hero and Bold Alert default to TTC base, Line
badge and Line chip per line, App bar always TTC base; everything else
(Status summary, On-colour button, Loading…) follows its section.

**When to tokenize (the recurring test):** before adding a token or
promoting a raw value to one, ask whether this value would ever need to
change independently of its neighbors — across a rebrand, a theme
switch, or a single-lever redesign like "make every button square." If
yes, tokenize it, even if only one thing uses it today. If a token would
be a straight pass-through with no transformation and no plausible
divergence, it's redundant — collapse it. This is what already justified
deferring the component token layer and `feedback/*-subtle` (until the Status Pill needed it); apply
it to every semantic-token decision in §4 going forward rather than
re-deriving the reasoning each time. See the 2026-08-30 decision log
entry.

---

## 3. Color Palette (current)

Finalized in Figma, on the **Colour Swatches** page, as instances of a
`Base Swatch Row` component (one row per hue, built from a `Base Colour
Swatch` component per step). Registered here from that source on
2026-08-17.

- **Brand hues:** red, yellow, purple, blue, green, orange.
- Each hue has 4 steps lighter and 4 steps darker than its base, i.e. a
  9-step ramp per hue (`{hue}-100` through `{hue}-900`), light to dark.
- **Neutral scale:** `neutral-50` through `neutral-900` (11 steps —
  `50`/`75` added 2026-08-30, see decision log), plus explicit `white`
  and `black` tokens.
- `neutral-500` is treated as the visual midpoint.
- Pure black is avoided for text/surfaces in favor of `neutral-900`.
- Alpha-based tokens are used for overlays and shadows (see §4).
- **Figma row labels:** each hue row in `Colour Swatches` carries a
  TTC-themed display name distinct from its token name here — Red,
  `Yonge Yellow`, `Danforth Green`, `Scarborough Blue`, `Sheppard
  Purple`, `Eglinton Orange`, and the neutral scale is `Tracks Grey`.
  Cosmetic only; token names in this doc (`red`, `yellow`, ...,
  `neutral`) are the ones that matter for code/naming (§8).

**Matched to the official TTC standards.** As of 2026-10-04 every
`500` step that represents a TTC colour equals its official value in the
TTC *Signage and Wayfinding Standards* (November 2023): `red-500` = TTC
Red (Pantone 485), `yellow-500` = Line 1 (Pantone 123), `green-500` =
Line 2 (Pantone 347), `blue-500` = Line 3 (Pantone 2194), `purple-500` =
Line 4 (Pantone 234), `orange-500` = Line 5 (Orange 021), and
`neutral-900` = TTC Black (Pantone Black C, RGB 10/11/12 — *not* pure
`#000000`). The blue ramp was regenerated around Line 3 blue in OKLCH,
keeping each step's lightness. On Figma's `Colour` page these are
grouped as **TTC official colours** (Brand + Subway lines), each swatch
pointing at the existing primitive. `colour/black` (`#000000`) is not a
TTC colour and nothing references it.

**Primitive values:**

| Step | red | yellow | purple | blue | green | orange |
|---|---|---|---|---|---|---|
| 100 | `#FFAEA8` | `#FFF38B` | `#ECB8D0` | `#B5D4F8` | `#C7E1B5` | `#FFE4BE` |
| 200 | `#FC897E` | `#FFE964` | `#DD8DB4` | `#87BDEF` | `#91CD7F` | `#FFD098` |
| 300 | `#F4665A` | `#FFDB2D` | `#CC649A` | `#5DA7E5` | `#60B960` | `#FDB975` |
| 400 | `#E9443A` | `#FED11C` | `#B83E80` | `#3494D8` | `#3BB154` | `#F6A155` |
| 500 | `#DA251D` | `#F8C300` | `#A21A68` | `#0082C9` | `#00923F` | `#EB8738` |
| 600 | `#C51414` | `#D7A300` | `#911661` | `#0879B4` | `#007E2D` | `#D27331` |
| 700 | `#AD0C14` | `#AF8000` | `#801359` | `#0A6E9E` | `#00691D` | `#B9602A` |
| 800 | `#950613` | `#875C00` | `#6F0F50` | `#0D6389` | `#005210` | `#A04E23` |
| 900 | `#7A0112` | `#5E3A00` | `#5D0C45` | `#0E5673` | `#003B07` | `#873D1C` |

| Neutral scale | Value |
|---|---|
| `white` | `#FFFFFF` |
| `neutral-50` | `#F2F3F4` |
| `neutral-75` | `#E5E6E8` |
| `neutral-100` | `#D8DADD` |
| `neutral-200` | `#B1B5BA` |
| `neutral-300` | `#8A9097` |
| `neutral-400` | `#646B74` |
| `neutral-500` | `#3E4750` |
| `neutral-600` | `#31363F` |
| `neutral-700` | `#23262E` |
| `neutral-800` | `#16171D` |
| `neutral-900` | `#0A0B0C` — official TTC Black |
| `black` | `#000000` |

**Figma variables:** all 67 values above (63 hue steps + `neutral-50` +
`neutral-75` + `white` + `black`) exist as variables in a single-mode
collection named `Primitives`,
grouped under `colour/{hue}/{step}` (e.g. `colour/red/100`,
`colour/neutral/900`), scope `ALL_SCOPES`. Every swatch `Sample` fill
across all 7 rows in `Colour Swatches` is bound to its matching variable
rather than a static hex fill — see 2026-08-19 decision log entry. A
second collection, `Tokens`, holds the semantic layer (§4) — see
2026-08-30 decision log entry.

---

## 4. Semantic Token Mapping (current)

Light mode. As of 2026-10-05 the `Tokens` collection holds **40
variables**: the 35 semantic colour tokens in the tables below, plus
five component tokens — `button/secondary/border` (§2) and the four
`route/*` badge colours (below). Each aliases another
variable — usually a `Primitives` colour, sometimes another semantic
token (`action/danger` → `feedback/error`) — except Overlay/Alpha, which
use raw values (see the decision log). `feedback/*-subtle` is
now defined (2026-10-05) for the Status Pill — it was held back until a
real component needed it, per §2's recurring test.

The `Tokens` collection also has a `Dark` mode, but every one of its 40
values is still identical to `Light` — an unedited placeholder, not a
designed theme. The token pipeline already builds it
(`theme-dark.css`); designing the values is §9, step 7.

**Text**

| Token | Maps to | Notes |
|---|---|---|
| `text/primary` | `neutral-800` | Body/heading text, on page/surface backgrounds. Deliberately not pure black or `neutral-900` — see 2026-08-18 decision log entry |
| `text/secondary` | `neutral-700` | Supporting text, captions |
| `text/disabled` | `neutral-400` | Disabled labels |
| `text/inverse` | `neutral-100` | Text on dark/filled surfaces |
| `text/on-color` | `white`, falls back to `neutral-900` | Text placed on top of a brand-color swatch/fill (buttons, badges, chips). Pick whichever of the two passes WCAG AA (4.5:1); prefer white when both pass. See 2026-08-18 decision log entry |
| `text/link` | → `text/primary` | Links: the body text colour plus an underline; blue is kept for Planned. See 2026-10-06 decision log entry |

**Surface**

| Token | Maps to | Notes |
|---|---|---|
| `surface/page` | `neutral-100` | App background |
| `surface/default` | `white` | Cards, inputs, base containers |
| `surface/subtle` | `neutral-75` | Nested/secondary containers, typically inside `surface/default`. Deliberately lighter than `surface/page` — read against white, not the page. See 2026-08-30 decision log entry |
| `surface/raised` | `white` + shadow token | Modals, popovers |
| `surface/inverse` | `neutral-900` | Dark panels, tooltips |

**Border**

| Token | Maps to | Notes |
|---|---|---|
| `border/default` | `neutral-300` | Standard dividers, input borders |
| `border/strong` | `neutral-500` | Emphasized borders |
| `border/focus` | `neutral-900` | Keyboard focus ring only, never decorative. Deliberately neutral, not a brand hue — see 2026-08-30 decision log entry. Drawn as a 2px ring outside a 2px `surface/default` gap (`focus-ring/gap`, `focus-ring/width`), so it stays visible on the black Primary button |

**Action**

| Token | Maps to | Notes |
|---|---|---|
| `action/primary` | `neutral-900` | Primary button fill. **Black, not brand red** — red is reserved for danger/error. See the 2026-10-04 "Primary is black" decision log entry |
| `action/primary-hover` | `neutral-800` | Hover/pressed get *lighter* — `neutral-900` is already the darkest step |
| `action/primary-active` | `neutral-700` | |
| `action/secondary` | `white` | Outlined Secondary button fill, paired with `button/secondary/border` (→ `border/strong`) |
| `action/secondary-hover` | `neutral-50` | |
| `action/secondary-active` | `neutral-75` | |
| `action/danger` | → `feedback/error` (`red-600`) | Destructive actions (Delete, Remove). Aliases the semantic error token — same signal, same red |
| `action/danger-hover` | `red-700` | |
| `action/danger-active` | `red-800` | |
| `action/disabled` | `neutral-75` | Flat and light so it never reads as an enabled button |

**Brand red's role:** TTC red (`red-500`, Pantone 485 C) is the *brand
accent* — cover, header route tracks, illustrations — not the action
colour.

**`action/danger` aliases `feedback/error`** rather than a primitive, so
a destructive button and an error message can never drift apart — see
the 2026-10-04 "`action/danger` semantic tokens" decision log entry.

**Feedback**

| Token | Maps to | Notes |
|---|---|---|
| `feedback/success` | `green-500` | |
| `feedback/warning` | `yellow-600` | Not 500 — usually fails contrast on white |
| `feedback/error` | `red-600` | Darker than `action/primary` to read distinctly |
| `feedback/info` | `blue-500` | |
| `feedback/success-subtle` · `warning-subtle` · `error-subtle` · `info-subtle` | `green-100` · `yellow-100` · `red-100` · `blue-100` | Status pill (and later alert) backgrounds. Use `text/primary` on them (10.1–15.7:1). Added 2026-10-05 |

**Route badges** (component tokens, added 2026-10-05)

| Token | Maps to | Notes |
|---|---|---|
| `route/regular` / `-text` | `red-500` / `white` | Bus and streetcar route numbers (4.9:1) |
| `route/express` / `-text` | `green-700` / `white` | Express (900-series) routes. `green-700`, not 500, so white passes AA (6.9:1) |

**Overlay / Alpha**

| Token | Value | Notes |
|---|---|---|
| `overlay/scrim` | `black @ 40%` | Modal backdrops |
| `overlay/hover` | `black @ 6%` | Hover wash over any surface |
| `shadow/default` | `black @ 12%` | Card elevation |

---

## 5. Typography (current)

Scale v1 — tokenized in Figma as of 2026-10-04 and laid out on the
`Typography` page as a specimen (font previews, body sizes × weights,
heading sizes) that uses its own text styles. See the 2026-10-03 and
2026-10-04 decision log entries.

**Families**

| Family | Role | Figma |
|---|---|---|
| Radio Canada Big | Headings | `typography/font-family/heading` |
| Radio Canada | Body, labels, UI text | `typography/font-family/body` (renamed from `Typography/default`) |

**Weights:** Regular 400, SemiBold 600, Bold 700. Headings use Bold;
body is shown in all three.

**Scale** (size / line height, px, rounded per §8):

| Style | Family | Size / LH |
|---|---|---|
| Heading XXL | Radio Canada Big Bold | 64 / 72 |
| Heading XL | Radio Canada Big Bold | 48 / 56 |
| Heading L | Radio Canada Big Bold | 32 / 40 |
| Heading M | Radio Canada Big Bold | 24 / 32 |
| Heading S | Radio Canada Big Bold | 20 / 28 |
| Body L | Radio Canada | 18 / 28 |
| Body M | Radio Canada | 16 / 24 |
| Body S | Radio Canada | 14 / 20 |
| Body XS | Radio Canada | 12 / 16 |

**Figma variables** (`Primitives` collection, single mode), named by
raw value rather than t-shirt size because headings and body share one
numeric scale:

- `typography/font-family/{body,heading}` — scope `FONT_FAMILY`
- `typography/font-size/{12,14,16,18,20,24,32,48,64}` — scope `FONT_SIZE`
- `typography/line-height/{16,20,24,28,32,40,56,72}` — scope `LINE_HEIGHT`
- `typography/font-weight/{regular,semibold,bold}` (400/600/700) —
  scope `FONT_WEIGHT`

Unlike the colour primitives (`ALL_SCOPES`, §3), these are scoped
narrowly: a number variable left at `ALL_SCOPES` would show up in every
numeric picker (radius, gap, width…).

**Figma text styles** — 22, every one with family, size, line height
and weight all bound to the variables above (no typed-in values):

- `Heading/{XXL,XL,L,M,S}`
- `Body/{L,M,S,XS}/{Regular,SemiBold,Bold}` — size first, then weight
- `Label/L` — 18/24 SemiBold, for large control labels (the Large
  button). Tighter line than `Body/L` so a 56px control stays compact
- `Documentation/{Section Title,Label,Caption,Caption Strong}` — for
  documentation pages only (specimen labels, etc.), deliberately kept
  out of the product type scale

No role tokens (e.g. `button/font-size`) yet — they wait for the
component that needs them, per §2's recurring test. A future
responsive (Mobile) variant would need role tokens in a multi-mode
collection, since `Primitives` is single-mode.

**Flagged for re-check once real components exist** (not blocking):
Body XS may only suit captions/labels, not paragraphs; Heading M and S
may be too close to need both.

## 6. Spacing & Radius (current)

Built in Figma 2026-10-04 and laid out on the `Spacing & Radius` page
as a specimen whose gaps, insets and radii are all bound to the tokens
they document. See the 2026-10-04 decision log entry.

**Primitives** (`Primitives` collection, named by raw value like the
typography primitives):

- `spacing/{0,2,4,8,12,16,20,24,32,40,48,64,80}` — 4px base unit, plus
  `2` for hairline adjustments. Scope `GAP`.
- `radius/{0,2,4,8,12,16,full}` (`Full` = 9999). Scope `CORNER_RADIUS`.
- `border-width/{1,2,4}`. Scope `STROKE_FLOAT`. `4` added 2026-10-05
  for the Alert's severity edge.

**Role tokens** (`Sizing` collection, single mode `Default`, every one
aliasing a primitive and carrying a one-line "use for…" description):

| Token | → Primitive | Use for |
|---|---|---|
| `gap/xs` | `spacing/4` | Tight groups: icon + label |
| `gap/s` | `spacing/8` | Related items in a row, e.g. a button group |
| `gap/m` | `spacing/16` | Stacked related items, e.g. form fields |
| `gap/l` | `spacing/24` | Groups within a section |
| `gap/xl` | `spacing/32` | Between sections in a card or panel |
| `gap/2xl` | `spacing/48` | Between major page sections |
| `inset/xs` | `spacing/4` | Compact chips, tags |
| `inset/s` | `spacing/8` | Small controls |
| `inset/m` | `spacing/16` | Default: inputs, cards |
| `inset/l` | `spacing/24` | Roomy containers: dialogs, panels |
| `inset/xl` | `spacing/32` | Page-level containers |
| `radius/control` | `radius/4` | **Controls family:** buttons, inputs, selects, checkboxes |
| `radius/container` | `radius/8` | **Containers family:** cards, tiles, popovers, dialogs |
| `radius/pill` | `radius/full` | Badges, tags, line bullets |
| `badge/size/small` · `default` · `large` | `spacing/20` · `24` · `32` | Line/route badge height (and line-badge width). Scope `WIDTH_HEIGHT` |
| `badge/padding-x/small` · `default` · `large` | `spacing/4` · `4` · `8` | Route badge side padding |
| `icon/size/small` · `default` · `large` | `spacing/16` · `20` · `24` | Icon sizes; Button binds them per size (Small · Default · Large) |
| `status-pill/padding-x` · `padding-y` · `gap` | `spacing/12` · `spacing/4` · `gap/s` | Status pill layout (28px tall with Body/S) |
| `input/padding-x/small` · `default` · `large` | `spacing/8` · `12` · `16` | Text field side padding |
| `input/padding-y/small` · `default` · `large` | `spacing/4` · `8` · `16` | Text field vertical padding — 28 / 40 / 56px tall, like the Button |

**Gap vs. Inset, not "padding":** *gap* is the space between items in
a container, *inset* the space inside one — mapping directly onto
Figma auto-layout gap and padding. "Padding" is avoided because it
implies four independent sides and means different things per platform.

**Radius by family:** a radius token names a *family of components*,
not a size. Controls and containers both use small values today, but
each family can change independently — making every control square is
one edit to `radius/control`. Buttons are deliberately in the Controls
family so they line up with inputs in forms.

**Not tokenized yet:** vertical padding inside controls (the specimen's
sample input/button use `spacing/8` directly) — it becomes a Button /
Input role token when those components are designed, per §2's
recurring test. Border widths are used as primitives directly (no role
tokens yet): `1` for borders and dividers, `2` for the badge ring, `4`
for the Alert edge.

---

## 7. Open Questions

None blocking. The two typography re-checks in §5 are tracked there.

---

## 8. Conventions & Naming

- **Figma variable names are all lowercase**, slash-grouped, words
  joined with hyphens: primitives `category/scale` (`colour/red/500`,
  `spacing/16`, `typography/font-size/16`), semantics
  `purpose/subpurpose` (`text/primary`, `action/primary-hover`,
  `gap/m`, `radius/control`), component tokens
  `component/part[/variant]` (`button/padding-x/default`). Figma *text
  style* and *component* names stay Title Case (`Heading/XXL`,
  `Body/M/SemiBold`, `Button`), following Figma convention.
- **CSS code names** — every variable carries a WEB code syntax, set by
  script from one rule: `var(--ttc-{type}-{name})`, lowercase kebab-case.
  The same rule will be Style Dictionary's name transform (§9, step 10),
  so Figma Dev Mode and generated CSS always match.

  | Figma | CSS | Rule |
  |---|---|---|
  | `colour/red/500` | `--ttc-color-red-500` | colour primitives → `color-` (US spelling in code) |
  | `text/primary` | `--ttc-color-text-primary` | `Tokens` colour semantics → `color-` + name |
  | `button/secondary/border` | `--ttc-button-secondary-border-color` | component colour tokens → name + `-color` |
  | `typography/font-size/16` | `--ttc-font-size-16` | typography primitives drop `typography/` |
  | `spacing/16` | `--ttc-space-16` | spacing primitives → `space-` |
  | `gap/m`, `inset/m` | `--ttc-space-gap-m`, `--ttc-space-inset-m` | spacing roles → `space-` + name |
  | `radius/control`, `radius/4` | `--ttc-radius-control`, `--ttc-radius-4` | everything else → name as-is |
  | `button/padding-x/default` | `--ttc-button-padding-x-default` | |

- **⚠️ The `--ttc-` prefix is temporary.** It's a placeholder until the
  rename to Trakki (see §1 and the 2026-10-27 naming entry); then change the prefix in the code-syntax script and the
  Style Dictionary config together and re-run both.
- Naming should stay consistent and predictable across all layers.
- When a value is computed rather than chosen directly (e.g. a
  line-height derived from a font-size × percentage), round it to a
  clean pixel number rather than checking in the precise decimal — a
  value like `21.6px` reads as a deliberate choice when it's really an
  artifact of one specific calculation. See the 2026-08-30 decision log
  entry.


**System map** (2026-10-06): [`system-map.md`](system-map.md) is generated
from the code by `npm run system-map` — every component and directive,
what it's built from and what uses it (including patterns), and every
token used by two or more components. *What's connected* lives there;
*why* lives in the decision log. A test fails while it's out of date.
Components that hold others through projection say so with a
`@contains` tag in their JSDoc.

**Writing — voice and tone** (2026-10-06): the source of truth is the
project skill [`.claude/skills/voice-and-tone/SKILL.md`](../.claude/skills/voice-and-tone/SKILL.md)
— a **content foundation**, like colour and type. One voice (clear,
direct, calm, local), with the tone changing by the reader's situation.
It covers rider-facing copy (tone by situation, rider-copy rules, the
transit word list) and every project document (tone by document, the
decision log template, mechanics such as Canadian spelling in prose and
US spelling in code). Agents load it automatically whenever they write.

---

## 9. Roadmap / Next Steps

1. ~~Build the neutral scale as a `Base Swatch Row` instance~~ — done
   2026-08-17. `white` and `black` were deliberately left out of this row
   and are planned as their own separate row.
2. ~~Create the primitive color variable collection (`Primitives`,
   grouped under `Colour/`) and bind the §3 values to it~~ — done
   2026-08-19.
3. ~~Define semantic tokens in Figma per §4, Light mode~~ — done
   2026-08-30.
4. ~~Resolve open questions in §7~~ — done 2026-08-30.
5. ~~Run contrast checks; revise values where they fail~~ — done
   2026-08-18, see decision log. `text/on-color` is now modeled as a
   single `Tokens` variable (`white`) with its 3-swatch exception
   documented rather than automated — done 2026-08-30, see decision log.
6. ~~UI test frame using only semantic tokens~~ — **retired
   2026-10-04.** Started 2026-08-30 and built up to the Surface and
   Border groups; the Button documentation page (Variants & states,
   Ready-made examples) and the foundation specimen pages now do its
   job with real components, so the frame was moved to `::Archive::`
   instead of being finished.
7. Add Dark mode by remapping semantic tokens to different primitives.
   (A placeholder `Dark` mode already exists in Figma, identical to
   `Light` — see §4.)
8. ~~Typography and spacing tokens~~ — done 2026-10-04. Typography:
   scale v1 as Figma variables + fully-bound text styles (§5).
   Spacing and radius: primitives plus gap/inset/radius role tokens in
   the new `Sizing` collection (§6). Both have specimen pages.
9. **In progress** — component design in Figma. Button done
   2026-10-04: 30 variants (Variant × Size × State) fully bound to
   tokens, on a documentation page that is the template for every
   future component (`Component Header` — a reusable component on the
   `Base` page with a vertical route track and status badges →
   Variants & states → Ready-made examples → Usage → Specs).
   **Line Badge** and **Status Pill** done 2026-10-05 (Figma + Angular), the first
   components picked by the TTC website audit — the audit, findings and
   build order live in the Notion *Component Roadmap* page. **Line
   Status Board** done 2026-10-05 (Figma + Angular): a header (heading +
   "Updated …") over one row per line or station — line badge, name,
   status pill, optional detail line (cause · timing); built only from
   existing tokens and components. **Alert** done 2026-10-05 (Figma +
   Angular): Default (white card, severity-colour edge) and Bold (line
   block via Theme tokens), a Status pill for severity, optional line
   badge. **Line page structure (2026-10-05):** status summary in the Hero,
   then **Now** (active alerts), Stations, **Upcoming** — see the
   `LS — Line page structure` exploration (LS-A); tabs and alert look still
   open. **All alerts structure (2026-10-06, AA):** TTC-base Hero →
   summary for my lines → line chips + Step-free chip → grouping switch →
   groups with counts → alerts → links to line pages. Every count equals
   what's shown below it; the default grouping is decided once on page
   load (by type with saved lines, by line on a first visit), the rider's
   own choice wins; subway only until the surface-routes milestone.
   **Count Badge** done (Figma + Angular): a lozenge, always wider than
   tall — circles mean lines, rectangles routes; announced with its noun.
   **Accessibility Status** done (Figma + Angular): one elevator or
   escalator — what and where, a Status pill (Out of service · Planned
   work · In service), what to do instead, until when. Plain on purpose.
   **Segmented Control** done (Figma + Angular): the grouping switch —
   2–4 options, exactly one chosen; selected is TTC black, like a checked
   checkbox; a radio group of native radios (`ttcSegment`). Changes how
   content is shown, never what — filters are Line chips.
   **All Alerts pattern** done (Figma + Storybook *Patterns/All Alerts*):
   By type, By line and All clear. Each group is a station on the route
   track; elevators get their own group; By line links each group to its
   line page (a plain link until there's a Link component). **Line chip**
   gained `icon` for the one chip that isn't a line — Step-free (elevator
   icon, TTC base theme).
   **Link** done (Figma + Angular): `<a ttcLink>` on a real anchor —
   Inline or Standalone (SemiBold + arrow), Default or On colour; body
   text colour + underline; the arrow slides 4px on hover (off under
   reduced motion). Used in All alerts → By line.
   **Union station page (decided structure, 2026-10-06, US):** Hero →
   step-free summary (the station's step-free status) → elevators and
   escalators → lines at this station → entrances (Card) → more info
   (Accordion). No tabs. **Accordion** done (Figma + Angular): native
   `<details>`/`<summary>`; the caret sits in a ringed station that fills
   with the line colour when open. **Card** done (Figma + Angular): a
   white card with a heading, one to three `Card detail`s (icon + one
   line, read as a list) and optional content; a 4px top edge in
   `theme/accent` (decorative). Used for the entrances.
   **Union Station pattern** done (Figma + Storybook *Patterns/Union
   Station*): Elevator out of service and All working. The summary shows
   the station's step-free status (the pill reads "Out of service" or "In
   service"); when every elevator and escalator works, the list folds
   into one Accordion row. Step 2 now has three screens (Line page, All
   alerts, Union station). **Step 2 done (2026-10-06):** what the system
   was missing is in the Notion Component Roadmap (Step 2) — top gap: a
   section on the route track is rebuilt by hand on every screen.
   **Track Section** done (Figma + Angular): `<ttc-track-section heading
   count countLabel>` — Heading/M with optional `[lead]` (a Line badge),
   Count badge and `[action]` (a Link), the content, a Route track
   station centred on the heading. With no heading the content is the
   row (no top padding) and the station meets its first line — except a
   boxed Message or Loading, which gets `inset/m` above it, and the
   station meets the Message heading. All three
   patterns are rebuilt with it, in code and Figma.
   **Mobile-ready screens** done (2026-10-07): `Layout` tokens (Phone /
   Wide, §2) drive the Route track, Track section, Hero and Status
   summary; title rows wrap instead of squeezing (Alert, Accessibility
   status, Line status row and board, Track section heading); Line,
   All alerts and Union station checked at 375 and 320 with no sideways
   scroll, with phone frames in Figma and phone stories in Storybook.
   **Step 4 — showcase app.** M0: name decided (Trakki, 2026-10-27); the rename waits until before deploy.
   **M1 built (2026-10-07):** `projects/transit-app` (Angular, zoneless,
   standalone) imports `ttc-ds` from its build. Data: domain types →
   `TransitDataSource` → `FixtureDataSource` (typed fixtures, async with a
   short delay), chosen once by `provideTransitData()`; five demo
   scenarios in the URL (normal morning · Line 2 disruption · elevator out
   at Union · after 1:30 am · connection problem). Routes `/alerts`,
   `/lines/:id`, `/stations/:id` (data-driven versions of the three
   patterns), `/my-lines` and `/plan` (Coming soon until M2 / M4). Shell:
   skip link, focus to the page `h1` and an announcement on navigation,
   Demo `<dialog>`, a "not affiliated with the TTC" footer. New library
   components: **App bar** (+ `Nav link`, and a bottom **Tab bar** on a
   phone), **Message** (Info · Error) and **Loading**; the Hero gained
   `headingLevel` (an app page's title is its `h1`). The breakpoint ships
   as `ttc-ds/styles/_breakpoints.scss` for components and consumers.
   Figma: App Bar and Message & Loading pages; a separate **app file**
   (team Playground) holds the app's screens, built from the published
library (phone and wide: All alerts, Line 2, Union). Deploy: a
   manual-only GitHub Pages workflow. **M1 done.**
   **M2 — Home / My lines (2026-10-07):** `/` is the rider's own lines.
   First visit: pick them (Line chips, saved at once) and an "I need
   step-free routes" checkbox. Then: summary for their lines; with the
   step-free preference, Elevators come **first**; "Now on your lines"
   shows the alerts or a warm all-clear (Message **Success**); a "Your
   lines" board; Edit my lines. Line pages get an **"Add to My lines"**
   toggle (Button `pressed` → `aria-pressed`). Preferences are their own
   store (`Preferences`, localStorage behind an injection token; works
   when storage is blocked, just forgets on reload). Figma: Message
   Success variant and an Icon colour Success mode. **Home journey
   reviewed (2026-10-27)** — two gaps, both in M2: a **Coming up**
   section at the bottom of Home (planned closures on the rider's lines,
   with dates, as on the Line page), and a **tertiary Button** (underlined
   label, no fill) for quiet actions like "Edit my lines", replacing a
   hand-styled button. **Coming up built (2026-10-27):** last on Home,
   planned closures on the rider's lines only, the Line page's section
   as it is (Track section + Count badge + Alert); checked at 320, 375
   and 1280. **Button `tertiary` built (2026-10-27):** an underlined
   label (1px, 2px on hover, 4px offset), no fill or border, the full
   button padding; pressed uses `action/secondary-active`; on colour the
   label is `theme/on-block` (code only for now). Figma: 15 Tertiary
   variants in `Button`, documented. "Edit my lines" uses it. **App file
   Home screens built (2026-10-28):** first visit, normal (Line 2, with
   Coming up) and step-free first (Lines 1 and 2), phone and wide, from
   the published library; app audit clean. **Journey — Daily commuter
   prototype built (2026-10-29):** on the app file's Flows page, phone
   only — first visit (pick Line 2) → Home in the Line 2 disruption
   scenario → Line 2 page, as in the Notion journey. **M2 done.**
   **Status summary band (decided):** a thin `theme/subtle` band
   joined to the Hero, on the route track — AC-2c with active alerts
   below it, AC-2b (one calm row) when all is good. **Active alerts
   (decided):** plain, a station each on the track (LP-A). Parked
   refinements live in the Notion *Ideas* database. **Built as real pieces
   (2026-10-05):** `Route Track` (motif), `Status Summary`, Alert
   `Plain`, and the **Line Status** pattern (Figma `::Patterns::`,
   Storybook Patterns/Line Status). **Components vs patterns:** a
   component when it's reused with its own logic; a pattern (documented
   recipe) when it's a page-level arrangement.
   **Form elements (2026-10-05):** **Text Field** done (Figma + Angular) —
   label, input, hint or error; sizes line up with the Button; focus = the
   two-layer ring plus `theme/focus-accent` on the border (the one
   playful detail). Native `<input ttcInput>` projected, so Angular forms
   work unchanged. **Field group** done (Figma + Angular, 2026-12-16) —
   `<ttc-field-group>`, a native fieldset and legend with one hint or error
   above the options; it arranges them Stacked, or in a Row that swipes on a
   phone and wraps from 768px. **Form layout** (same day) is a pattern, not a
   component: one column, one main button, errors next to what's wrong, and
   focus on the first field with a problem (design in
   `docs/superpowers/specs/2026-12-16-field-group-form-layout-design.md`).
   **Checkbox & Radio** done (Figma + Angular) — conventional
   on purpose; the selected radio is a station (4px TTC-black ring, the
   line's tint inside). Creativity for selection goes to **line filter
   chips**: **Line Chip** done (Figma + Angular) — a pill with the line
   badge and name; selected fills with the line's colour, rings the badge
   and adds a check; checkbox or radio inside. **M3 — Route diagram (2026-12-09):** `<ttc-route-diagram>` and the Figma
   `Route Diagram` page — the whole line on a phone, quiet stretches folded,
   each affected stretch one neutral block, elevator outages on their own
   rows for step-free riders. On the app's Line page and in the Line Status
   pattern (design in
   `docs/superpowers/specs/2026-12-08-route-diagram-design.md`).
   **App file updated (2026-12-09):** the diagram on the Line 2 screens and
   the Dufferin elevator on the Home disruption screens; app audit clean.
   **M3 done.** **Combobox (M4, 2026-12-09):** `<ttc-combobox>` and the
   Figma `Combobox` page — Text Field with suggestions on Angular Aria; each
   shows its line and elevator state, and the count is announced.
   **Trip Line (M4, 2026-12-10):** `<ttc-trip-line>` and the Figma
   `Trip Line` page — one trip drawn as a line, built on the route diagram's
   rows.
   **M4 — Trip planner (2026-12-10):** `/plan` — pick two subway stations,
   learn first whether the trip is step-free today, then read it as a line;
   a broken elevator comes with a way around and an Undo. The trip is in the
   address. Stations only: no place search or travel minutes (design in
   `docs/superpowers/specs/2026-12-09-trip-planner-design.md`). App file:
   four Plan screens, phone and wide; app audit clean. Tried on a phone by
   the owner. **M4 done.**
   **Current area:** design system (§1). The order of work is on the Notion
   [Now](https://app.notion.com/p/407ad8c9fe9f8122bdd4ced0a6f5eeae) page.
   Open follow-ups: Line 6 (Finch West)
   colour + Theme mode; the Hero eyebrow bullet could use
   `<ttc-line-badge>`; an Anatomy section for Button and Hero; Dark mode
   values (step 7).
   **Doc page structure (2026-10-05)** — every component page, in this
   order: **Variants** (always) · Anatomy (optional, 3+ parts) · Themes
   & tones (optional, only if it reacts to Theme modes) · **Examples**
   (always) · **Usage** (always) · **Accessibility** (always: contrast,
   colour-not-alone, focus, what a screen reader says) · **Specs**
   (always: token table ending with a **Code** row — the matching
   selector and inputs). Optional sections keep their slot. Sections are
   **stations on the route track**: the header's track continues down
   the left edge in charcoal (`colour/neutral/600`) once it leaves the
   black header, with a blank 48px station (white, 10px ring in the track's
   charcoal — the header station's shape, which stays red) level with
   each section title; the section number sits **next to the title**,
   same text style, in neutral-400, unpadded ("1 Variants"); the body is
   inset 128px to clear it. Exploration: `DT — Doc template` page
   (DT-A numbered rules vs DT-D stations). The header's code badge reads
   "Code" (not "Angular") — framework-neutral, like the Code row.
   Header badges: Draft on `colour/neutral/100`; done badges (Figma,
   Code) on `colour/green/200` with the Phosphor `check` icon (Bold,
   16px) — never a ✓ glyph; Code — not started on `colour/neutral/700`.
   **Variant grid rule:** every component page shows its component
   set inside a `Variant grid` — the set keeps Figma's own dashed
   component-set outline (`#9747FF`, 6/4 dash, radius 8), property
   values label the rows and columns (`Size=Large`), and a one-line
   `Property summary` (Figma properties + Angular inputs) sits below.
   Copy the Button page's structure, not the Hero page's (Hero has no
   variants).
   **Template rule:** everything below the header — including
   full-width components like `Hero` — sits inside the page padding
   (60px each side); examples never bleed edge to edge.
   **Doc sync rule (2026-10-06):** a doc page follows its component.
   After any component change, its page is re-checked — property
   summary, Specs tokens, Accessibility numbers (calculated, never
   typed), Code row, stations, header badges — with the read-only
   `scripts/figma-doc-audit.js`; before a commit, every component page.
   **Change cycle (2026-10-15):** every design system change runs the
   project skill `ds-change` — a written brief (what changes, what stays
   fixed, which shared parts it touches), checks by type of change, and
   a close-the-loop list (docs, system map, publish → app file accepted →
   `scripts/figma-app-audit.js`, Notion).
   **Decisions only:** a doc page shows the decided component.
   Side-by-side option comparisons live on an `::Explorations::` page.
   An alternative that should stay available becomes a **variant**
   (as Alert's Default / Bold expressions are); otherwise it stays
   parked on the Explorations page until it's decided.
10. **In progress** — implementation in Angular. **First slice done
    2026-10-04:** the token pipeline below runs end to end, and Button
    is implemented (`projects/trakki-ds`), unit-tested and in Storybook,
    matching the Figma component 1:1. Step-by-step guide:
    [`token-pipeline.md`](token-pipeline.md). Token pipeline: Figma Variables → a
    `tokens/.figma-raw.json` pull → a sync script transforming it into
    `tokens/*.json` (mirroring the `Primitives`/`Tokens`/`Sizing`
    collection split in §2) → [Style Dictionary](https://styledictionary.com/)
    compiling those into CSS custom properties, consumed by Angular
    components as `var(--...)` — never a hardcoded value. See the
    2026-08-30 decision log entry. **Component approach:** all styling is
    hand-built on the tokens; simple components (Button, Input, Card,
    Badge, Alert) are built entirely by hand, while complex-interaction
    components (Menu, Combobox, Tabs, Dialog, Tooltip) use a headless
    library for keyboard/focus/ARIA behaviour: Angular Aria
    (+ Angular CDK), kept inside the library's own components. See the
    2026-10-04 and 2026-12-09 decision log entries. **Icons:** a curated [Phosphor](https://phosphoricons.com)
    set (MIT) — `icons/icons.json` lists the icons we use;
    `npm run icons:build` generates `<ttc-icon>`'s data, so only those
    ship. See the 2026-10-05 decision log entry.
11. Storybook or docs site — Storybook covers every built component
    (Button, Hero, Line Badge, Status Pill, Line Status Board, Alert, Status
    Summary), Foundations/Icons, Foundations/Route Track, Patterns/Line Status and
    Foundations/Themes; a fuller docs site is still to come. Planned
    (Notion roadmap → Docs site): a generated **Foundations → Tokens** page
    (every token with value, theme values and description, plus a *Used by*
    column from the system map) and a **"How it fits together"** page (the
    system map with a generated components → patterns diagram).

---

## 10. Design-Decision Workflow (Figma ↔ code)

Once real components exist (§9, step 9+), this project becomes a
two-way sync between Figma and code, not a one-time export. Which side
settles a question depends on *what kind of thing* answers it, not on
which property is changing:

- **Value question — resolve in Figma first, then port into code.**
  Whenever the answer comes from comparing static values or matching an
  existing pattern (e.g. "hover should be one step darker than the base
  color, the same progression the primary action already uses"), Figma's
  variable system is built for exactly this kind of comparison. This
  covers most color/spacing/sizing decisions, including hover/active
  state values.
- **Code-first question — resolve in code/Storybook, then port the
  result back into the Figma component's variants.** Only when the
  answer depends on something Figma's static variants genuinely can't
  show: real-time behavior under an actual pointer/keyboard (does a
  focus ring read as intended while tabbing?), transition timing, or
  anything else that isn't just "which token."

Don't let the two drift — a token or state fixed in one place should be
mirrored in the other in the same change. See the 2026-08-30 decision
log entry.
