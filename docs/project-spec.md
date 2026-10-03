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

**When to tokenize (the recurring test):** before adding a token or
promoting a raw value to one, ask whether this value would ever need to
change independently of its neighbors — across a rebrand, a theme
switch, or a single-lever redesign like "make every button square." If
yes, tokenize it, even if only one thing uses it today. If a token would
be a straight pass-through with no transformation and no plausible
divergence, it's redundant — collapse it. This is what already justified
deferring the component token layer and `feedback/*-subtle` above; apply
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
  `neutral`) are the ones that matter for code/naming (§6).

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
| `neutral-900` | `#09090B` |
| `black` | `#000000` |

**Figma variables:** all 67 values above (63 hue steps + `neutral-50` +
`neutral-75` + `white` + `black`) exist as variables in a single-mode
collection named `Primitives`,
grouped under `Colour/{hue}/{step}` (e.g. `Colour/red/100`,
`Colour/neutral/900`), scope `ALL_SCOPES`. Every swatch `Sample` fill
across all 7 rows in `Colour Swatches` is bound to its matching variable
rather than a static hex fill — see 2026-08-19 decision log entry. A
second collection, `Tokens`, holds the semantic layer (§4) — see
2026-08-30 decision log entry.

---

## 4. Semantic Token Mapping (current)

Light mode. Built in Figma as of 2026-08-30 — 27 variables in the
`Tokens` collection's `Light` mode, each aliasing a `Primitives`
variable (except Overlay/Alpha, which use raw values — see the decision
log). `feedback/*-subtle` and any component-role tokens are
deliberately excluded, per §2's recurring test.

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
| `surface/subtle` | `neutral-75` | Nested/secondary containers, typically inside `surface/default`. Deliberately lighter than `surface/page` — read against white, not the page. See 2026-08-30 decision log entry |
| `surface/raised` | `white` + shadow token | Modals, popovers |
| `surface/inverse` | `neutral-900` | Dark panels, tooltips |

**Border**

| Token | Maps to | Notes |
|---|---|---|
| `border/default` | `neutral-300` | Standard dividers, input borders |
| `border/strong` | `neutral-500` | Emphasized borders |
| `border/focus` | `neutral-900` | Keyboard focus ring only, never decorative. Deliberately neutral, not a brand hue — see 2026-08-30 decision log entry |

**Action**

| Token | Maps to | Notes |
|---|---|---|
| `action/primary` | `red-500` | Primary buttons/links. Confirmed against TTC's official brand red (Pantone 485 C / `#DA251D`) — see 2026-08-30 decision log entry |
| `action/primary-hover` | `red-600` | |
| `action/primary-active` | `red-700` | |
| `action/secondary` | `neutral-200` | Secondary button fill |
| `action/secondary-hover` | `neutral-300` | |
| `action/disabled` | `neutral-300` | |

**No `action/danger` token.** A future destructive button (Delete,
Remove) reuses `feedback/error`, not a new hue or tier — see 2026-08-30
decision log entry.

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
- When a value is computed rather than chosen directly (e.g. a
  line-height derived from a font-size × percentage), round it to a
  clean pixel number rather than checking in the precise decimal — a
  value like `21.6px` reads as a deliberate choice when it's really an
  artifact of one specific calculation. See the 2026-08-30 decision log
  entry.

---

## 7. Roadmap / Next Steps

1. ~~Build the neutral scale as a `Base Swatch Row` instance~~ — done
   2026-08-17. `white` and `black` were deliberately left out of this row
   and are planned as their own separate row.
2. ~~Create the primitive color variable collection (`Primitives`,
   grouped under `Colour/`) and bind the §3 values to it~~ — done
   2026-08-19.
3. ~~Define semantic tokens in Figma per §4, Light mode~~ — done
   2026-08-30.
4. ~~Resolve open questions in §5~~ — done 2026-08-30.
5. ~~Run contrast checks; revise values where they fail~~ — done
   2026-08-18, see decision log. `text/on-color` is now modeled as a
   single `Tokens` variable (`white`) with its 3-swatch exception
   documented rather than automated — done 2026-08-30, see decision log.
6. **In progress** — a `UI Test Frame` Figma page was started
   2026-08-30, built incrementally alongside the semantic-token review
   (§4) rather than as a single later pass. Surface group done (a
   `surface/page` background containing a `surface/default` card with a
   nested `surface/subtle` block, a `surface/raised` example with a
   bound `shadow/default` effect, and a `surface/inverse` panel — all
   fills/text bound to semantic variables, no hardcoded values). Border
   group done (three boxes on `surface/default` demonstrating
   `border/default`, `border/strong`, `border/focus`). Action/Feedback/
   Overlay groups, plus buttons, text hierarchy, input, alert, tabs, and
   nav item, get added as each is reviewed.
7. Add Dark mode by remapping semantic tokens to different primitives.
8. Typography and spacing tokens — spacing/radius tokens go in a new
   `Sizing` collection (§2), not into `Tokens`.
9. Component design in Figma.
10. Implementation in Angular. Token pipeline: Figma Variables → a
    `tokens/.figma-raw.json` pull → a sync script transforming it into
    `tokens/*.json` (mirroring the `Primitives`/`Tokens`/`Sizing`
    collection split in §2) → [Style Dictionary](https://styledictionary.com/)
    compiling those into CSS custom properties, consumed by Angular
    components as `var(--...)` — never a hardcoded value. See the
    2026-08-30 decision log entry.
11. Storybook or docs site.

---

## 8. Design-Decision Workflow (Figma ↔ code)

Once real components exist (§7, step 9+), this project becomes a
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

---

## Decision Log

### 2026-08-30 — Added `neutral-50` and `neutral-75` primitives

**Decided:** Two new steps, `neutral-50` (`#F2F3F4`) and `neutral-75`
(`#E5E6E8`), added to the neutral scale between `white` and
`neutral-100`. Values computed by continuing the existing ramp's own
per-channel delta pattern (each light-half step drops ~37-39 points per
RGB channel) rather than picked freehand, keeping the same slight
cool/blue-grey tint already present at every other step.

**Why:** Prompted by reviewing the draft §4 semantic tokens before
building them in Figma — `surface/subtle` (`neutral-200`,
`#B1B5BA`) is a fairly dark, saturated grey for something meant to read
as a subtle nested-container background, and there was no finer step
available between `white`/`neutral-100` and it. This is the same idea a
sibling project uses its own `Neutral/50`/`Neutral/75` steps for
(subtle hover/pressed washes) — adopted generically, not copied
verbatim. `surface/subtle`'s actual value isn't reassigned yet; that's
a separate semantic-token decision to make now that a finer option
exists.

**Figma implementation notes:**
- The `Base Swatch Row` master component (on the `Base` page) was
  extended to 11 swatch slots (`100`-`900`, then `50`, `75` appended at
  the end), default `visible: true` on the two new slots — matching the
  same default-visible, hide-per-row-that-doesn't-need-them convention
  a sibling project uses for its own equivalent component, chosen so
  only the 6 rows that *don't* need the extra steps carry an override,
  rather than the reverse.
- **Root-caused a real Plugin-API gotcha in the process:** inserting a
  newly-cloned child at a non-terminal index (`insertChild(0, clone)`,
  putting the new slots *before* the existing 9) silently failed to
  propagate to any instance of the component — not the already-placed
  rows, and not even a brand-new instance created fresh afterward.
  *Appending* new children instead (`appendChild`, adding them *after*
  the existing 9) propagated correctly and immediately, to both
  existing and new instances, confirmed by cross-checking against a
  sibling project's own equivalent component (which extends its swatch
  row the same append-only way and propagates correctly). The two
  broken front-inserted slots were removed and re-added via append.
- **Consequence:** the master's own child order is now `100`...`900`,
  `50`, `75` — not light-to-dark. This doesn't matter for the 6
  brand-hue rows (their extra 2 slots stay hidden via a per-instance
  override), but it does for Neutral, which needs `50`/`75` to read
  *first*, left of `100`. Reordering an instance's children risks the
  same propagation failure as the original front-insert, so the Neutral
  row was detached from the component and its 11 swatches rebuilt
  directly in the correct visual order — the one row that no longer
  syncs with the master, which is an acceptable, deliberate tradeoff
  since it's already the one row that diverges from the shared 9-step
  shape.
- The row's own container auto-grows to fit its content (it's an
  auto-layout frame), but its ancestors (`Colour Swatches`,
  `677:520`'s canvas frame) were fixed-width and needed manually
  widening (1414px → 1624px) to avoid clipping the now-wider row.
- The Neutral row's actual Figma label is `Tracks Grey` (see §3) —
  preserved through the rebuild.
- **Right-aligned the swatch group so every row's right edge lines up**,
  regardless of how many swatches it shows. The master's row container
  changed from hug-width/left-aligned to a fixed width (1504, matching
  the widest row's real content need) with `SPACE_BETWEEN` alignment —
  the row label stays pinned left, the swatch group hugs its own
  visible content but gets pushed flush against the row's right edge.
  This propagated correctly to the 6 brand-hue instances (a simple
  property change on an existing node, unlike the child-insertion
  gotcha above) and now matches the Neutral row's right edge exactly
  (1484 within each row's local coordinates). Matches the same
  fixed-width-plus-space-between pattern a sibling project's equivalent
  component uses.

### 2026-08-30 — Destructive buttons will reuse `feedback/error`, not a new `action/danger` token

**Decided:** When a destructive button (Delete, Remove, etc.) is
eventually built, its fill reuses `feedback/error` (`red-600`). No new
`action/danger` semantic token, no new hue, no new primitive.

**Why:** TTC's brand color is red, and `action/primary` (`red-500`) is
that brand red — which creates a real tension with red's near-universal
UI convention as "danger." In practice this isn't a problem for most
red buttons: users disambiguate primary CTAs by label/context, not hue
alone (Netflix's red "Play" button doesn't read as alarming). The one
place the tension is real is a genuinely destructive *button*, since
buttons are the one component type where `action/primary` and a
danger treatment would compete for the same visual slot — an alert
banner never has this problem, since it's never confused with a button
in the first place.

The fix already exists in the system, just not yet applied to buttons:
`feedback/error` (`red-600`) was already chosen specifically to read
distinctly from `action/primary` (`red-500`) — see its existing "darker
than `action/primary` to read distinctly" note in §4. A destructive
button and an error banner are conceptually the same signal ("pay
attention, this matters") applied to two different component types, so
reusing the value rather than inventing a second one is the correct
move, not a shortcut.

**Mechanism:** implemented as a component-role token
(`button/danger/background → feedback/error`) once Button is actually
built (§7, step 9) — not created now, since the component-role tier
itself is deferred until a real component needs it (see the earlier
2026-08-30 entry on the component token layer). What's decided here is
the *value* it will point to, so this doesn't need re-litigating when
Button design starts.

**Also noted, not tokenized:** real products with this exact problem
(most red-branded apps) pair destructive actions with a confirmation
step, not color alone, since color is a weak signal on its own. Worth
carrying into Button's eventual UX design, not a token decision.

### 2026-08-30 — `border/focus` revised to `neutral-900`, not `blue-500`

**Decided:** `border/focus` now maps to `neutral-900` (`#09090B`),
replacing `blue-500` (`#1D7FDA`).

**Why:** Found during the Border-group review. `blue-500` isn't a
generic accent in this palette — per §3's Figma row labels, it's
specifically `Scarborough Blue`, one of six hues each representing a
single TTC subway line. A focus ring is universal chrome that shows up
on every interactive element regardless of context; using one line's
thematic color for it borrows that line's identity for something that
has nothing to do with it. A neutral is the more honestly "brand-
neutral" choice, and `neutral-900` specifically keeps two properties
`blue-500` had going for it: it stays visually distinct from
`action/primary`/`feedback/error` (both red, so focus still can't read
as "something's wrong"), and it's genuinely closer to TTC's actual core
identity — black is as much a part of TTC branding as red, where blue
was only ever a secondary, line-specific accent. Uses `neutral-900`
rather than literal `black`, consistent with §3's existing "avoid pure
black" rule.

**Known tradeoff, deliberately deferred:** a near-black ring has
excellent contrast on `surface/page`/`surface/default` (the overwhelming
majority of cases) but would be close to invisible on `surface/inverse`
(dark panels). Nothing in the system currently puts a focusable element
on a dark surface. Per the recurring test (§2), not building a second
`border/focus-inverse` token now for a need that doesn't exist —
revisit only if a real dark-background interactive component appears.

### 2026-08-30 — `surface/subtle` revised to `neutral-75`, not `neutral-200`

**Decided:** `surface/subtle` now maps to `neutral-75` (`#E5E6E8`),
replacing `neutral-200` (`#B1B5BA`).

**Why:** Found during the post-build semantic-token review. "Nested/
secondary containers" almost always sit *inside* `surface/default`
(white) — a code block, a disabled-looking input, a table stripe — not
directly against the page. Measured against white, `neutral-200` was a
78-point-per-channel jump, reading as a hard, deliberate block rather
than "subtle." `neutral-75` (added specifically to make this fix
possible — see the entry above) is a 26-point jump: visible enough to
register as a distinct region, gentle enough to earn the name. This
does mean `surface/subtle` is now *lighter* than `surface/page`
(`neutral-100`) rather than darker, which is correct rather than a
regression — a subtle nested container is read against white, where
"slightly less white" is the right metaphor; "darker than the page"
was describing a different, more sunken/well-like surface that nothing
currently asks for.

**Considered and rejected:** `neutral-50` (`#F2F3F4`) — only 13 points
off white, borderline imperceptible on a real screen, and
`overlay/hover` (`black @ 6%`) already covers "barely-there wash" for
any surface via alpha. No unclaimed use case yet, so it stays an
available primitive rather than a surface token, per the recurring
test (§2).

### 2026-08-30 — Started the `UI Test Frame` Figma page, incrementally

**Decided:** §7 step 6 (a UI test frame using only semantic tokens)
starts now, built up alongside the semantic-token review instead of as
one later pass. A new `UI Test Frame` page holds a `Semantic Tokens —
Surface` frame: an outer `surface/page`-filled container with a
`surface/default` card (containing a nested `surface/subtle` block), a
`surface/raised` example with `shadow/default` bound as a real
`DROP_SHADOW` effect color, and a `surface/inverse` panel. Every fill
and text color in the frame is bound to a semantic variable — nothing
hardcoded, per step 6's own requirement.

**Why:** The alternative — a one-off "Surface Patterns" page reviewed
now, discarded, and a separate real UI test frame built later at step
6 — is redundant work for no benefit. Building the real thing
incrementally means each semantic-token group gets validated visually
as it's decided (this is what caught `surface/subtle` reading as too
strong at `neutral-200`, since it's easy to misjudge a hex value in
isolation), and step 6 is simply *done* once every group and component
has been added, rather than restarted from scratch.

**Status:** Surface group done. Border, Action, Feedback, and Overlay
groups get added as each is reviewed; buttons, text hierarchy, input,
alert, tabs, and nav item get added once Component design (§7, step 9)
starts producing something to test against.

**Correction:** the frame's text was initially built with Inter (a
guessed default) instead of the project's actual font. A
`Typography/default` primitive already exists (`Primitives`
collection, value `Radio Canada`) and is what every other text node in
the file already uses (swatch labels, the page header). Fixed by
switching every text node to `Radio Canada` and binding `fontFamily` to
that variable rather than hardcoding the family name — the same
"bind to a variable, don't hardcode" rule already applied to every
color in the frame, just for typography.

### 2026-08-30 — Semantic tokens built in Figma, Light mode

**Decided:** All 27 semantic color tokens from §4 now exist as Figma
variables in the `Tokens` collection, whose single mode was renamed
`Mode 1` → `Light` (done ahead of Dark mode, §7 step 7, since Figma mode
renames preserve IDs and cost nothing to do early). Every value was
spot-checked against §4 by resolving each variable back to its bound
primitive; all 27 matched exactly.

**How each group was built:**
- **Text, Surface, Border, Action, Feedback** (23 tokens): each is a
  `VARIABLE_ALIAS` pointing at the matching `Primitives` variable —
  never a duplicated raw hex, so a primitive edit still propagates.
  Scoped narrowly per the 2026-08-19 entry's own guidance for semantic
  tokens (`TEXT_FILL` for Text, `FRAME_FILL`+`SHAPE_FILL` for Surface,
  `STROKE_COLOR` for Border, `ALL_FILLS`+`STROKE_COLOR` for
  Action/Feedback, since those apply to both fills and borders/outline
  variants) — not `ALL_SCOPES`.
- **Overlay/Alpha** (`overlay/scrim`, `overlay/hover`, `shadow/default`,
  3 tokens): raw RGBA values (black at 40%/6%/12%), not aliases. A
  Figma `VARIABLE_ALIAS` points at another variable's value as-is — it
  can't layer additional opacity on top of an aliased opaque color, so
  there's no way to express "`Colour/black` at 40%" as an alias. Scoped
  `FRAME_FILL`+`SHAPE_FILL` for the two overlays; `EFFECT_COLOR` for
  `shadow/default`, since it's meant for a drop-shadow effect, not a
  fill.

**`text/on-color`'s conditional fallback:** §4 describes this token as
"white, falls back to `neutral-900`" depending on which swatch it sits
on (3 of 63 fail AA with white — see 2026-08-18 entry). Figma variables
hold one static value per mode; there's no conditional-binding
mechanism to express a per-consumer fallback. Modeled as a single
`Tokens` variable = `white` (the value that's correct on 60 of 63
swatches), with the 3 known exceptions (`green-500`, `blue-500`,
`orange-700`) documented in the variable's own Figma description as a
manual override, not automated. This matches how production systems
handle the same problem (e.g. Material's `on-primary` is a single
token; per-swatch exceptions are a manual call) — not a workaround
specific to this project's tooling.

**Excluded, per the recurring test (§2):** `feedback/*-subtle` and any
component-role tokens — still correctly deferred, no real consumer yet.

### 2026-08-30 — Adopted four process/architecture rules from a sibling design-system project

Reviewed a more mature sibling design-system project (same solo
designer+developer setup, further along — has shipped Angular
components and a live Figma→code token pipeline) for reusable
process/architecture knowledge. Four items were ported, each because
they're actionable at TTC's current stage without requiring anything
that doesn't exist yet (a component, real code); everything else
reviewed (their icon strategy, packaging gotchas, component-hygiene
rules) needs a real consumer to make sense of and was deliberately left
for later, per the recurring test below.

**1. The recurring test (§2):** an explicit rule for when to tokenize a
value — multiple current consumers converging on one concept, or a real
near-term reason to diverge. This is the same reasoning already used
ad hoc to defer the component token layer and `feedback/*-subtle`
(below); writing it down means every future semantic-token decision in
§4 applies it consistently instead of re-deriving it each time.

**2. Figma-first vs. code-first design-decision workflow (§8):** value
questions get resolved in Figma first, then ported to code; questions
that depend on real interactive behavior get resolved in code first,
then ported back to Figma. Directly governs how the upcoming §4
semantic-token decisions (currently all "value questions") get resolved,
and sets expectations for later component work.

**3. Prefer rounded pixel values over precise computed decimals (§6):**
a cheap, general rule that will matter almost immediately once
typography/line-height tokens are added (§7, step 8).

**4. Token pipeline for implementation (§7, step 10):** Figma Variables
→ JSON → [Style Dictionary](https://styledictionary.com/) → CSS custom
properties. A concrete, proven tool choice rather than an unresolved gap
in "Implementation in Angular" — unlike a token *value*, a pipeline
tooling choice has no consumer to validate against, so deciding it ahead
of need doesn't repeat the component-token-layer mistake.

**Why these four and not more:** the sibling's icon strategy (curated
Phosphor set), component-hygiene rules (icon color matching adjacent
text, base-class override gotchas), and Angular packaging gotchas
(ng-packagr asset/exports quirks) are all real, valuable lessons — but
every one of them only makes sense once a real component or a real
Angular library exists here. Porting them now would be deciding ahead
of a consumer, exactly what rule #1 above says not to do. They're worth
revisiting once §7 reaches steps 9–10.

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
