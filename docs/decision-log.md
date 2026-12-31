# Decision Log

The historical record of *why* each architecture and design decision on
the TTC-inspired design system was made. **Newest first** — add new entries at
the top. The current state of every decision lives in
[`project-spec.md`](project-spec.md); `§` references below point into
that file. How-the-Figma-file-was-built details live in
[`figma-build-notes.md`](figma-build-notes.md), not here.

Entries are never rewritten after the fact. If a decision changes, add a
new entry that supersedes it and say so.

Same-day entries (2026-08-30) are kept in the order they were
originally logged.

---

### 2026-12-31 — The design system's home page is the main address

**Decided:** the public site opens on a short home page for Trakki. The app
is at `/app/` and Storybook is at `/storybook/`.

- The page is static HTML on the library's token CSS, in
  `projects/home-page/`, drawn as a route line with five stops: headline and
  app, six looks, proof, try the app, components.
- "See the components" is the primary action, because the headline promises a
  design system. It opens Storybook on the Hero, which shows the six looks.
  "Try the app" is secondary.
- The colour picker changes `data-line` on the page and nothing else, so the
  page shows the theme tokens at work.
- Each pillar links to something real. The page says "documented for AI
  agents", not "AI-ready", and "passes automated checks", not "AA compliant",
  until those are proven.
- `scripts/build-site.mjs` builds all three into `dist/site`, and the deploy
  workflow uses it.
- GitHub Pages has no fallback for client-side routes, so `404.html` is the
  app. A direct link such as `/app/plan` opens the right page, with a 404
  status code behind it.

**Why:** Trakki is a design system, and the app is there to prove it. Opening
on the app hid that. The addresses are set before anything is shared, because
moving the app later would break links.

**Explored and rejected:** the app at the main address, as the workflow first
had it. Storybook at the main address: it opens on a component, with no
introduction.

### 2026-12-31 — What the public repo holds

**Decided:** the repo keeps what helps someone use or inspect the system.
The owner's session workflow stays on their computer.

- Local only: the `pickup`, `save-state` and `track-state` skills, and
  `CLAUDE.local.md`, which takes the Notion and session rules out of
  `CLAUDE.md`.
- `ds-change` and `voice-and-tone` stay: they show how an agent works with
  the system.
- Removed from the repo: the third-party `angular-developer` skill, a
  finished plan, and two notes about organising Notion (moved to Notion).
- Finished designs are in `docs/designs/`. The family audit joins
  `docs/audits/`.
- `projects/`, `tokens/`, `icons/` and `scripts/` don't move.

**Why:** the repo is about to be public, and half of `.claude/` was about how
the owner works, not about Trakki. The code folders already follow the
Angular workspace layout, so moving them adds risk and no clarity.

### 2026-12-31 — Segmented control wraps on a phone

**Decided:** when a Segmented control runs out of room, its label moves above
the track, then the options wrap onto a second row and fill the width. With
enough room it looks the same as before.

- Checked at 320, 375 and 1280 with two and four options.
- In the app, "Group by" on All alerts sits above the switch at 320.
- Alert didn't need a change. Two of its stories forced two columns on a
  phone; they now use one.

**Why:** the control promises two to four options, but four were 412px wide in
a 288px space, so the page scrolled sideways (WCAG 1.4.10).

### 2026-12-31 — An accessibility failure stops the build

**Decided:** `npm run a11y:test` opens every story in Chrome and runs axe on
it. A violation fails the command, and the deploy workflow runs it before
building.

- New dev dependencies: `@storybook/addon-vitest`,
  `@vitest/browser-playwright` and `playwright`. They use the installed
  Chrome, so no browser is downloaded.
- `.storybook/forced-states.ts` makes the forced hover, active and focus
  states apply in the test run. If they stop applying, the run fails.
- It covers the TTC base theme at one screen size.

**Why:** Storybook only reported violations, so nothing stopped one from
shipping. Two old bugs were put back to test it. Without the helper it missed
the pressed tertiary Button at 1.24:1, because axe saw every button at rest;
with the helper it fails on both.

**Supersedes:** the automated check as "reports only", in
`docs/accessibility.md`.

### 2026-12-31 — Lines read "Closed" at night

**Decided:** after 1:30 am, each line on Home's "Your lines" board and on the
station page shows the `no-service` status with the label "Closed".

- One rule in the app (`boardStatus` in `data/status.ts`) serves both pages.
- The library doesn't change: Line status already takes a `label`.

**Why:** the boards read only the alerts, and there are none at night, so they
said "Normal service" while the subway was closed.

**Explored and rejected:** the standard "No service" label, because it reads
like a problem, and the summaries on Home, All alerts and the Line page
already say "Closed".

### 2026-12-31 — Pressed tertiary Button on colour uses the line's colour

**Decided:** on colour, the pressed tertiary Button uses
`theme/block-action-secondary-active` as its background, the same token as
the pressed secondary Button.

- Label contrast when pressed, calculated on all six blocks: 9.45:1 on the
  TTC base, 13.09:1 on Line 4, and 7.62–14.47:1 on Lines 1, 2, 3 and 5.
- No new token. Code only: the Figma `Button / On colour` set has no
  tertiary variants yet.

**Why:** the button inherited `action/secondary-active`, a light grey. Under
the white label of the TTC base and Line 4 blocks, that gave 1.25:1.

### 2026-12-21 — The code is renamed to Trakki

**Decided:** `ttc` becomes `trakki` in the code, in one scripted change: the
package and library folder (`trakki-ds`), CSS variables (`--trakki-`),
selectors and directives (`trakki-`, `trakkiLink`), and the app's wordmark
and page titles, which said "Transit".

- "TTC" stays where it means the agency.
- This log, finished plans and audits keep the old names: they're history.
- No old names are kept as aliases, because the showcase app is the only
  consumer.

**Why:** the name has to be settled before Storybook and the app get public
links.

**Supersedes:** "the rename waits until before deploy" in 2026-10-27.

### 2026-12-21 — Three spaces: workshop, manual and story

**Decided:** each document has one reader. The workshop (Notion) is for the
owner and agents, the manual (this repo, Storybook, Figma) is for someone
inspecting or using the system, and the story (the case study) is for someone
deciding whether to hire the owner.

- One simple case study page on the owner's site is now in v1. It's drafted
  in Notion and isn't copied into the repo. A fuller portfolio page stays
  parked.
- Code Connect is in v1: one component first, then the six the app uses most.
- One Storybook page shows every component's status and accessibility results.
- The route on *Now* is seven stops. The six areas and their sentences stay.
- The Notion *Transit* page is the one entry point. Tracks, AI-Readiness
  Roadmap, Colours and the early summary are archived.

**Why:** internal notes, public docs and the case study were planned as one
thing, so it wasn't clear what belonged where. The old route also counted the
accessibility checks twice and needed two library updates in the app file.

**Explored and rejected:** the case study as a file in `docs/`, because its
reader starts from a portfolio, not a repo; a new tool or a Notion template,
because either is one more thing to maintain.

**Supersedes:** "a portfolio page on a personal site" as parked, and Code
Connect as deferred, in earlier entries; track pages as topic views in
2026-12-16 — One route list.

### 2026-12-16 — One route list: Now holds the order of work

**Decided:** the Notion *Now* page is the only place that lists what's next,
three or more steps ahead. Track pages are topic views with no order or
status.

**Why:** "next" was written in many places, each showed one item, and any of
them could fall behind.

**Explored and rejected:** a ticket database with an order field, for its
upkeep; a generated map page, as one more copy.

**Supersedes:** "steps are written only when the area is current" in
2026-12-10 — Finish line: the next area's steps are drafted when the current
one is nearly done.

### 2026-12-16 — Accessibility contract: WCAG 2.2 AA, naming AODA

**Decided:** components are built and tested to meet WCAG 2.2 level AA,
which covers the WCAG 2.0 AA web requirement of Ontario's AODA. The
contract is [`accessibility.md`](accessibility.md).

- Each component gets three checks: axe that fails the build, a keyboard,
  zoom and 320px checklist, and a VoiceOver pass.
- The checks are part of finishing a component for v1.

**Why:** "accessible" can't be checked without a named standard and proof.
AODA is Ontario's law, and the system is about Toronto transit.

**Explored and rejected:** claiming the system is compliant, because
conformance applies to pages; aiming only at AODA's WCAG 2.0, which is older
than what the system already aims for.

### 2026-12-16 — Field group and Form layout: how a group is built

**Decided:** `<ttc-field-group>` arranges its options (Stacked or Row) and
shows its hint or error **above** them. Form layout is a pattern of written
rules with two examples, not a component.

- Row is the app's old chip row: one swiping line on a phone, wrapping from
  768px.
- An error replaces the hint. The group gets no red box.
- After a failed submit, focus moves to the first field with a problem.

**Why:** riders read the message before choosing. The chip row was the fiddly
part the app built by hand.

**Explored and rejected:** a group that only holds title and error; no hint;
the message below the options, as Text field has it; an error summary.

### 2026-12-16 — Family audit: Field group only, component list closed

**Decided:** v1 adds one component, Field group, and one pattern, Form
layout. The second component slot stays unused and the list is closed.

- The audit is in [the family audit](audits/2026-12-16-family-audit.md), one table per family.
- New gaps go to the Notion *Ideas* database.

**Why:** the app builds a group with a legend by hand in three places (Home,
All alerts, the demo panel). Every other v1 rider task can be built well.

**Explored and rejected:** an action on Alert (an option, not a component;
the alert text can carry shuttle details); next arrivals (no v1 journey);
a trip bar or answer block (one screen uses them).

### 2026-12-16 — Design system scope for v1: any component, families by need

**Decided:** the design system sentence is now "follow **any** component
from Figma to code". v1 holds every current component and pattern, plus
**Field group** and a **Form layout** pattern.

- Finished means a Figma component set, a doc page, Angular code with tests
  and Storybook stories.
- Add a component only if a realistic rider task can't be built well with
  what exists.
- One family audit, two new components at most (Field group is one), then
  the list is closed.
- Out: Select, Switch, error summary, Tabs and overlays.

**Why:** a reviewer picks which component to open, so one good example
isn't enough. A half-built family, such as forms without a field group,
also reads as unfinished.

**Explored and rejected:** "follow one component"; freezing the list with no
additions; filling families to match other design systems.

**Supersedes:** the design system sentence in 2026-12-10 — Finish line, and
the "one component traced" step.

### 2026-12-16 — Finish line reframed: the design system is the product

**Decided:** Trakki is a design system, and the app is its first consumer,
there to prove it.

- **Working product** is renamed **Proof in use**: see the system at work
  in a live app, by planning a step-free trip on a phone.
- **Design system** is the current area: the rename, Storybook online, then
  one component traced from Figma to code.
- The app gets a feature only if it proves something about the system that
  nothing else does, or fixes something that would mislead a rider.
- Parked until v1 ships: M5, M6, Dark mode, Line 6, the POLISH style pass,
  tooling side work and a portfolio page on a personal site.

**Why:** the app's area came first and was the current one, so the work read
as building an app.

**Explored and rejected:** the separate five-criteria v1 plan from the scope
coach, because two definitions of done keep the question open.

**Supersedes:** the area names and order in 2026-12-10 — Finish line. The
six areas and the guard stay.

### 2026-12-10 — Trip planner screen: choices made while building

**Decided:** how `/plan` behaves where the design didn't say.

| Choice | Why |
|---|---|
| "stops" counts a ride ("5 stops"); the places are still stations | 5 stops differs from the 4 stations folded inside |
| The trip is in the address (`?from=…&to=…&stepfree=1`) | Back and reload work on a phone; a demo link opens a result |
| "Change" is a tertiary Button, not a link | It edits this screen and goes nowhere |
| No trip line when live status fails or the subway is closed | Without elevator data, a trip line would claim step-free |
| Suggestions say "Elevator status unknown" without live status | The same reason |
| Several problems show one at a time, in travel order | Several broken elevators are left for later |
| An empty field says "Pick a station." | The design had no copy for it |
| The closed and offline messages are the page's level 1 heading | The page had no main heading, and focus was lost after Plan trip |

**Why:** a rider who needs step-free access must never see a claim the app
can't back, or lose their place with a keyboard or screen reader.

### 2026-12-10 — Finish line: v1 is six review areas

**Decided:** v1 is done when a reviewer can do each of these. An agent
applies the guard below, and only the owner changes a sentence.

| Area | Done when a reviewer can… |
|---|---|
| Working product | plan a step-free trip online, on a phone |
| Front door | tell what this is and what you did, in one minute |
| Design system | follow one component from Figma to code |
| Accessibility | see proof, not just a claim |
| UX process | follow one rider need through to a screen |
| AI readiness | watch an agent use the system correctly |

- The guard: would the area's sentence be false without this? If not, it's
  parked in *Ideas*.
- Steps toward a sentence are written only when the area is current, four at
  most, each with a proof.
- The score counts closed areas. It's on the Notion *Now* page, in place of
  the track route map.

**Why:** the tracks showed what was being worked on, not what was left, so
the project could grow forever.

**Explored and rejected:** defining every step up front; counting steps
instead of areas; a separate artifact or repo document for the score.

### 2026-12-10 — Trip Line: its own component on shared route rows

**Decided:** one planned trip is drawn by `<ttc-trip-line>`, its own
component, which shares the Route Diagram's row and track styles.

- Start, transfers, end and any station with a problem get a row; the
  stops between fold.
- Each part is in its line's colour. A transfer station takes the colour of
  the line the rider boards.
- A ride of one stop has a plain track and nothing to open.
- In Figma, `Trip line` is built from the Route diagram station and fold.

**Why:** a trip crosses lines and has two ends the rider chose, while the
Route Diagram describes one whole line. Sharing the row styles keeps the two
looking like one family without adding trip rules to the diagram.

**Explored and rejected:** a trip mode on `<ttc-route-diagram>`.

### 2026-12-09 — Combobox: suggestions open in the page, not over it

**Decided:** `<ttc-combobox>` shows its list in the page flow, under the
field, with the number of suggestions below it.

- No list until the rider types.
- Typing matches the start of any word: "west" finds Dundas West.
- The highlighted row has a `surface/subtle` fill and a dark bar.
- It has no playful detail of its own: it inherits the Text Field's focus.

**Why:** nothing to position or cover on a phone, and the empty form stays
short. The bar means colour isn't the only signal.

**Explored and rejected:** a floating overlay; the disabled fill for the
highlighted row, which reads as unavailable.

### 2026-12-09 — Headless library: Angular Aria for complex components

**Decided:** components with complex keyboard and focus behaviour use
Angular Aria (`@angular/aria`), with the Angular CDK it depends on. The
Combobox is the first.

- All styling stays hand-built on the tokens.
- The library stays inside our components: screens use `<ttc-combobox>`,
  never the Aria directives.
- Aria is a developer preview in Angular 21, so check its release notes at
  every Angular upgrade.

**Why:** it's made by the Angular team, so it follows Angular releases, and
it covers the combobox with a listbox that the Trip planner needs. Wrapping
it keeps a later change of library inside `ttc-ds`.

**Explored and rejected:** Angular Primitives and Spartan NG, both
community-maintained.

### 2026-12-09 — Trip planner: every broken elevator gets a way around

**Decided:** when the start, a transfer or the end isn't step-free, the
answer says why and offers one button (Start at…, Transfer at…, Get off
at…). The trip redraws, with **Undo**.

- With step-free off, the top shows stops and transfers; a broken elevator
  still shows on its station.
- The rider word is **transfer**, not "change" (voice-and-tone word list).
- Design: `docs/designs/2026-12-09-trip-planner-design.md`.

**Why:** one pattern for every case is easy to learn, and a way around is
what the journey promises. "Transfer" is TTC usage and what the code says.

**Explored and rejected:** both trips on one screen; advice as text only; a
warning with no way around at a transfer.

### 2026-12-09 — Trip planner: the trip is drawn as a line (TP-3)

**Decided:** the Trip planner shows a trip as one vertical line in the line
colours (exploration TP-3, Figma `TP — Trip planner`).

- Once From and To are picked, the form folds into one row with a **Change** link.
- The step-free answer comes first, in words, with the way around as a button.
- A problem sits on the station it affects. Stations in between are folded.

**Why:** the answer, the problem and the whole trip fit on a short phone
screen, and it reuses the route diagram riders already see on line pages.

**Explored and rejected:** TP-1, form and answer on one page (the trip starts
far down the screen); TP-2, the answer as a Hero block (pushes the trip down).

### 2026-12-09 — Route diagram: the station dot has its own tokens

**Decided:** two `Layout` tokens, `track/dot` (16 / 32) and
`track/dot-transfer` (20 / 40), size the Route diagram's station dots in
Figma and code. The ring uses `track/ring` in both.

- Code no longer calculates the dot from `track/size`.
- The wide ring in code goes from 8px to 10px, the same as the Route Track.
- Figma diagrams follow their frame's Layout mode.

**Why:** Figma can't calculate a size from a token, so a wide frame showed a
different diagram from the app. Named values keep the two the same.

**Supersedes:** the fixed phone-sized dot in the entry below.

---

### 2026-12-09 — Route diagram in Figma: rows you assemble, a phone-sized station

**Decided:** the Figma `Route diagram` is built from `Route diagram
station`, `fold` and `stretch` placed in a slot. The track uses
`theme/track`. The station dot is fixed at the phone size, and diagrams on
wide frames are set to Layout = Phone.

- Figma can't decide what folds, so a designer places the rows. The code
  decides from the facts.
- The exploration drew the track in `theme/accent`; the build uses
  `theme/track`, the same token as the Route Track.
- In code the dot doubles from 768px. In Figma it doesn't: there is no
  token for the dot size.
- The Line Status pattern shows the diagram in place of the station board.

**Why:** one set of rows covers every line state without a variant per
state. A dot-size token for one wide-screen mockup wasn't worth a pipeline
change.

---

### 2026-12-08 — Contrast exceptions are listed in one place

**Decided:** accepted contrast exceptions are listed in one table in
`project-spec.md` §1, *Accepted contrast exceptions*. It starts with the
`Alert` warning edge, the on-colour button edge and the `Route diagram`
track on Lines 1 and 5.

- Each row gives the calculated ratio and why nothing depends on the graphic.
- A real failure is fixed, not added to the list.

**Why:** the exceptions were recorded where each was decided, so there was
no way to see them together or to tell an accepted one from a missed one.

---

### 2026-12-08 — Route diagram: folded, with the affected stretch as one block

**Decided:** the M3 route diagram shows the whole line with quiet stretches
folded, and groups an affected stretch into one block with one message
(RD-2 on `RD — Route diagram`). The block uses a neutral tint.

- Ends, transfer stations and affected stations stay visible.
- A folded row says how many stations it holds and how many have no elevator.
- For a rider who needs step-free routes, a station with an elevator out of
  service gets its own row (RD-4). For others it stays folded, and the row
  counts it.

**Why:** a rider asks which stretch is affected, and one block answers it
without repeating the message on every row. A tint in the line's own green
could read as "all good" behind a delay.

**Explored and rejected:** every station listed; key stations only; a row
for each affected station (RD-1); a tick for each hidden station (RD-3).

---

### 2026-11-20 — The prefix is the full word: trakki

**Decided:** the rename uses the whole name, not a few letters. It still
waits until before deploy (M0).

| Thing | Now | After the rename |
|---|---|---|
| Package | `ttc-ds` | `trakki-ds` |
| CSS variables | `--ttc-` | `--trakki-` |
| Component selectors | `ttc-` | `trakki-` |
| Library folder and repo | `ttc-ds` | `trakki-ds` |

- The app keeps its `app-` prefix.
- "TTC" stays where it means the agency: the TTC base theme,
  "TTC-inspired", "Not affiliated with the TTC".

**Why:** the prefix names the system for readers and for AI agents; short
forms (`trk`, `tk`) mean nothing. Nobody types the variables by hand
(Figma, the sync script and Style Dictionary generate them), so the extra
three characters cost almost nothing. The rename is scripted, so it can
change again later.

**Explored and rejected:** a short prefix such as `trk` — ambiguous, and
no easier to maintain.

**Supersedes:** in part, the 2026-10-27 naming entry's "the exact package
name, prefix and selector spelling are set then".


### 2026-10-29 — Trakki in Figma before the code rename

**Decided:** Figma uses the name Trakki now, ahead of the code rename
(M0). The library file is *Trakki DS*, the app file *Trakki app*; the
library cover says Trakki, and the App bar wordmark is "Trakki" (its
default in the library and on every app-file screen).

- Unchanged until M0: `ttc-ds`, the `--ttc-` prefix, `ttc-` selectors
  and the variables' code syntax, which must match the code.
- "TTC" stays where it means the transit agency: the TTC base theme,
  "TTC-inspired", "Not affiliated with the TTC".

**Why:** the owner asked for the Figma files to show the chosen name.
Names people see can change now; names code depends on change together,
in one scripted rename.

**Supersedes:** in part, the 2026-10-27 naming entry's "the rename itself
waits until before deploy", for Figma's visible names only.


### 2026-10-27 — Home gaps: a Coming up section and a tertiary Button

**Decided:** two gaps from the reviewed Home / My lines journey join M2.

- **Coming up on Home:** planned closures on the rider's lines, with
  their dates, in a section at the bottom of Home — the same Coming up
  section the Line page has. Today Home filters planned closures out, so
  a commuter can't see this weekend's closure on their own line.
- **Button `tertiary`:** an underlined label with no fill, for quiet
  actions. "Edit my lines" uses it instead of the app's hand-styled
  button. Built through `ds-change`.

**Why:** both came from unmet acceptance criteria in the journey (steps 6
and 9). Coming up reuses an existing pattern, so no new component. The
tertiary Button moves a one-off style into the library, where the next
quiet action can use it.

**Explored and rejected:** one link from Home to All alerts filtered to
Planned — one more tap, and the closure stays out of sight on the page
riders check every morning.

### 2026-10-27 — Name: Trakki

**Decided:** the project is called **Trakki**. It replaces the working
title and the `ttc` placeholder in code, Figma and the repo name.

- "Track" with a playful spelling; the double *k* keeps the "track-ee"
  sound. `trakki` and `trakki-ds` are both free on npm.
- The rename itself is M0 and waits until before deploy. Until then,
  `ttc-ds` and `--ttc-` stay. The exact package name, CSS prefix and
  selector spelling are set at the rename.
- Known trade-off: the double *k* invites misspellings (Traki, Trakkii).

**Why:** the owner's pick after comparing the candidates as wordmarks in
Figma (*NM — Naming*). Trakki sounds like the name the owner wanted and
is easy to own.

**Explored and rejected:**

- Trax: nothing to misspell, but plain `trax` is taken on npm and many
  things are already called Trax.
- Trakkii, Trakii: the same idea with an even easier misspelling.
- Traksi: reads like *taksi* (taxi); pronunciation wavers.
- Trackie: an everyday word (track pants), hard to own.
- Tranzi, Junxion: the earlier shortlist.

**Supersedes:** the working title "TTC-Inspired Design System" from the 2026-10-03 entry (its explore principle stands).

### 2026-10-16 — Scope and decision rights written down in spec §1

**Decided:** spec §1 gains a *Scope and decision rights* block: what the
system covers and how deep, what's deferred and what it waits on, what's
out of scope and why, and who decides what. It's the first item of the
AI-Readiness Roadmap's Phase 1 (Readable).

- **Covered:** foundations, components (Figma, doc page, Angular, tests,
  stories), patterns, the showcase app as the one consumer, the web,
  subway Lines 1–5.
- **Deferred, each with what it waits on:** Dark mode values, Route
  diagram (M3), Trip planner (M4), live data (M6), the name, Line 6,
  bus and streetcar route pages (after M6).
- **Out of scope:** native apps and other frameworks, official TTC
  branding, accounts and payments, other cities, other teams.
- **Decision rights:** the owner decides and publishes; an agent may
  build, test, audit and update docs within the change it was asked
  for; it asks before adding or renaming anything, changing scope or
  principles, committing, or anything outward-facing; it never handles
  secrets.

**Why:** the AI readiness report rated Scope and Ownership as partial.
The boundaries existed, but spread across §9, Notion and memory, so an
agent had to guess. Readiness test 3 ("Add a page for Route 504 King")
needs a written answer to defer to.

### 2026-10-15 — Change cycle: a `ds-change` skill and an app-file audit

**Decided:** every design system change runs the project skill
`ds-change`: brief → build → review by type → close the loop. A new
read-only `scripts/figma-app-audit.js` checks how the app file uses the
library.

- **Brief:** what changes, why, what stays fixed, which driver it serves,
  where it lands, which shared parts it touches. Fixed and Shared are
  always filled in, even for a one-line fix.
- **Review by type:** colour, layout, type, component, token, app
  screens, each with its own checks and commands.
- **Close the loop:** system map, spec and decision log, README, publish
  → app file accepted → app audit, Notion, Learning Log, summary.
- **App audit:** non-Phone `Width` variants on phone screens, local
  copies instead of library components, collapsed text.

**Why:** from "Repeatable AI design system workflows" (Design Systems
Surf): context, a bounded task, review criteria per kind of work, and
every decision returned to the system. Context and the doc audit already
existed. What was missing showed in real sessions: phone screens kept the
Wide variant, the library needed a second publish, and a Phone variant's
text collapsed to 1px unnoticed.

**Explored and rejected:** a Polaris-style codemod for now — parked until
the rename, where it pays off.

---

### 2026-10-07 — Phone pass, round 2: device icon in the title row, space above boxed messages

**Decided:** two more changes from the owner's phone review.

- **Accessibility status:** the device icon (elevator, escalator) moves
  from its own column into the title row, before the line badge — the
  same move as the Alert badge. The pill, alternative and meta get the
  full width. Code and Figma (all three variants).
- **Track section with no heading:** a boxed Message or Loading gets
  `inset/m` of top padding, so it no longer touches the band above (the
  closed subway, the error states). With a Message, the station meets
  its heading: `inset/m + inset/l + line-height/28 ÷ 2`, from tokens.

**Why:** the icon column took about 40px on every row for one 24px
icon. A plain row brings its own top padding; a boxed block doesn't, so
the no-heading rule needed an exception for it.

**Explored and rejected:** moving the closed message under a heading
("Tonight") — it adds a heading the page doesn't need, and the error
states would still touch the band.

---

### 2026-10-07 — Phone pass from real use: more room for text

**Decided:** after using the app on a phone (owner's review), four
changes.

- **Slimmer phone track:** `track/size` 24 (was 32), `layout/track-gap`
  12 (was 16), ring 4; station offsets recalculated. Wide unchanged.
- **Alert badge in the title row**, everywhere — body and meta take the
  full card width (≈ 40px more text on a phone). A title group keeps the
  badge with the title when it wraps.
- **Status summary stacks on a phone:** pill, then the text, then
  "Updated". Figma: `Width = Phone | Wide` variant (a change of direction
  can't be a mode).
- **Compact Line chip** (`size="compact"`, Figma `Size = Compact`): 32px,
  small badge, Body/S. Filter rows use it, and on a phone they're one
  row you swipe sideways (a soft fade at the edge; focus rings kept).

**Why:** on a 375px phone the track, gutters and card padding left about
223px for text; chips took three rows. Now ≈ 275px, and the chips take
one.

**Parked:** the look of the "In My lines" toggle (owner: "we'll work on
that later").

---

### 2026-10-07 — M2: Home is the rider's own lines

**Decided:** `/` shows only the lines the rider picked. First visit: pick
them with Line chips (saved at once, no Save button) plus an "I need
step-free routes" preference. Line pages get an "Add to My lines" toggle.

- **Step-free first:** with the preference on, elevator and escalator
  outages lead the page (accessibility first, "pinned first").
- **One "Now on your lines" section:** the alerts, or a warm all-clear
  (new Message tone **Success**) — the page keeps its shape.
- **Toggle button:** Button gained `pressed` (`aria-pressed`); the label
  changes too ("In My lines"), so the state isn't only announced.
- **Preferences are their own store**, separate from transit data;
  localStorage behind an injection token; a blocked storage still works
  for the visit.

**Why:** the daily commuter's question is "is *my* line OK?" — answered
in five seconds when the page only shows their lines (HSL's
personalised-by-default).

**Explored and rejected:** a Save button (one more step for no gain);
the all-clear as its own section (left the page without a heading).

---

### 2026-10-07 — Icon colour as a mode; master themes follow the code

**Decided:** a Figma-only `Icon colour` collection — `icon/colour` with
modes Primary, Secondary, On block and Error — bound to every icon glyph.
Components set the mode (Nav link, Message) instead of overriding the
glyph. Masters set a Theme mode only when the code component sets its
own `data-line`.

- Hero and Bold Alert masters default to TTC base (their code default);
  Status summary, Button / On colour and Loading lost theirs and follow
  their section; Line badge, Line chip and App bar keep theirs.
- Code is unchanged: icons already use `currentColor`.

**Why:** building the app file from the published library showed both
problems — a swapped icon lost its colour override, and instances
inherited a master's demo theme (a green summary band on a black
screen). A mode is inherited, not overridden, so it survives swaps.

**Explored and rejected:** re-colouring icons by hand in every consumer
file (fragile, and every product team would hit it).

---

### 2026-10-07 — Showcase app M1: a data interface, bottom tabs, a second Figma file

**Decided:** the showcase app `projects/transit-app` lives in this
workspace and imports `ttc-ds` from its build. Screens depend on a
`TransitDataSource` interface; typed fixtures implement it now, a live TTC
feed at M6 (ports and adapters). New components: App bar with a bottom
tab bar on a phone, Message, Loading.

- **Data:** async from day one (fixtures answer after a short delay), so
  loading and error states exist; our own domain types, translated at the
  edge. Scenarios live in the URL so any state is one link away.
- **Navigation:** bottom tabs on a phone (My lines · Alerts · Stations ·
  Plan) — in thumb reach, four destinations; the same `<nav>` sits in the
  top bar wide. The current tab gets a station.
- **Accessibility in the shell:** skip link; focus moves to the page `h1`
  and the page title is announced after each navigation; `aria-current`.
- **Found by the real app:** the Hero's title was always an `h2` — it now
  takes `headingLevel`; control flow with two elements can't project into
  named slots — one element per `@if`.
- **Figma:** a separate app file uses the published library, mirroring
  how the app imports the package.
- **Not yet:** deploying (waits for the name and a GitHub repo) and real
  data (M6).

**Why:** a real product shows the system working, and surfaces what's
missing. The interface keeps a real backend a one-line swap.

**Explored and rejected:** a menu button with a full-screen menu (hides
the four destinations behind a tap); JSON fixtures (a typo would only
show at runtime).

---

### 2026-10-07 — Mobile-ready: Layout tokens with Phone and Wide modes

**Decided:** a `Layout` variable collection with modes `Phone` (the
default) and `Wide`, built into `layout.css` — Phone on `:root`, Wide
from one breakpoint at **768px**. The Route track, Track section, Hero
and Status summary use it; the three screens are checked at 375 and 320.

- **The motif shrinks but stays:** track 32px (line 8, station ring 8) on
  a phone, 48 / 16 / 10 wide. Gutters 16 / 64, track gap 16 / 48.
- **Hero:** title Heading/XL on a phone, XXL wide; actions wrap. In Figma
  the Hero is now a row (content + track column), because a pinned
  position can't follow a token.
- **Wrap, don't break:** titles beside a pill or link start at
  `layout/title-min` (160) and the pill wraps below — Alert,
  Accessibility status, Line status row and board, Track section. No
  breakpoint, so it works in any column width. Badges stay with their
  title.
- **Status summary:** the text fills the row, so "Updated" sits at the
  end on a wide screen and below on a phone (a small change to the wide
  look).
- **Figma:** every existing doc frame is pinned to Wide; pattern pages
  get a Phone row (Layout = Phone). Station offsets are tokens used as
  auto-layout padding, since positions can't be bound.
- **Checks:** Storybook viewports (320 · 375 · 1280) and phone stories;
  the doc audit flags a pattern page without a Phone frame.
- Rejected: full-width stacked buttons in the Hero on a phone — Figma
  can't switch layout by mode, so code and design would differ.

**Why:** mobile-first is a driver (2026-10-06). Modes mirror how themes
already work, so one switch resizes a whole screen in both tools.

---

### 2026-10-06 — Track Section: every page section on the route track

**Decided:** `Track section` (Figma component with a native Content
slot) and `<ttc-track-section heading headingLevel count countLabel
[station]>` with `[lead]` and `[action]` slots. The Line Status, All
Alerts and Union Station patterns are rebuilt with it.

- **Station centred on the heading:** sections have a 32px Heading/M
  line, so the station sits 8px down, not 4px. Code: the section sets
  `--_station-line`, which the Route track reads. Figma: `Route track`
  became a set, `Align = Body | Heading`.
- **No heading, no top padding:** the content is the row (a plain Alert,
  an Accordion row) and brings its own, so its first line meets the
  station. The bottom `gap/l` stays.
- `lead` exists for By line in All alerts (a Line badge before the
  heading); `action` for a Link at the end of the heading row.

**Why:** Step 2's top gap — the same row was rebuilt by hand on three
screens (27 inline styles in code, cloned frames in Figma). One
component keeps the gutters and stations in line with the Hero, and
gives the mobile pass one place to change.

**Explored and rejected:** a `<section>` + `<h2>` recipe documented on
each pattern (still copied, still drifts).

---

### 2026-10-06 — Mobile-first is a design driver, next to accessibility first

**Decided:** mobile-first joins modern and playful and accessibility
first as a driver (spec §1). Every component and screen is designed at
phone width first; a screen isn't done until its phone layout is.

- Next priority after the Track section: make the three Step 2 screens
  (Line page, All alerts, Union station) mobile-ready.
- Phone layouts parked so far (Hero, All alerts, station page) move from
  parked to planned.

**Why:** riders check their line on a phone — before leaving and on the
platform. Step 2 built every screen desktop only, and phone layouts were
parked three times: the gap needs a rule, not a reminder.

---

### 2026-10-06 — Union Station pattern: step-free words in the summary pill

**Decided:** the `Union Station` pattern (Figma `::Patterns::` +
Storybook *Patterns/Union Station*), built from the US structure in two
states: Elevator out of service and All working.

- **Summary pill speaks step-free:** "Out of service" (No service look)
  or "In service" (Normal look) — the Accessibility status words, not
  line service names, since the band is about the station's elevators.
- **All working folds the list** into one Accordion row ("3 elevators
  and escalators · All in service"); one out keeps every row open.
- **Lines at this station:** a heading with a Link to the line page and
  one Line status row per line, in a list.
- Entrances: Cards in a grid, step-free first.

**Why:** a wheelchair user reads the answer before anything else, in the
same words the rows below use. No new components were needed — Card and
Accordion filled the gaps found in the grey boxes.

---

### 2026-10-06 — Card: short details and a top edge in the line's colour

**Decided:** `Card` and `Card detail` (Figma single components) and
`<ttc-card heading headingLevel>` with `<ttc-card-detail icon>`. Built
for the Union entrances; generic, so news can use it later.

- **Details:** one to three, each an icon and one short line, in the
  order riders decide: access, hours, where. Read as a list; the icons
  are hidden and the words carry them ("Step-free", "Stairs only").
- **Playful detail:** a 4px top edge in `theme/accent` — TTC red on
  network-wide pages, the line's colour on a line or station page.
  Decorative, so it needs no contrast (Line 1 yellow is 1.6:1 on white).
- **On top, not the left:** the Alert's left edge means severity; the
  card's top edge only says whose station it is.
- Heading/S, `inset/l`, `radius/container`, `border/default` — the
  Visual direction cards, so nothing new.
- Step-free entrances come first: a rule for the screen, not the card.

**Why:** the TTC's Union page gives entrances as long paragraphs; riders
need to pick one at a glance, and a wheelchair user needs the step-free
ones first (accessibility first).

**Explored and rejected:** a plain card with no edge (no tie to the
line); an `entrance` component with a `stepFree` input (one use so far —
a generic card with details covers it).

---

### 2026-10-06 — Accordion: native details, a station that fills when open

**Decided:** `Accordion item` (Figma set, Open × State) and
`<ttc-accordion>` with `<ttc-accordion-item label meta [open] name>`,
built on native `<details>`/`<summary>`.

- **Playful detail:** the caret sits in a small station (ringed circle)
  that fills with the line colour (`theme/block`) when the item opens.
- **The ring stays `border/strong`** when open: Line 1's yellow is only
  1.6:1 on white, and the ring keeps the station visible (9.5:1).
- **Meta** gives the answer in brief ("Open today", "All in service").
- **`name`** makes a one-at-a-time group (native exclusive details).

**Why:** native details gives keyboard, expanded/collapsed announcements
and find-in-page with no script. The station ties it to the route-track
motif, as on the doc pages and the radio.

**Explored and rejected:** a plus/minus icon (no link to the motif); a
script-driven accordion (more code for what the browser already does).

---

### 2026-10-06 — Union station page: step-free first, one page, no tabs

**Decided:** the station page order is Hero (line theme) → **step-free
summary** → elevators and escalators → lines at this station → entrances
→ more info (folded). On a station page the Status summary band shows the
station's **step-free status**, not line service. Build order: Accordion
→ Card → the screen as a pattern.

- No tabs: one page, in the order riders need it.
- All working: the summary says so, and the elevator list folds into one
  line (an Accordion).
- Line service still shows, in "Lines at this station".

**Why:** the wheelchair user's question ("can I get through step-free?")
is the one with no workaround, so it comes first (accessibility first).
The TTC's own Union page buries elevators in an accordion as a phone
number and a link. Grey boxes: Figma *US — Union station* (US-1, US-2).

**Explored and rejected:** tabs (Overview · Entrances · Accessibility) —
they hide step-free information behind a click.

---

### 2026-10-06 — Link: body text colour and an underline; `text/link` → `text/primary`

**Decided:** `Link` (Figma set, Variant × Tone × State) and `<a
ttcLink>` on a real anchor. Inline sits in a sentence; Standalone is
SemiBold with an arrow. Default and On colour tones. The `text/link`
token now aliases `text/primary`.

- **The underline says "link"**, never the colour alone.
- **Playful detail:** on hover the underline thickens and the arrow
  slides 4px; the slide is off under `prefers-reduced-motion`. The
  transition is a hardcoded 0.15s, like the Button's — the system has no
  motion tokens yet (parked).
- **A real `<a href>`** (attribute selector), so routing, middle-click
  and screen readers work as for any link.

**Why:** blue-600 was only 3.4:1 on `surface/page` (fails AA), and blue
already means Planned on the status pills. Black with an underline is
calm, matches the TTC base, and passes everywhere (12.8–17.9:1).

**Explored and rejected:** blue links (contrast, and a clash with
Planned); a Button variant for links (a link goes somewhere, a button
does something).

---

### 2026-10-06 — All Alerts pattern; Step-free is a Line chip with an icon

**Decided:** All alerts is a **pattern** (Figma `::Patterns::` → All Alerts,
Storybook *Patterns/All Alerts*): Hero (TTC base) → Status Summary → My
lines (Line chips + Step-free) → Group by → groups. Three examples: By
type, By line, All clear. The Step-free chip is `<ttc-line-chip
icon="elevator">` — an icon in place of the badge, in the TTC base theme.

- **Each group is a station on the route track**, like the doc pages'
  sections and the Line page's alerts.
- **Counts add up:** summary = sum of the groups = rows shown.
- **By line** links each group to its line page — a plain link for now;
  the system has no Link component yet.
- **All clear** names the rider's lines in the summary and offers "Show
  all lines".

**Why:** the page arranges existing components and has no logic of its
own, so it's a pattern, like Line Status. A Step-free chip in the same
row behaves like the line chips and keeps step-free information one tap
from the top (accessibility first).

**Explored and rejected:** a separate Filter chip component for Step-free
(a second chip family for one chip).

---

### 2026-10-06 — Segmented Control: the grouping switch is a radio group

**Decided:** `Segment` (Figma set, Selected × State) inside `Segmented
control` (legend + 40px track), and `<ttc-segmented-control label>` with
`<ttc-segment>` projecting `<input type="radio" ttcSegment>`. All alerts
uses it for Group by: By type · By line.

- **Selected is TTC black with white text** (`action/primary`,
  `text/on-color`), like a checked checkbox — no line colour, because the
  choice isn't about a line.
- **32px segments in a 40px track** (`spacing/4` inset), so the control
  lines up with Buttons and Text fields.
- **Native radios**: Tab enters the group, arrow keys move and select;
  `role="radiogroup"` named by the label.
- **2–4 options.** It changes how content is shown (grouping, sorting),
  never what — filtering is the Line chips' job.

**Why:** a grouping switch is one choice out of a few, always visible —
the textbook segmented control. Native radios give keyboard and form
behaviour for free, as on Checkbox & Radio and Line chips.

**Explored and rejected:** tabs (they switch panels of different content,
not the order of the same content); a select (hides two options behind
a click).

---

### 2026-10-06 — Component Header badges: neutral draft, light green done, icon check

**Decided:** the `Component Header` Draft badge uses `colour/neutral/100`;
done badges (Figma, Code) use `colour/green/200` with the Phosphor `check`
icon (Bold, 16px) instead of a ✓ glyph. A new `Code done` boolean shows
the code badge's check. Applied to all 30 instances.

- Labels drop the glyph: "Figma", "Code", "CSS tokens", "Angular".
- Code — not started keeps `colour/neutral/700`.

**Why:** the yellow Draft badge competed with the done badges; a light
neutral reads as "not final" without alarm. Green 500 was loud on the
black header; green 200 is calmer. The icon matches the rest of the
system, which uses Phosphor icons, not text glyphs.

---

### 2026-10-06 — Accessibility Status: what to do instead comes first

**Decided:** `Accessibility status` (Figma set, Status = Out of service ·
Planned work · In service) and `<ttc-accessibility-status device status
location until updated line>` with the alternative as projected text. One
elevator or escalator per row, in the order the voice guide sets: what
and where → status → what to do instead → until when.

- **The status reuses the Status pill** (Out of service = No service,
  Planned work = Planned, In service = Normal), so severity reads the same
  as everywhere else, with a label and icon — never colour alone.
- **The alternative is the most important line** for a wheelchair user,
  so it sits right under the location, in body text, not in the small
  time line.
- **Plain on purpose:** its only personality is wayfinding (the line
  badge for the platform it serves). This is the one alert a rider can't
  work around.
- An article with a heading, not `role="alert"`; the line badge is
  decorative because the location names the line.

**Why:** the audit found elevator status as a phone number and a link,
buried in an accordion. Accessibility first (spec §1) needs it as a
first-class row — in All alerts (the Elevators group, the Step-free
chip) and on station pages.

### 2026-10-06 — System map: relationships, generated from the code

**Decided:** `docs/system-map.md`, generated by `scripts/system-map.mjs`
(`npm run system-map`): components and directives with what they're
built from and what uses them (patterns included), and every token used
by two or more components with its consumers. A test in
`npm run tokens:test` fails while the file is out of date.

- Components holding others through projection declare it with a
  `@contains` JSDoc tag (Line Status Board → LineStatus), because imports
  can't show it.
- Shared tokens are split into "shared by a few" (2–4 components — the
  ones to check before splitting) and "used widely" (foundations).
- To split a shared token later: add a component token that aliases it,
  then change the alias — the map lists every consumer first.

**Why:** relationships (Count badge and Line badge share `badge/size/*`)
were only findable by reading tokens or the decision log. Generated from
the code, the map can't drift; the decision log keeps the *why*, the map
shows the *what*, and doc pages the *how*.

**Later:** "Related" rows on doc pages (built from · used in · shares
tokens with), part of the doc-page review; a Badges family page.

### 2026-10-06 — Count Badge: a lozenge, never a circle

**Decided:** `Count badge` (Figma set, Size × Tone) and
`<ttc-count-badge [count] label size tone>`. A number in a pill that is
always wider than tall (min-width `spacing/32` · `spacing/40` at 20 ·
24px high); Neutral for group headings, Strong for emphasis such as the
Step-free count. Announced with its noun ("2 alerts"); "99+" above 99,
while the real count is still announced.

**Why:** the first build was round — and on a transit system a circle
with a number *is* a line bullet: the grey "2" read as a line badge, the
black "2" matched the TTC-base bullet in the Hero. Shape now carries the
meaning across the family: circle = line, rectangle = route, lozenge =
count. Heights reuse the Line badge's tokens so they sit side by side.

**Explored and rejected:** a round badge (the first build, above).

### 2026-10-06 — All alerts structure; accessibility first

**Decided:** the All alerts structure (grey boxes, `AA — All alerts`):
TTC-base Hero → summary for my lines → line chips and a Step-free chip
→ grouping switch → groups with counts → alerts → links to the line
pages. Subway only for now.

- **Counts add up:** every count equals what's shown below it, and the
  summary names the groups ("5 alerts on your lines: 2 delays, 2
  elevators, 1 closure"). Planned closures count, marked as planned.
- **Default grouping on page load only:** by type if the rider has saved
  lines, by line on a first visit. It never regroups while the rider taps
  chips; the rider's own choice wins and is remembered.
- **Accessibility first, as a principle (spec §1):** step-free
  information is never more than one step away — a Step-free chip
  (elevator and escalator alerts only, for my lines or the whole
  system), an optional "I need step-free routes" preference that pins
  them first on every page, and elevator counts in a line's Status
  summary.

**Why:** the TTC's own counts disagree (4 outages in one panel, 22 on
the page) — a count that doesn't match its rows breaks trust. A grouping
that changes under the rider's finger breaks their place. And grouping
by line scatters elevator outages across five groups, which fails the
wheelchair user's journey; elevator status is the one alert a rider
can't work around.

**Explored and rejected:** switching the grouping whenever the chip
selection changes — clever, but the page reshuffles mid-scan.

**Build order:** Count badge → Accessibility status → grouping switch →
the All alerts screen. Surface routes (route chips, detours, route
pages) are their own milestone.

### 2026-10-06 — Voice and tone: a content foundation, as a project skill

**Decided:** one voice for everything the project writes — **clear,
direct, calm, local** — with the tone changing by the reader's
situation. It lives in a project skill,
`.claude/skills/voice-and-tone/SKILL.md`, so every agent loads it when
it writes; spec §8 and `CLAUDE.md` point to it.

- **Rider voice first** (the showcase): tone by rider situation, rider-copy
  rules, the transit word list (one term, one meaning — "station" vs
  "stop", the five status names), before/after examples.
- **Documentation voice** (house rules): tone by document — README in
  first person, decision log and spec neutral, how-tos in "you",
  `CLAUDE.md` imperative — and a decision log template.

**Why:** principle 6 ("a local, human voice") had no rules behind it, and
the next screen (All alerts) is mostly words. Voice is a design system
foundation, like colour and type; writing for a stressed rider is real
UX content work and a strong portfolio piece.

**Borrowed from:** Mailchimp (voice vs tone, tone by emotional state),
GOV.UK (plain English for public services), ASD-STE100 Simplified
Technical English (short sentences, one instruction each, one term one
meaning — for rider copy and instructions only), Strunk (concision). Our
own guide, under 200 lines, describing habits you can check rather than
a mood — not an adopted skill.

**Later:** a Figma Foundations → Content page; Vale with `alex` and our
word list as house rules, to check the docs automatically.

### 2026-10-06 — Doc sync rule and a read-only doc audit

**Decided:** after changing a component in Figma, its doc page is
re-checked, and every component page is checked before a commit, with a
read-only audit script (`scripts/figma-doc-audit.js`). Rule in
`CLAUDE.md` and spec §9.

**Why:** drift happened silently this week — a contrast range typed from
memory (Status Summary, 13–16:1 instead of 8.9–16.1), docs updated by
hand after a new variant (Alert Plain), and 15 Large Button variants
that had lost their Label link long ago. A script catches these the
moment they happen, for every future component, at almost no cost.

**First run (all 12 pages):** fixed undocumented tokens on Button
(on-colour set), Line Badge (route number colours), Text Field (hover
border), Checkbox & Radio (ring and label colours), Line Chip (focus and
disabled), Hero (`gap/s`) and Route Track (`spacing/48`). Every contrast
number on every page matched a fresh calculation; every selector and
directive in the Code rows exists in the library.

### 2026-10-05 — Line Chip: where selection gets personality

**Decided:** `Line chip` (Figma set, Selected × State) and
`<ttc-line-chip line>` around a projected native checkbox or radio
(`ttcLineChip`). A 40px pill with the line badge and the line's name.

- **Selected = the line's colour** (`theme/block`, `theme/on-block` text
  — 4.7–12:1), the badge's ring (so it stays visible on its own colour)
  and a check — the state never rests on colour alone.
- **Each chip carries its own line's theme** (`data-line`), like the
  Line badge: a row of chips is a strip of line colours — wayfinding and
  selection in one. This is the forms' personality piece; Checkbox and
  Radio stay conventional (see their entry).
- Checkbox for "show alerts for any of these lines", radio for "pick one
  line"; the badge is decorative inside (the name is the label).

**Built from:** Line badge, the Checkbox/Radio approach (native input
over the drawn control), the shared focus ring. No new tokens.

### 2026-10-05 — Checkbox & Radio: conventional, with a station

**Decided:** `Checkbox` and `Radio` (two Figma sets on one page — a
tight family — and `<ttc-checkbox>` / `<ttc-radio>` around a projected
native input, `ttcCheckbox` / `ttcRadio`).

- **Conventional on purpose:** people must recognise them instantly and
  state must come from shape, so there's little room for creativity —
  that goes to **line filter chips** later (parked).
- **The one playful detail:** a selected radio is a **station** — a 4px
  (`border-width/4`) TTC-black ring with `theme/station` in the centre,
  the Hero station's proportions at 20px. Checked checkbox = TTC black
  with a white check. Focus = `theme/focus-accent` edge + the ring, as on
  the Text field.
- **Unselected edges use `border/default`** (3.2:1), not `border/strong`:
  with the darker edge, selected vs unselected differed only by ring
  thickness on the base theme. The lighter edge also matches the Text
  field; `border/strong` is the hover.
- The native input sits invisibly over the drawn control, so clicks,
  focus, keyboard and forms are the browser's own; the whole row is the
  `<label>`.

**Parked:** the "mixed" checkbox (needs a `minus` icon), group error
messages, motion (the check draws in, the station arrives).

### 2026-10-05 — Text Field: functional core, line colour on focus

**Decided:** the first form element. `Text field` (Figma set, Size ×
State = 3 × 6) and `<ttc-text-field label hint error size icon>` wrapping
a projected native `<input ttcInput>`.

- **Sizes line up with the Button** (28 / 40 / 56) via new
  `input/padding-x|y/*` tokens; Large uses 18/24 text like the Large
  button.
- **Always a label**; the hint or the error sits below. The error has a
  warning icon and a message, a `feedback/error` border, and sets
  `aria-invalid` — never colour alone.
- **The one playful detail** (Direction check): on focus the border
  takes the line's colour — new `theme/focus-accent`, TTC black on the
  base theme, because the base accent is red and would read as an
  error. The two-layer focus ring (as on the Button) stays the
  accessible indicator; yellow on white is only ~1.6:1, so the colour
  alone couldn't be.
- **Native input projected, not wrapped:** forms (`formControl`,
  `ngModel`) work unchanged, and the field wires `for`/`id`,
  `aria-describedby` and `aria-invalid` through a small `ttcInput`
  directive (the Angular Material `matInput` approach). Styles are
  unscoped and prefixed `.ttc-text-field`, so the projected input can be
  styled without `::ng-deep`.

**Later, on purpose:** Combobox (station search with suggestions) and
custom Select menus trigger the deferred headless-library decision.

**Found and fixed:** all 15 Large `Button` variants had lost their Label
property link (cloned variants drop it), so Large buttons always said
"Button".

### 2026-10-05 — Direction check: Helsinki as target feel, Atlassian as counterpoint

**Decided:** "modern and playful" gets an explicit pointer for every
design path (spec §1, *Direction check*; `CLAUDE.md`): **Helsinki** is
the target feel (expressive), **Atlassian** the formal counterpoint
(productive). Every visual proposal states how it fits; functional
components get a functional core plus one playful detail.

**Why:** the owner's own read of the two systems — Helsinki feels modern
and playful, Atlassian well made but formal. It maps onto the existing
expression axis (Bold ≈ expressive, Default ≈ productive), so it's a
lens, not a new rule set.

### 2026-10-05 — Route Track motif, Status Summary, Alert Plain, Line Status pattern

**Decided:** the line page decisions became real pieces.

- **`Route Track`** — the track-and-station motif as a small, decorative
  component (Figma under `::Foundations::`, light motif page;
  `<ttc-route-track [station]>`, `aria-hidden`). Same geometry as the
  Hero's track. Placed in a **48px column with a 64px right gutter**, it
  continues the Hero's track by layout — the hand-placed copies had
  drifted 2px. Precedent: Helsinki's wave (Koros) is a component too.
  The Hero still draws its own track (switching it over is parked).
- **`Status Summary`** — component: pill · stretch · updated in
  `theme/subtle`, Route Track without a station; `line` sets the theme.
  Text on the tints is 8.9–16.1:1 (measured).
- **Alert `Expression=Plain`** — no fill, edge or side padding; the row
  brings the gutters and a Route Track station.
- **`::Patterns::`** — a new section for documented recipes that compose
  components without being one. First: **Line Status** (Hero → Status
  Summary → Plain alerts beside stations → Line Status Board). Pattern
  pages use **Examples · Anatomy · Usage · Accessibility · Code**; code
  shows it as a Storybook story (Patterns/Line Status), not a component.

**Why components vs patterns:** a component when a piece is reused with
its own logic (Status Summary's states, roll-up); a pattern when it's a
page-level arrangement — the common split (Atomic Design; GOV.UK,
Carbon, Atlassian).

**Found:** the vanishing pill is broader than first noted — Delays on
Line 1 yellow as well as Normal on Line 2 green (parked).

### 2026-10-05 — Line page: active alerts are plain, on the track

**Decided (working direction):** under the summary band, active alerts
are **plain** — no card, no fill, no edge — each marked by a station on
the route track (`LP — Line page`, LP-A). The summary band has no
station of its own; the track passes through it. The track below the
Hero is positioned from the Hero's own track.

**Why:** the lightest option; the stations already separate the alerts,
and the Hero, band and alerts read as one unit on the line.

**Parked ideas** (Notion roadmap → Parked refinements): tinted alerts or
a card with an accent colour; a "Now" / "Active" heading over the active
alerts; how the track ends below the last alert; the alert action
("Plan another way") as its own task.

### 2026-10-05 — Line page status: a summary band under the Hero

**Decided:** under the Hero, a thin **status summary band** in the
line's tint (`theme/subtle`), joined to the Hero, on the route track
with its own station: status pill · affected stretch · updated time.

- **With active alerts (AC-2c):** the band holds only the summary
  ("[Delays] Kipling → Jane · Updated 7:48 am"); the active alerts
  follow below it, still on the track.
- **All good (AC-2b):** the band is one calm row ("Normal service · All
  31 stations · Updated 7:48 am") and nothing follows, so the page keeps
  its shape.
- The Hero stays identity only (no status line), so the component
  needs no new slot. Refines "status summary first, then active alerts"
  (below): the summary moved from inside the Hero to the band.

**Still open:** the look of the active alerts under the band. **Known
issue:** in the all-good state the green "Normal service" pill vanishes
on Line 2's green tint (same for Line 1 yellow / Line 3 blue on their
matching statuses) — the summary needs a treatment that holds on every
tint. Explorations: `AC — Alert in context`, Round 3.

### 2026-10-05 — Line page: status summary first, then active alerts

**Decided (structure only):** the Line page opens with a **status
summary** in the Hero — one line: status pill, affected stretch, last
updated ("[Delays] Kipling → Jane · Updated 7:48 am"; "Normal service"
when all is well) — followed by **Now**, the list of active alerts in
full (cause, extra time, until when, an action). Planned closures go in a
separate **Upcoming** section. Grey-box sketch A on the `Line page —
structure` exploration page.

- The summary answers the commuter's first question at a glance; Now
  answers "why, how long, what instead" (journey on the Notion Riders
  page).
- With several active alerts the summary rolls them up (the worst one,
  or "2 active alerts").

**Still open:** tabs (Service | Departures — departures may belong on
the station page), folding quiet stations into one row, and the alert's
look (leaning towards the tint band on the route track, *Alert in
context* option D).

**Needs from the system:** a status line in the Hero, an action slot on
the Alert, and the affected stretch as alert data.

### 2026-10-05 — Alert: Default card, Bold line block, Status pill for severity

**Decided:** `Alert` (Figma set, Expression × Status = 10 variants;
`<ttc-alert line status heading meta label expression headingLevel>`,
projected body). Built from the `Visual direction` exploration's two
alerts (A Default, B Bold), now with a title, body and time line.

- **Severity = the Status pill**, the same signal as on the Line Status
  Board (label + icon). The edge (Default) and block (Bold) colours are
  extra signals only.
- **Default:** white card, 1px edge in the severity colour with a 4px
  left side — as explored. The warning edge (`yellow-600`) is only
  2.3:1 on white, under 1.4.11's 3:1, which is acceptable *because* the
  edge is decorative; the doc page says so rather than hiding it.
- **Bold:** `theme/block` + `theme/on-block` via `data-line` (TTC base
  when there's no line), no radius, `inset/l × inset/xl`; the line
  badge turns its **Ring** on so it doesn't vanish on its own colour
  (exploration B used an inverted black badge instead — the Ring is the
  system's existing answer). Use once per view; lists use Default.
- **Title and pill share a header row**, so body and time get the full
  width (a first build with the pill beside the whole text squeezed
  everything at card width).
- **Not `role="alert"`**: an article with a heading (level 3 by
  default). A live region would interrupt screen readers; live updates
  are a page concern.
- **New primitive `border-width/4`** for the edge (only 1 and 2
  existed). No role token — one consumer, per §2's test.

**Why:** the audit found alerts with no severity, no line identity and
no time. This answers all three with parts the system already has, and
gives the reimagined line page its second building block.

### 2026-10-05 — Line Status Board: a header over line rows

**Decided:** the audit's "is my line OK?" view is a component pair —
`Line status board` (header: heading + "Updated 2:14 pm") wrapping
`Line status row`s (line badge · name · status pill · optional detail
line). In code `<ttc-line-status-board heading updated headingLevel>`
with `<ttc-line-status line name status label>` rows; projected text is
the detail line.

- **Name only, no "Line 2" prefix** — the badge already carries the
  number, and it isn't hidden from screen readers, so a row reads
  "Line 2, Bloor-Danforth, Delays up to 10 min, Signal problem at
  Kipling · until 3 pm". The same row works for stations on one line
  (Finch, Union …), as in the Hero page's line-page example.
- **Two text slots, two jobs:** the pill keeps a short status ("Delays
  up to 10 min", per the Status Pill's Usage), the detail line carries
  cause and timing.
- **Freshness in the header** — the audit found no timestamps on TTC
  status.
- **Neutral card, no Theme mode:** line colour comes from the badges,
  which keep their own colour anywhere. Only existing tokens:
  `inset/m` and `gap/m` (16) — the old hand-built preview's 12px
  padding isn't on the scale, and adding a component token for it
  failed §2's test.
- **Row in Figma is a set (`Detail = Off | On`)**, not a boolean, so the
  doc page shows it in the standard dashed Variant grid; Line and Status
  are set on the exposed badge and pill.
- **`heading`, not `title`, in code** — a static `title="…"` attribute
  would stay on the element and show a browser tooltip.

**Why:** the board already existed as two hand-built copies (Status
Pill and Hero examples); making it a component keeps them in sync and
gives the reimagined home and line pages a ready-made status block.
Both copies are now instances.

### 2026-10-05 — Doc stations: blank, charcoal; number by the title

**Supersedes** the numbered red-ringed stations in "Doc pages: one
structure, sections as stations" (below). Section stations are now
**blank**, the same shape as the header station (white centre, 10px
ring), in the **track's charcoal** (`colour/neutral/600`); the header
keeps its red station. The section number moved **next to the title**
("1 Variants"), in the title's own text style and `colour/neutral/400`.

**Why:** one station symbol on the whole page instead of two (empty in
the header, numbered below); an empty ring reads instantly as a stop,
where a number inside looked like a badge. The number gets room at
heading size, and the lighter grey keeps it a quiet index —
`text/secondary` (neutral-700) was too close to the title to read as
secondary. Charcoal stations keep everything below the header calm, so
red stays in the header and the components.

### 2026-10-05 — Doc track: charcoal below the header

**Supersedes** the TTC-black track in the entry below. The track below
the header is **charcoal, `colour/neutral/600`** (owner's call after
seeing TTC black on all pages): a step lighter than the header, so the
line visibly continues *out of* the black block instead of looking like
the same shape, while staying dark and strong on white. Doc chrome, so
it binds the primitive directly — no semantic token needed.

### 2026-10-05 — Doc track: TTC black below the header; "Code" badge

**Supersedes** the neutral-grey track in "Doc pages: one structure,
sections as stations" (below).

**Decided:** below the header the track is **TTC black**
(`surface/inverse`, neutral-900), not `border/default` grey. Compared
side by side with neutral-500 and neutral-700. The header's code status
badge now reads **"Code ✓"** instead of "Angular ✓" on every page (and
the `Component Header` default is "Code — not started").

**Why:** the light grey looked washed out next to the black header.
TTC black reads as the header's black block continuing down the page as
a line — the official TTC black, so it's on-brand — while red still only
appears in the header and at the stations. "Code" matches the Specs
`Code` row: the docs describe the implementation, not the framework.

### 2026-10-05 — Doc pages: one structure, sections as stations

**Decided:** every component page follows one order — Variants ·
(Anatomy) · (Themes & tones) · Examples · Usage · Accessibility · Specs —
with five sections always present and two optional ones that keep their
slot. "Ready-made examples" / "In context" became **Examples**; a new
**Accessibility** section is always there; Specs ends with a **Code** row
(selector and inputs — "Code", not "Angular", so it reads for any
framework). Sections are separated by **numbered stations on the route
track** (option D): the header's track continues down the page, turning
**neutral** (`border/default`) once it leaves the black header, with a
station per section numbered 1, 2, 3 (unpadded — fewer than 10 sections;
Radio Canada Big Bold). Rolled out to Button, Hero, Line Badge and
Status Pill; Button's "On colour" became Themes & tones and got the
annotated variant grid; Line Badge's two grids share one Variants
section; Hero gained an Examples section (Hero + status board).

**Why:** the four pages had four structures and different names for the
same job, and nothing covered accessibility or code. A fixed order
answers a reader's questions in sequence (what is it → options → when →
is it accessible → how is it built). The track makes the page read as a
line map — a table of contents in the house motif — where a plain rule
(option A, kept on the `Doc template` exploration page) was calm but
flat. Neutral below the header keeps red as the accent at the stops
rather than a long red stripe competing with the components.

### 2026-10-05 — Status Pill: icons instead of shape markers

**Supersedes** the marker shapes in "Status Pill: tint + label + shape"
and the "Not icons" note in "Icons: a curated Phosphor set" (both
below).

**Decided:** each status shows a Phosphor icon (Bold, `icon/size/small`
16px, in the label colour) instead of a shape: **check-circle** normal
service, **clock** delays, **warning** major delays, **x-circle** no
service, **calendar-blank** planned closure. Chosen from a side-by-side
exploration on the Status Pill page — A shapes, B icons, C label only.
`status-pill/marker-size` was deleted (nothing else used it).

**Why:** the shapes were a code riders had to learn — only ▲ was a
real convention; ◆ "major" and ■ "no service" were invented, and at
12px they looked alike. The icons carry their meaning on their own (✓
fine, clock = late, warning = worse, ✕ = not running, calendar =
scheduled), so the marker earns its place at a glance; the label still
carries the meaning for assistive tech. It also puts the pill on the
shared icon system instead of a parallel one. Label only (C) was the
cleanest but the slowest to scan in a list. The transit-map identity
lives in the route track and stations, not in the pill.

### 2026-10-05 — Icons: a curated Phosphor set

**Decided:** [Phosphor](https://phosphoricons.com) (MIT) is the icon
library, used as a **curated set**: `icons/icons.json` lists the icons
the system uses (29 to start), in two weights — Regular (next to body
text) and Bold (next to SemiBold/Bold labels, e.g. in buttons). One list
drives both sides: `npm run icons:build` generates the data for
`<ttc-icon>` from `@phosphor-icons/core`, and the same paths were
imported into the Figma `Icons` page (one component set per icon,
`Weight = Regular | Bold`). Sizes are tokens: `icon/size/small · default
· large` (16 / 20 / 24). Icons take the text colour and are decorative
unless given a `label`.

The Button gets an optional leading icon in Figma (`Icon` boolean +
`Icon glyph` instance swap, Bold by default, size and colour following
the button) and in code (project a `<ttc-icon>`; the button sets its
size).

**Why Phosphor:** it covers the transit vocabulary the audit needs —
elevator, escalator up/down, wheelchair, subway, train, tram, bus,
ticket — where Lucide has no elevator or escalator; six consistent
weights let icons match our type weights; its rounded, friendly shapes
suit the "modern and playful" direction; MIT licence; plain SVGs.
Material Symbols was the other real option (strong transit coverage)
but carries Google's look.

**Why curated, not the whole library:** only listed icons ship, so the
bundle carries 29 icons instead of ~9,000 SVGs, and the system stays a
deliberate vocabulary — adding an icon is a one-line, reviewable change.

**Not icons:** the Status Pill's marker shapes stay shapes (● ▲ ◆ ■ ○) —
they're part of the transit-map identity, not UI icons.

### 2026-10-05 — Doc pages keep Figma's dashed purple outline

**Decided:** component sets on documentation pages keep Figma's own
dashed component-set outline, standardised to Figma's exact purple
`#9747FF` (was a near-miss `#9966E6`), 6/4 dash, radius 8 — on every
page, in a `Variant grid` with property labels on rows and columns and a
property summary below (the Button page template).

**Why:** the purple was inherited, not chosen — so it was checked. It's
Figma's convention for "this is a component set", which every designer
reads instantly, and it's documentation chrome, not part of the system,
so it doesn't need to come from our palette.

### 2026-10-05 — Status Pill: tint + label + shape

**Decided:** five statuses — Normal service, Delays, Major delays, No
service, Planned closure. Each is a pill with a soft tint
(`feedback/*-subtle`, the hue's `100` step), a label and **its own marker
shape**: ● ▲ ◆ ■ ○. No service is the one solid pill (`feedback/error` +
white) — the loudest status gets the loudest look. Markers use the text
colour, not the hue. The label can be overridden ("Delays up to 10
min"). In code: `<ttc-status-pill status="delays">`.

**Why:** the audit found the TTC's status relies on colour (identical
green checks; red/green bars that contradict the numbers). Shape + label
means colour is never the only signal (WCAG 1.4.1) and works for
colour-blind riders; the shapes echo map symbols. Coloured markers on
the tints only reached 2.0–3.4:1, so they take the text colour instead
(10:1+). This also brings in `feedback/*-subtle`, held back until a real
component needed it.

### 2026-10-05 — Line Badge: line bullets and route numbers

**Decided:** one component family for the audit's most-repeated atom.
`Line badge` (round, Line 1–5 × Small/Default/Large, 20/24/32px) and
`Route badge` (rectangular, Regular/Express × size, grows with the
number, never narrower than it is tall). In code both are
`<ttc-line-badge>` — `line="1"` or `route="52"`.

- **Colour reuses the Theme tokens** (`theme/block` + `theme/on-block`)
  rather than new `line/*` tokens: each badge sets its own Theme mode
  (`data-line`), so it keeps its line colour inside any themed section,
  and every pair already passes AA.
- **Ring:** a badge on a block of its own colour vanishes (Line 1 on a
  Line 1 hero). An optional 2px `theme/on-block` ring fixes it — needed
  for the station-page hero idea.
- **Route colours:** new `route/*` tokens. Regular = TTC red
  (`red-500`, 4.9:1 with white); Express = `green-700` (6.9:1) — the TTC
  site's brighter green fails AA with white.
- **Numbers** in Radio Canada Big Bold, tabular figures.
- **Accessible name** "Line 1" / "Route 52"; `decorative` hides it
  when the name is written next to it.

**Why:** the TTC site audit (Notion *Component Roadmap*) showed line
bullets and route numbers next to almost every piece of service
information, in two shapes. Line 6 (Finch West) isn't in the palette
yet — a later addition (a Theme mode plus its colour).

### 2026-10-05 — Hero: more whitespace; station on the eyebrow line

**Decided:** Hero padding 80px top and bottom (`spacing/80`, was 48) and
64px on the left (`spacing/64`, was `inset/xl` 32) — 352 → 416px tall.
The station is centred on the eyebrow line, the same rule as the page
header. Figma component and `<ttc-hero>` updated together.

**Why:** Owner's call — the hero should feel taller and the text less
tight against the left edge. 64px on the left mirrors the track's 64px
from the right edge, so the composition balances.

### 2026-10-05 — Page header: one station, level with the eyebrow

**Decided:** `Component Header` (every Foundations and Components page)
has **one** route station, centred on the eyebrow line ("Components",
"Foundations"), instead of three evenly spaced stations. The Hero is
unchanged.

**Why:** Three evenly spaced stations read as decoration. Two stations
at the top (tried, then aligned exactly to eyebrow and title) ended up
only 22px apart and crowded the title. One station level with the
title sat almost in the vertical middle of the header and felt too
symmetric. Level with the eyebrow it sits in the upper third — top-
weighted and asymmetric, with the line running on below — and the
eyebrow is always present in this header, so it never aligns with
nothing. The comparisons are in section K of the Visual direction page.

### 2026-10-05 — "Line Block" renamed to "Hero"

**Decided:** The component is **`Hero`** — Figma page and component,
`<ttc-hero line="…">`, class `Hero`, CSS `ttc-hero__*`. "Line block"
stays as the name of the visual *pattern* (a full-bleed line-colour
field) and of the `theme/block` tokens.

**Why:** Components are named by role, which is what people search for
(Helsinki, Atlassian and Carbon do the same); visual words fit patterns
and tokens. The component is unmistakably a hero — display type, Large
buttons, one per view at the top of a page. A role name also leaves room
for other hero styles (a Default-expression hero, an image hero) as
variants of `Hero`; a mid-page colour section would be a separate
component with its own role name (e.g. Banner). Renamed before
publishing, so nothing depends on the old name. Older entries below keep
"Line Block".

### 2026-10-05 — Tonal Secondary on line blocks; official colours stay for the hero

**Decided:**
- **On-colour Secondary is a tint of the line colour, on the opposite
  side from the Primary** (exploration H). Light blocks (Lines 1, 2, 3,
  5): `{hue}-100` fill, `{hue}-900` label, hover `200`, pressed `300`.
  Dark blocks (Line 4, TTC base) keep a dark tint with white text. The
  Primary stays black / white for maximum hierarchy.
- **Line 3** uses a TTC-black label instead of `blue-900`, because
  `blue-900` on the `blue-200` hover is only 4.06:1.
- **The Bold hero keeps the official `500` colours.** Explorations I
  (`600`) and J (`300`) were compared: darker made yellow mustard and
  orange burnt; lighter made purple read as pink. Each cost line
  recognition, which matters most in the hero.
- **Pastel (J) parked** as an idea for a different element or visual
  direction later (spec §1).

**Explored and rejected:** fully tonal buttons (G — `{hue}-900`
Primary): harmonious but the main action lost contrast against blue and
purple blocks (~1.9:1 shape contrast).

**Pipeline fix found on the way:** a Figma description containing
`{hue}-100` broke the build — Style Dictionary treats braces in
`$description` as token references. The sync script now swaps `{ }` in
descriptions for `‹ ›` (with a test).

### 2026-10-04 — On-colour Button and Line Block components; tinted station

**Decided:**
- **`Button / On colour`** — a *separate* Figma component set
  (Primary/Secondary × Large/Default × 5 states = 20 variants), not a
  property on `Button`, which would have doubled it to 90 variants. In
  code it's the same component: `<ttc-button tone="on-colour">`.
  Borderless; fills, hover/active and focus ring all from Theme tokens.
- **`Line Block`** component (Figma + `<ttc-line-block line="…">`):
  eyebrow with line bullet, Heading/XXL, description, projected actions,
  route track. All colour from the Theme mode / `data-line`.
- **`theme/station`** — the station centre uses the line's lightest step
  (`{hue}-100`; white on TTC base). Owner's idea: it reads as white seen
  through the colour (like opacity) while staying a solid colour, and
  stops the station from being the brightest thing in the hero.
- **Focus on a block:** ring = `theme/on-block` over a `theme/block`
  gap, so it stays visible on every block (the default black ring
  disappears on TTC black).

**Why:** turns the Bold-expression patterns from exploration frames into
real, reusable components, in both Figma and code, themed by one
attribute.

### 2026-10-04 — Theme collection built: TTC base + Lines 1–5

**Decided:** A `Theme` variable collection with modes `TTC base`,
`Line 1`–`Line 5` and nine tokens (`theme/block`, `on-block`, `track`,
`accent`, `subtle`, and the on-colour button pair) — table in spec §1.
The pipeline emits `themes.css` (`:root` + `[data-line='N']`), and
Storybook gets a Theme toolbar and a Foundations/Themes story. The
`Visual direction` page binds its screens to the theme tokens and adds
"F — One hero, six themes": the same frame in every mode.

**Why:** Realises the expression × theme model with one set of tokens:
a pattern is designed once and renders in every line colour by switching
a mode (Figma) or an attribute (code).

**Details worth keeping:**
- **Mode limit checked, not assumed:** a throwaway collection on this
  account stopped at **10 modes** ("Limited to 10 modes only"), leaving
  4 spare after the 6 used.
- **Text colour per theme by contrast:** white on TTC black and Line 4
  purple; TTC black on Lines 1, 2, 3, 5. Lines 2 (4.86:1) and 3 (4.72:1)
  pass AA only narrowly with black text — don't lighten those blocks.
- **On dark blocks the on-colour buttons invert** (white Primary) and
  the Secondary becomes a darker step of the block (`neutral-700`,
  `purple-700`).
- Line 3 is kept as a theme although the line closed in 2023 — the
  colour is still part of the TTC standards.

### 2026-10-04 — Two axes: expression (Default/Bold) × theme (TTC base/lines)

**Decided:**
- Keep **both** expressions from the exploration: **A — Default** (calm)
  and **B — Bold** (expressive). Earlier intermediate versions were
  removed; the 56px borderless version became B.
- Add **contextual theming**: a *TTC base* look (white, black, red brand
  accent) for network-wide content, and *line themes* for content about
  a specific line (Line 1 → heavy yellow presence).
- Treat them as **orthogonal**: any expression works with any theme. The
  `Visual direction` page shows the 2×2 matrix (E).

**Why:** The owner didn't want to discard the calm Default look — it
suits everyday screens — and proposed a neutral default with line
colours reserved for line-specific information. Separating "how loud"
from "whose colour" lets a page mix a Bold hero with Default lists in
the same line theme, and mirrors the real TTC: neutral stations, colour
where a specific line is concerned. Productive/expressive is an
established split (IBM Carbon).

**Mapping found while building E:** in Bold × TTC base the block is TTC
black, so on-colour buttons invert — white Primary, `neutral-700`
Secondary — and the route track is TTC red; that block is the same look
as the existing `Component Header`.

**Next:** build the `Theme` collection (modes TTC base, Line 1–5) with
`theme/block`, `theme/track`, `theme/on-block`, `theme/subtle`, and the
CSS `data-line` hook.

### 2026-10-04 — Button gets a Large size (56px)

**Decided:** `size="large"` / `Size=Large` — **56px** tall, `Label/L`
(new text style, 18/24 SemiBold), padding `button/padding-y/large`
(→ `spacing/16`) and `button/padding-x/large` (→ `spacing/32`). Used for
heroes and line blocks, one per view. Built in Figma (15 new variants,
45 total; grid reordered Large → Default → Small), tokens, Angular (with
a test) and Storybook.

**Why:** In the visual-direction exploration the 40px buttons looked
timid under 64px display headings. 48px and 52px were tried and judged
too close to each other; the owner chose **56px**, Helsinki's own
height, which pairs with the heading's scale and exceeds the 48px touch
target. Sizes now step 28 → 40 → 56. The new `Label/L` style exists
because no existing style had an 18px size on a 24px line, which is
what keeps a 56px control compact.

**Note on the 45-variant set:** above the usual ~30 guideline for one
component set, but three sizes is normal for a button, and splitting the
set would make it harder to use.

**Not yet:** the on-colour (borderless) treatment inside line blocks —
still an exploration-only override.

### 2026-10-04 — Signature patterns chosen in the visual-direction exploration

**Decided:** Five patterns, from comparing versions of the same "Plan
your trip" screen on the Figma `Visual direction` page (spec §1): **Line
block**, **Display heading** (Bold), **Route track** (one step darker,
vertical, one station), **Large hero buttons** (52px) and **On-colour
buttons** (borderless inside a line block).

**How they were chosen:** the owner reacted to versions in plain words
("I like how bold this looks, the big yellow with large type and the
track/station element"); each reaction was translated into design terms
and tested as a new version next to the previous one rather than
editing it:
- Hero buttons: 48px felt too close to 52px; 52px (Helsinki uses 56px)
  kept.
- Route track: moved from a horizontal edge under the block to a
  vertical line on the right with a single station, in `yellow-600` —
  tone-on-tone instead of black.
- Display type: tried Medium (Helsinki-style lighter headings), owner
  preferred **Bold** — so the existing Bold heading styles stay; no
  weight token change.
- Buttons: borderless solid fills read better inside a big colour
  block; outlined Secondary stays everywhere else.

**Next:** build them for real — a `Large` Button size, an on-colour
treatment, and the line block / route track as reusable components —
in Figma, tokens and Angular.

### 2026-10-04 — Visual direction: modern and playful (six principles)

**Decided:** A visual direction in `project-spec.md` §1 — modern (flat
and confident; type does the work; restraint) and playful (colour as
wayfinding; the route is our shape; a local, human voice), with the
guardrail that playful never costs accessibility or token use.

**Why:** The owner wants the system to look modern, and sees Helsinki's
design system as modern and playful. Analysing it showed where that
comes from: big flat colour blocks, a signature organic shape (the
"koro" wave), square corners, large light headings, high-contrast
restraint, colour-as-theme, and local storytelling. The principles
translate those into TTC terms — line colours as theme blocks, the
route track as the signature shape — so decisions can be judged
against something written, not taste in the moment. They'll be tested
with a side-by-side sample (current style vs. principles applied)
before changing any tokens.

### 2026-10-04 — Figma tidy: archive section, one header style everywhere

**Decided:**
- `::Playground::` becomes **`::Archive::`**, moved to the end of the
  file, holding `UI Test Frame`, `Colours Scratchpad` and `Single page`.
  Nothing deleted.
- **Roadmap step 6 (UI test frame) is retired, not finished.**
- **Every Foundations page now uses `Component Header`** (route track,
  eyebrow, status badges) — the same header as component pages. Badges
  show `Figma ✓` plus the code state: `CSS tokens ✓` for Colour and
  Spacing & Radius, `CSS tokens — partial` for Typography (text styles
  aren't exported to CSS yet).
- The old `Header` component is renamed `Header (legacy)`.

**Why:** Two header styles in one file read as two systems; the
half-finished test frame and scratch pages read as unfinished work to a
reviewer. Archiving rather than deleting keeps the history (the
scratchpad is the original palette exploration) while the main file
reads clean. The test frame's purpose — validating semantic tokens in
context — is now served by real components and specimen pages.

### 2026-10-04 — Palette matched to official TTC standards: TTC Black, Line 3 blue

**Decided:**
- `neutral-900` → **`#0A0B0C`**, the official **TTC Black** (Pantone
  Black C, CMYK 60/40/40/100 rich black, RGB 10/11/12) — was `#09090B`,
  visually identical. Every token built on `neutral-900` (Primary
  button, focus ring, `surface/inverse`) is now literally TTC black.
- **Blue ramp regenerated** so `blue-500` = **Line 3 Blue `#0082C9`**
  (Pantone 2194), was `#1D7FDA`. Each step keeps its old lightness and
  takes Line 3's hue (OKLCH); contrast re-checked — `text/link`
  (`blue-600`) is 4.77:1 on white (was 4.70), all swatches pass AA with
  the better of white / TTC black text.
- **"TTC official colours" group** added at the top of the Figma
  `Colour` page — Brand (TTC Red, TTC Black, White) and Subway lines
  (Lines 1–5) — each card pointing at the existing primitive, with its
  Pantone and hex.

**Why:** Research against the TTC *Signage and Wayfinding Standards*
(November 2023, §3.3) showed the palette already matched TTC Red and
Lines 1, 2, 4 and 5 exactly; only Line 3 blue differed, and TTC black
is a rich black, not `#000000`. Matching all of them means the system
can say it uses the official colours — a credibility point for the
portfolio.

**Considered and rejected:** keeping `neutral-900` as it was and adding
TTC Black as a separate `colour/black` swatch next to white. It would
create two indistinguishable blacks and the system still wouldn't use
TTC black (everything points at `neutral-900`). The owner's goal —
seeing brand black named alongside white — is met by the grouped
swatches instead, with no duplicate variables.

**Open:** `colour/black` (`#000000`) is unused; remove it or keep it as
a technical value. The standards also define Line 6 Grey `#969594` and
Line 7 Mint `#8BCA98`, not in the palette yet.

### 2026-10-04 — README rewritten for first-time readers; writing rules

**Decided:** The README is rewritten as the project's front door: what
it is and why it's interesting first (a "Worth a look" list of signature
decisions), then a status table, a "Try it" section with commands, and a
"Where things live" table; the maintainer sync rules move to the end.
Six writing rules are added to `project-spec.md` §8: lead with what and
why; plain words; scannable; friendly and direct ("I" in the README,
"you" in guides, neutral in reference docs); honest about status;
Canadian spelling in prose, US in code.

**Why:** The old README read like internal notes — one dense status
paragraph (partly stale), unexplained jargon, and commands only in
`CLAUDE.md`, which is written for agents. For a portfolio, the README
is often the only page a reviewer reads. Voice and tone is also a
standard design-system foundation; starting with docs gives it a real
first consumer before it grows into UI content guidelines.

### 2026-10-04 — First code slice: token pipeline, Angular Button, Storybook

**Decided:**
- **Workspace:** Angular 21 CLI workspace with no app and one library,
  `ttc-ds` (placeholder name, like the `--ttc-` prefix). Same proven
  shape as the owner's sibling design-system project: standalone
  components with signal `input()`s, Vitest, ng-packagr, Storybook 10
  (`@storybook/angular-vite`).
- **Token pipeline:** Figma → `tokens/.figma-raw.json` (agent pull) →
  `scripts/sync-tokens.mjs` → DTCG `tokens/{primitives,tokens,tokens.dark,sizing}.json`
  → Style Dictionary → `variables.css` (`:root`) + `theme-dark.css`
  (`[data-theme='dark']`).
- **CSS names come from Figma's code syntax**, carried in each token's
  `$extensions["com.figma"].codeSyntax.web` — the naming rule lives in
  one place (Figma), not re-implemented in Style Dictionary.
- **Dimensions stay in px**, matching Figma 1:1 (not converted to rem).
- **Alpha colours** become `rgba()` with alpha rounded to 2 decimals.
- **Button** in Angular matches the Figma component: `variant`
  (primary/secondary/danger), `size` (default/small), `disabled`,
  `type` (defaults to `button`). States are CSS (`:hover`, `:active`,
  `:focus-visible`, `:disabled`), not inputs. Every value is a
  `var(--ttc-…)`.
- **Storybook** mirrors the Figma page: Playground, a Variants & states
  grid (hover/active/focus forced with the pseudo-states addon), and the
  same Ready-made examples. The Figma Button page's code badge now reads
  `Angular ✓`.

**Why:**
- This closes the portfolio's biggest gap — the project now runs
  design → tokens → code → docs end to end, for one component.
- Reusing the sibling project's stack avoids re-solving known problems
  (ng-packagr asset paths, Storybook/Vite file access).
- Differences from the sibling's pipeline, needed here: multi-mode
  (Light/Dark) support, alpha colours, and names from code syntax.
- **Refinements over Figma, by design:** focus shows only for keyboard
  focus (`:focus-visible`), which Figma can't express; and Figma's
  inside-stroke outline is matched with a 1px border plus 1px less
  padding, so all variants keep Figma's 40px / 28px heights.
- px over rem keeps code and Figma numerically identical; revisit if
  user font-size scaling becomes a requirement.

**Not yet:** typography text styles aren't exported as CSS (Button uses
the style's primitives directly); the pull is a manual, agent-run step
(the Variables REST API needs an Enterprise plan).

### 2026-10-04 — Lowercase variable names; CSS code names with a temporary `--ttc-` prefix

**Decided:**
- **All 164 Figma variables renamed to lowercase** (`Colour/red/500` →
  `colour/red/500`, `Gap/M` → `gap/m`, `Button/Padding-X/Default` →
  `button/padding-x/default`, …). Renaming keeps variable IDs, so no
  binding broke. Text styles and components stay Title Case. Variable
  names mentioned as text on the `Spacing & Radius` and `Button` pages
  were updated to match. Older entries below keep the names that were
  current when they were written.
- **Every variable has a WEB code syntax**, `var(--ttc-{type}-{name})`,
  set by script from one rule (spec §8), e.g. `action/primary` →
  `var(--ttc-color-action-primary)`, `gap/m` → `var(--ttc-space-gap-m)`.
- **Prefix `--ttc-` is a placeholder.** It must change once the project
  has a real name (the current name is a working title — see the
  2026-10-03 naming entry).

**Why:**
- Mixed casing (`Gap/M`, `text/primary`, `Typography/Font-Size`) read
  as inconsistent and would leak into anything generated from names.
- Code syntax makes Figma Dev Mode show the real CSS variable, and the
  same rule becomes the Style Dictionary name transform — one naming
  rule for design and code, applied by script, never typed by hand.
- Type-first names (`color-`, `space-`, `radius-`, `font-size-`) group
  related variables in code and make the value type obvious; "colour"
  becomes "color" because CSS and developers use US spelling.
- `--ttc-` was the owner's pick over a neutral `--tds-`: it's short and
  obvious. Because the project is TTC-*inspired*, not official, it's
  recorded as temporary rather than final.

### 2026-10-04 — `action/danger` semantic tokens replace `button/danger/*`

**Decided (supersedes the "no `action/danger` token" part of the
2026-08-30 destructive-buttons entry):** new semantic tokens
`action/danger` → `feedback/error`, `action/danger-hover` → `red-700`,
`action/danger-active` → `red-800`. The component tokens
`button/danger/background`, `-hover`, `-active` are deleted; the Danger
button binds `action/danger*` directly, the same way Primary binds
`action/primary*`.

**Why:**
- The `button/danger/*` hover/active tokens had to alias primitives
  directly, skipping the semantic layer — there was no semantic token
  for "error, hovered".
- With Primary now black, the action family is Primary / Secondary /
  Danger; giving Danger the same `action/*` shape keeps it consistent.
- `button/danger/background` was a straight pass-through to
  `feedback/error` — redundant under §2's recurring test.
- The 2026-08-30 *reasoning* still holds and is kept: `action/danger`
  **aliases `feedback/error`** instead of a primitive, so a destructive
  button and an error message stay the same red.
- Named "danger" (not Tractie's "destructive") to match the Button's
  `Variant=Danger`.

### 2026-10-04 — Primary is black; red reserved for danger. Outlined Secondary, lighter Disabled, gap focus ring

**Decided (supersedes the 2026-08-30 "`action/primary` is `red`" entry):**
- `action/primary` → `neutral-900` (black); hover `neutral-800`, active
  `neutral-700` — lighter on interaction, since 900 is the darkest step.
- **Red is reserved for danger and error.** Brand red becomes the brand
  *accent* (cover, route tracks, illustrations), not the action colour.
- **Secondary is outlined:** `action/secondary` → `white`, hover
  `neutral-50`, active `neutral-75`, plus new component token
  `button/secondary/border` → `border/strong`.
- `action/disabled` → `neutral-75`: flat and light.
- **Focus ring = two zero-blur drop shadows**, both bound to tokens:
  `surface/default` at spread `Focus-Ring/Gap` (2) under `border/focus`
  at spread `Focus-Ring/Width` (4) — a 2px gap then a 2px ring. Same
  technique as the owner's sibling design-system file; it's the exact
  equivalent of CSS `box-shadow: 0 0 0 2px <gap>, 0 0 0 4px <ring>`.

**Why:** Building the Button showed `red-500` Primary and `red-600`
Danger were nearly indistinguishable — the 2026-08-30 assumption that
one step darker "reads distinctly" didn't hold. Making Primary black
removes the conflict at the root: red now has one meaning. Black is
equally core to TTC's identity (2026-08-30 `border/focus` entry), and
black primaries are a familiar modern pattern (Geist, Uber, Nike);
white on `neutral-900` is ~19:1. The same pass fixed the other issues
from the Button entry: Secondary-active no longer equals Disabled,
Disabled no longer looks heavier than enabled Secondary, Secondary no
longer vanishes on `surface/subtle`, and the Figma-vs-spec mismatch on
`action/secondary` is resolved by the new values. The shadow focus ring
adds the gap a stroke couldn't, which a black ring on a black button
needs.

**Still open:** Danger hover/active alias primitives directly (no
semantic error-hover token) — *resolved by the `action/danger` entry above*;
`border/focus` on `surface/inverse` is still near-invisible (the gap
colour would need to follow the surface).

**Dark-mode note:** a black Primary must flip to a light value in Dark
mode — a good theming demonstration when step 7 happens.

### 2026-10-04 — Component header: route track moves to the left side

**Decided:** The component page header's route track runs **vertically
down the left side**, fully visible (red line, white-centre stations),
replacing the full-width track along the bottom edge (earlier
2026-10-04 Button entry).

**Why:** Owner's design call. A vertical route reads like a line
diagram running alongside the content, and frees the bottom edge.
Tried and rejected the same day: cropping the track in half at the
frame edge, and adding a red dot inside each station.

### 2026-10-04 — Button v1 and the component page template

**Decided:**
- **Button** component set: `Variant` (Primary, Secondary, Danger) ×
  `Size` (Default 40px, Small 28px) × `State` (Default, Hover, Active,
  Focus, Disabled) = 30 variants, plus a `Label` text property. Every
  fill, text colour, padding, gap, radius and focus-ring width is bound
  to a token. No icons yet (no icon set).
- **New tokens:** `action/secondary-active`; component tokens
  `button/danger/background` (→ `feedback/error`, as decided
  2026-08-30) with `-hover` / `-active`; `Sizing` tokens
  `Button/Padding-X|Y/{Default,Small}`, `Button/Gap`,
  `Focus-Ring/Width`; primitives `Border-Width/{1,2}`.
- **Component page template**, combining three references: a dark
  header with a coloured **track-and-station edge** (the project's
  signature shape, as Helsinki uses its wave) and **status badges**
  (`Draft`, `Figma ✓`, `Angular — not started`) that track the
  design-to-code story; then **Variants & states** with code-style
  property labels (Atlassian); **Ready-made examples** to copy
  (Atlassian); **Usage** do/don't cards (Helsinki); **Specs** mapping
  each part to its token.

**Why:**
- 30 variants is the practical ceiling for one component set; a
  Tertiary/ghost variant and icons were left out until there are
  tokens and an icon set for them (§2's recurring test).
- The status badges make every component page show where it stands in
  the Figma → Angular pipeline — the portfolio's core story.
- The Specs table shows tokens flowing into a component, which is the
  most direct evidence of the token architecture working.

**Known issues found while building (to resolve in the evaluation):**
- **Danger ≈ Primary.** `red-600` vs `red-500` is barely
  distinguishable side by side; the 2026-08-30 assumption that a
  one-step-darker red "reads distinctly" doesn't hold visually.
- **Secondary Active = Disabled.** `action/secondary-active` and
  `action/disabled` are both `neutral-300`.
- **Disabled is low-contrast and heavy:** `text/disabled`
  (`neutral-400`) on `action/disabled` (`neutral-300`), and it reads
  darker than enabled Secondary.
- **Secondary on `surface/subtle`** (`neutral-100` on `neutral-75`)
  nearly disappears.
- **Figma ≠ spec on `action/secondary`** (`neutral-100`/`200` in
  Figma vs `neutral-200`/`300` in §4) — not changed, needs a decision.
- **Danger hover/active alias primitives directly** (`red-700`/`800`):
  a small break in component → semantic layering, since there's no
  semantic error-hover token.
- **Focus ring has no offset gap** — a Figma stroke can't sit away
  from the edge; to revisit in code (§10's code-first category).

### 2026-10-04 — Spacing and radius tokens: gap/inset naming, radius by family

**Decided:** Spacing and radius primitives in `Primitives`; role
tokens in the new `Sizing` collection — `Gap/*`, `Inset/*`, and three
radius families: `Radius/Control` (4), `Radius/Container` (8),
`Radius/Pill` (full). Every role token aliases a primitive and has a
one-line "use for…" description. Details in `project-spec.md` §6. A
`Spacing & Radius` specimen page under Foundations is bound to the
tokens it documents.

**Why:**
- *Radius by family* is the project owner's own framing: a card and an
  input both being 4px is a coincidence of value, not a shared
  decision. Naming the family (`Control`, `Container`) lets each change
  independently — the "make every control square" lever from §2's
  recurring test.
- *Compared with a size-based scale.* Tractie (NS Dutch Railways)
  assigns radius by component size (Small/Default/Large/Full). That's
  simpler but couples unrelated components that happen to share a size.
  Here, families are the semantic layer and numeric primitives sit
  underneath, so a size-like progression is still available.
- *Buttons are in the Controls family*, not their own, so they line up
  with inputs in a form row. Revisit if Button design wants a different
  shape.
- *Gap and Inset instead of Padding*, adopted from Tractie: maps
  one-to-one onto Figma auto-layout gap/padding and avoids "padding"'s
  four-independent-sides implication.
- *Token descriptions*, also from Tractie: every `Sizing` token says
  what it's for, inside Figma, so the system explains itself.
- *Numeric primitive names*, consistent with the typography primitives.
- *Not yet:* control vertical padding and border widths wait for
  Button/Input design (§2's recurring test).

**Exploration hook (portfolio):** the specimen page is live — change
`Radius/Control` to `Radius/0` and every sample control squares off
while cards stay rounded. Worth demonstrating.

**Revisit when:** Button and Input are designed.

### 2026-10-04 — Spartan NG added as a headless-library candidate

**Decided:** [Spartan NG](https://spartan.ng/) joins Angular Aria (+ CDK)
and Angular Primitives as a candidate for complex-interaction
components (see the earlier 2026-10-04 component-approach entry, which
stays as written). The choice is still deferred to the first complex
component.

| Option | What it is | For | Against |
|---|---|---|---|
| **Spartan NG** | Community Angular UI primitives — "install the behavior, copy the styles"; signals-based, SSR- and zoneless-ready, MIT | Headless behaviour plus optional copy-in styled layer, a shadcn-style workflow that fits hand-built styling; active community | Community-maintained; dependencies and stability (e.g. whether it builds on Angular CDK, pre-/post-1.0) to verify at decision time |

**Why:** Found in the project's reference-links list. It fits the same
"borrow behaviour, own the styling" direction, and its copy-the-styles
model is a distinct third approach worth comparing, not just another
headless package.

### 2026-10-04 — Typography tokenized: primitives + fully-bound text styles; cover and page dividers

**Decided:**
- Typography values are **primitive variables in `Primitives`**
  (font family, size, line height, weight), and **text styles** are the
  semantic layer on top — 17 product styles (`Heading/*`,
  `Body/{size}/{weight}`) plus 4 `Documentation/*` styles. Every style
  binds all four properties to variables. Details in `project-spec.md` §5.
- `Typography/default` renamed `Typography/Font-Family/Body`; new
  `Typography/Font-Family/Heading` for Radio Canada Big.
- The Figma file gets a `Cover` page and `::Foundations::`,
  `::Components::`, `::Playground::`, `::Base::` divider pages.

**Why:**
- *Primitives, not a new collection.* An earlier idea was a separate
  `Typography` collection so a Mobile mode could be added later. Putting
  raw values in `Primitives` fits the existing three-layer architecture
  (§2) better; a responsive variant, if it ever happens, belongs in
  role tokens in a multi-mode collection, created when needed.
- *Fully bound styles.* A style that types in its size instead of
  binding it silently drifts from the variables — and from the code
  pipeline (§9, step 10), which exports variables, not styles.
- *Numeric primitive names* (`Font-Size/16`), because headings and body
  share one scale and a t-shirt name like `M` would be ambiguous.
- *Size-first style names* (`Body/M/SemiBold`), so a size's three
  weights group together in Figma's style picker — matching how the
  specimen page is laid out.
- *Separate `Documentation/` styles* keep documentation-page chrome out
  of the product scale, so the scale only contains what products use.
- *No role tokens yet* (`Button/Font-Size` etc.) — per §2's recurring
  test, they wait for the component.
- *Cover and dividers:* the file now reads as a navigable, presentable
  system — a portfolio reviewer opening it lands on a cover, then a
  clear Foundations → Components structure. The cover uses a
  subway-line motif built from the six hue primitives rather than any
  TTC logo, since this is TTC-inspired, not an official product.

**Revisit when:** Button design starts (role tokens), or if responsive
type is explored.

### 2026-10-04 — Components: hand-built styling, headless library for complex behaviour

**Decided (direction only):** Split component implementation by what
each component actually needs:

- **Simple components** — Button, Input, Card, Badge, Alert — are built
  entirely by hand. They're mostly styling and token application, which
  is the core of what this project demonstrates.
- **Complex-interaction components** — Menu, Combobox, Tabs, Dialog,
  Tooltip — use a **headless** (unstyled) library for keyboard
  navigation, focus management, and ARIA semantics, with all visual
  styling still hand-built on the tokens.

**Library choice deferred** until the first complex component is built
(§9, step 10). Candidates:

| Option | What it is | For | Against |
|---|---|---|---|
| **Angular Aria** (`@angular/aria`) + **Angular CDK** | First-party headless accessibility directives from the Angular team; CDK for overlay/positioning | Official, likely best long-term support and alignment with Angular releases | Newer; component coverage may be narrower — verify at decision time |
| **Angular Primitives** ([angularprimitives.com](https://angularprimitives.com/)) | Community headless component library, signals-based | Broad component coverage | Community-maintained; long-term support less certain |
| **Build by hand** | No library | Full control; demonstrates accessibility knowledge | Weeks of work per complex component; easy to get subtly wrong |

Both libraries move fast; their coverage and stability should be
re-checked when the choice is actually made, not taken from this table.

**Why:** Headless libraries ship no styling, so every visual decision —
the part a portfolio reviewer sees — stays with this project's tokens.
Hand-rolling WAI-ARIA keyboard and focus behaviour for something like a
combobox is costly and error-prone, and knowing when *not* to build is
itself worth demonstrating. Deferring the pick costs nothing: nothing
before the first complex component depends on it, and Button is
hand-built either way.

**Exploration option (per §1's principle):** build *one* complex
component (e.g. Tabs) fully by hand and document the accessibility
work, to show an understanding of what the libraries abstract. Optional;
decide when components start.

**Revisit when:** the first complex component's design starts.

### 2026-10-03 — Named "TTC-Inspired Design System"; explore over document

**Decided:** The project is the **TTC-Inspired Design System** (was
"TTC Design System" / "TTC-themed") — a descriptive working title; a
proper project name is still to be brainstormed. Alongside the rename, a guiding
principle was added to `project-spec.md` §1: as a portfolio piece, the
project should explore and show what's possible, not only follow
established documentation and convention.

**Why:** "Inspired" says what the project actually is — TTC branding is
the starting point, not something to reproduce faithfully — and makes
clear it isn't an official TTC product. The principle makes explicit
how to break ties: when the conventional answer and a more exploratory
one are both reasonable, the exploratory one is a valid pick for a
portfolio, provided the reasoning is logged here. Decisions are meant
to be tried and revisited rather than perfected up front.

### 2026-10-03 — Typography scale v1 and `Typography` specimen page

**Decided:** A first-draft type scale (§5 of `project-spec.md`): Radio
Canada Big Bold for headings (XXL 64/72 → S 20/28), Radio Canada for
body (L 18/28 → XS 12/16) in Regular/SemiBold/Bold. Laid out on the
Figma `Typography` page as a specimen — font previews, one row per body
size with a card per weight, one row per heading size — replacing an
earlier rough draft on the same page.

**Why:** Typography is the next foundation (§9, step 8), and seeing
the scale rendered at real sizes is a faster way to judge it than
debating numbers. Deliberately a *draft*: values are round pixel
numbers (§8), line heights step on a 4px rhythm, and nothing is
tokenized yet so it stays cheap to change. Radio Canada Big for
headings matches the existing `Header` component's title.

**How it's built:** every text and surface colour on the page is bound
to a semantic token (`text/primary`, `text/secondary`,
`surface/default`, `surface/subtle`), and body text binds `fontFamily`
to `Typography/default` — so the specimen doubles as another check of
the colour tokens, like the `UI Test Frame`. Cards have no corner
radius since no radius tokens exist yet.

**Revisit when:** a real component (Button, Input) uses the scale.
Open checks: whether Body XS (12/16) works for paragraphs or only
captions, and whether Heading M and S are distinct enough to keep both.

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

**Figma build notes:** extending the `Base Swatch Row` component to 11
slots hit a Plugin API propagation bug and required detaching the
Neutral row — see [`figma-build-notes.md`](figma-build-notes.md#2026-08-30--extending-base-swatch-row-for-neutral-50--75).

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
built (§9, step 9) — not created now, since the component-role tier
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

**Decided:** §9 step 6 (a UI test frame using only semantic tokens)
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
alert, tabs, and nav item get added once Component design (§9, step 9)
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
`Mode 1` → `Light` (done ahead of Dark mode, §9 step 7, since Figma mode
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

**2. Figma-first vs. code-first design-decision workflow (§10):** value
questions get resolved in Figma first, then ported to code; questions
that depend on real interactive behavior get resolved in code first,
then ported back to Figma. Directly governs how the upcoming §4
semantic-token decisions (currently all "value questions") get resolved,
and sets expectations for later component work.

**3. Prefer rounded pixel values over precise computed decimals (§8):**
a cheap, general rule that will matter almost immediately once
typography/line-height tokens are added (§9, step 8).

**4. Token pipeline for implementation (§9, step 10):** Figma Variables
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
revisiting once §9 reaches steps 9–10.

### 2026-08-30 — Geometry tokens will live in a separate `Sizing` collection, not `Tokens`

**Decided:** When spacing/radius tokens are added (§9, step 8), they go
into a new `Sizing` Figma variable collection — single mode, never
theme-branched — not into the `Tokens` collection alongside color
semantics.

**Why:** Adopted from a sibling design-system project's own token
architecture. Their reasoning: a Figma variable collection is a
mode-sharing boundary, not a category label — modes are set per
collection, not per variable. `Tokens` exists specifically because color
semantics are the type most likely to need Light/Dark modes (§9, step
7). Geometry (radius, spacing, padding) essentially never varies by
theme, so folding it into `Tokens` now would force every future geometry
token to carry a meaningless, unused "dark-mode" value once that
collection actually gains a second mode. Splitting them up front avoids
a retrofit once Dark mode lands.

**Status:** Decided now, ahead of need — `Sizing` itself isn't created
until §9 step 8 actually adds geometry tokens.

### 2026-08-30 — Resolved: component token layer deferred; `feedback/*-subtle` deferred

**Decided:** Two of the three §7 open questions are resolved as "not yet" —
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
inception, ahead of starting the implementation phase (§9, step 10).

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
`Colour/neutral/900` — matches the `category/scale` convention in §8,
with an added `Colour/` grouping folder since `Primitives` may hold
other categories (spacing, typography, etc.) later. Collection and
group names here are what's actually in the file, superseding the
`Primitives / Color` / `Semantic / Color` naming sketched in §9 before
this was built.

**Scopes:** left at `ALL_SCOPES` rather than narrowed per-property.
Unlike semantic or component tokens — which are scoped to a specific
use (e.g. `TEXT_FILL` only) per the usual guidance — primitives are raw
building blocks referenced by many future semantic tokens across fills,
strokes, and text, so a broad scope is appropriate here rather than a
gap to close later.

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
in §9, step 1.

### 2026-08-17 — Primitive color values registered

**Decided:** The six brand hue ramps (red, yellow, purple, blue, green,
orange — 9 steps each) and the neutral scale (9 steps + white + black)
are finalized and recorded in §3, sourced directly from the `Colour
Swatches` page in Figma via the MCP connection.

**Why:** All six hue ramps are now built the same way — a `Base Swatch
Row` component instance per hue, each row holding nine `Base Colour
Swatch` instances with a labeled step and hex value — so the palette is
internally consistent and ready to convert into Figma variables (§9).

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
  by IBM Carbon; considered but left open pending §7.
- 4+ layers (e.g. an added "system" tier for multi-brand support) —
  rejected as over-engineering for a single-brand solo project.
