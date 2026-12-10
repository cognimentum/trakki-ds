# CLAUDE.md

Guidance for Claude Code (or any other AI agent) working in this
repository. This file is loaded automatically at the start of every
session — keep it short and pointer-shaped, not a copy of the docs it
points to.

## Start here

- [`docs/project-spec.md`](docs/project-spec.md) — the living source of
  truth for the current architecture and design decisions. Read this
  before making or suggesting any architecture/token decision. Its §1
  *Scope and decision rights* says what's in, deferred or out, and what
  you may do without asking. Apply it; never widen it.
- [`docs/decision-log.md`](docs/decision-log.md) — *why* each choice
  was made, newest first. New decisions get an entry at the top, in
  the same change that updates `project-spec.md`.
- [`docs/figma-build-notes.md`](docs/figma-build-notes.md) — Figma
  Plugin API gotchas and build details; check before editing the Figma
  file programmatically.
- [`docs/token-pipeline.md`](docs/token-pipeline.md) — how tokens get
  from Figma into CSS (pull → sync → build), step by step.
- [`docs/system-map.md`](docs/system-map.md) — **generated**: what's
  connected to what right now (components, patterns, shared tokens). Read
  it before changing or splitting a shared token; run `npm run system-map`
  after changing a component (`npm run tokens:test` fails while it's stale).
- [`README.md`](README.md) — current status and orientation, kept in
  sync with `project-spec.md` (see that file's own "Keeping this file
  in sync" section — the same obligation applies here).

## Shorthand: always link it

When a reply names one of these, link it the first time: a file path with
the current line (`docs/project-spec.md:776`, found with grep at that
moment, since lines move) or the Notion page. Never a bare "§9" or "M2".

| Term | Where it lives |
|---|---|
| Spec §1–§10 | `docs/project-spec.md`, its `## N.` headings |
| Spec §9 step N (e.g. step 7, Dark mode) | the numbered list in spec §9 |
| M0–M6 (app milestones) | spec §9, Step 4; Component Roadmap → *Step 4 — Showcase app* |
| Step 0–4 (audit → reimagine → invent → app) | Component Roadmap |
| Phase 1–4, readiness tests | AI-Readiness Roadmap (Notion); tests in the AI Readiness Report |
| AC-2b, LP-A, US-1, AA-1… | Figma exploration frames (named on the Component Roadmap Log) |

## Voice and tone

Every word — rider copy and docs alike — follows the project skill
`.claude/skills/voice-and-tone` (tone by situation, the transit word list,
the decision log template). CLAUDE.md itself stays imperative and terse.

## Design direction

**Modern and playful** (`project-spec.md` §1, *Direction check*): Helsinki's
design system is the target feel (expressive); Atlassian is the
respected but more formal counterpoint. Every visual proposal says in
one line how it fits. Functional components get a functional core plus
one playful detail.

**Accessibility first** (`project-spec.md` §1) is the second driver:
riders with access needs are a main journey. Step-free information is
never more than one step away; AA always; colour never the only signal;
contrast always calculated, never typed.

**Mobile-first** (`project-spec.md` §1) is a driver at the same level:
design every component and screen at phone width first, then widen.
Every pattern shows a phone layout; no screen is done desktop-only.

## Figma

**File:** https://www.figma.com/design/ZxE90SVOH7BjWXhYCtJLG7/Trakki-DS?node-id=428-20
(fileKey `ZxE90SVOH7BjWXhYCtJLG7`) — needed for every `use_figma` /
`get_variable_defs` / `get_metadata` call against this project.
**App file:** https://www.figma.com/design/2oz9sKbl4Iz2BeTEaTJjM8 (fileKey
`2oz9sKbl4Iz2BeTEaTJjM8`, team Playground) — the showcase app's screens,
built only from the *published* design system library, never local copies.

## Notion

Research and inspiration live in Notion, readable through the Notion
MCP connection: [Transit](https://app.notion.com/p/2b2ad8c9fe9f80ab89daff35ee054f8f)
(project page) and its
[🔖 Reference Links](https://app.notion.com/p/3b3ad8c9fe9f804cac0ac738eb47939f)
database. Check it when looking for inspiration or prior research.
Case-study ideas for the portfolio are parked in
[Case Study — Ideas & Story Beats](https://app.notion.com/p/3f0ad8c9fe9f8185b29dea5d207a3066)
(also under Transit) — add new story beats or assets to capture there,
not in this repo.
The component plan (audit → reimagine → invent, build order, findings)
lives in [Component Roadmap](https://app.notion.com/p/3f0ad8c9fe9f81fda3a6f874ded4340f) —
tick items and add findings there as work progresses.
Every new idea, "good enough for now" item or stray thought goes to the
[Ideas](https://app.notion.com/p/41ead8c9fe9f81138106e5d1eb1f7824) database
(under Transit) — status Inbox, a title and where it came from; the owner
triages it later (Track, Size, Energy, Trigger). You may propose values for
a small batch and write only what they confirm; never set them unprompted.
If Notion isn't connected in a session, say so and ask where to hold the
idea; never drop it silently.
[Parked Refinements](https://app.notion.com/p/3f1ad8c9fe9f81a09807eb18b89645fd)
is the old list, kept as a record.

**The owner follows the work on one page:** the
[📍 Now](https://app.notion.com/p/407ad8c9fe9f8122bdd4ced0a6f5eeae) page (linked
from the banner at the top of Transit). Starting a session? Run the project
skill `.claude/skills/pickup` (it builds the card below and one choice), or
read it (then the spec's §9
*Next up* line and the Component Roadmap's Log for detail), and open with
the same card in chat: you are here · next (one per track; MAIN is the
next, side tracks are options) · other options. Never list several "next"
items on one track. Each track's home page opens with a four-line state
card (see [Tracks](https://app.notion.com/p/41ead8c9fe9f81f0afe4dee630e253c1));
refresh the cards and Now's finish line with the project skill
`.claude/skills/track-state`, from evidence, never from memory. At the end
of a session, offer the three Housekeeping steps on the Now page (refresh the
tracks · triage 5 Inbox items, proposed by you and confirmed by the owner · commit).
Ending a session, or when the position changes: update Now (you are
here, next per track, last session, the date).
Stopping with work unfinished, or asked whether the session is safe to
close? Run the project skill `.claude/skills/save-state` (also when the owner
says "handoff" here); it writes `docs/state/`. When citing a repo doc,
quote the 2–3 lines that matter in chat.
[`docs/figma-build-notes.md`](docs/figma-build-notes.md) opens with a
quick reference of Figma node IDs and the recipe for a new component
doc page.

**Before designing a new component** (an agent checklist — skipping it
once led to a design that missed existing work):
1. Read `project-spec.md` §1 (principles, expression × theme) and §9
   (doc page template) in full, not just the *Next up* line.
2. Read the Component Roadmap's **Ground rules** in Notion.
3. Search the Figma file for an existing preview of the component (by
   name, across pages) — patterns often appear in other pages' Examples
   first.
4. Build the doc page from the recipe in `figma-build-notes.md`.

**After changing a component in Figma** (a rule, not a suggestion): run
`scripts/figma-doc-audit.js` (read-only, via `use_figma`) on its page and
fix what it finds — property links, component and slot descriptions,
Specs/Accessibility token names, tokens used but undocumented, contrast
numbers (always calculated, never typed from memory), stations, clipped
focus rings. Before a commit, run it
on every component page.

**Any design system change** — component, token, layout rule, doc page,
even a one-line review fix — runs the project skill
`.claude/skills/ds-change`: brief (what's fixed, what's shared) → build →
review by type → close the loop. After the owner publishes the library and
the app file accepts the update, run `scripts/figma-app-audit.js` (read-only)
on the app file: phone screens on phone variants, library-only instances,
no collapsed text.

## Commands

```bash
npm install

npm run tokens:refresh   # tokens:sync (Figma dump → tokens/*.json) + tokens:build (→ CSS)
npm run tokens:test      # node --test for scripts/ (the sync transform)
npm run icons:build      # icons/icons.json → projects/ttc-ds/src/lib/icon/icons.generated.ts

npx ng test ttc-ds --watch=false   # component unit tests (Vitest)
npx ng build ttc-ds                # build the library to dist/ttc-ds
npm run storybook                  # Storybook dev server, port 6006
npm run build-storybook            # static Storybook → storybook-static/

npm run app                        # build the library (watching) and serve the showcase app
npm run app:test                   # build the library, then the app's tests
npm run app:share                  # production build, served on :4400 — then `ngrok http 4400`
                                   # for a temporary public link (owner's say-so first; no deploy)
```

## Repo layout

Angular 21 CLI workspace: one library, `ttc-ds`, its Storybook, and the
showcase app `transit-app` (Step 4), which imports the library from its
build (`dist/ttc-ds`) like any consumer. `ttc-ds` and the `--ttc-` CSS prefix are **placeholders**
until the project has a real name (`project-spec.md` §8).

- `tokens/` — token **sources**, generated, never hand-edited:
  `primitives.json`, `tokens.json` (Light), `tokens.dark.json` (Dark),
  `sizing.json`, `theme.{base,line-1…line-5}.json`,
  `layout.{phone,wide}.json` — 1:1 with the Figma
  collections/modes.
  `.figma-raw.json` (gitignored) is the raw Figma pull.
  `style-dictionary.config.mjs` builds them.
- `scripts/sync-tokens.mjs` — Figma dump → DTCG JSON. Throws rather than
  guesses on anything unknown (collection, mode, FLOAT scope, missing
  code syntax, dangling alias). Tests in `sync-tokens.test.mjs`.
- `scripts/build-tokens.mjs` — runs every Style Dictionary build (light,
  dark, line themes, layout).
- `icons/icons.json` — the curated Phosphor icon list (the only icons
  that ship). `scripts/build-icons.mjs` generates `icons.generated.ts`
  (never hand-edit) and `icons/.figma-icons.json` (gitignored, path data
  for importing icons into Figma).
- `projects/ttc-ds/tokens/variables.css` (`:root`), `theme-dark.css`
  (`[data-theme='dark']`), `themes.css` (`[data-line='1']` …) and
  `layout.css` (Phone on `:root`, Wide from 768px) —
  **build output**, inside the library because ng-packagr only ships
  assets from within the project root.
- `projects/transit-app/` — the showcase app. Screens inject
  `TransitDataSource` (`src/app/data/`) and never see where data comes
  from: typed fixtures + demo scenarios (`?scenario=…`) today, a live TTC
  feed at M6. `provideTransitData()` in `app.config.ts` is the one switch.
- `projects/ttc-ds/src/lib/<component>/` — `.ts` (standalone, signal
  `input()`s), `.html`, `.scss`, `.spec.ts`, `.stories.ts`.
- `projects/ttc-ds/.storybook/` — Storybook 10 (`@storybook/angular-vite`),
  with the a11y and pseudo-states addons.

**Components only use `var(--ttc-…)`** — never a hardcoded value — and
the token CSS is loaded once globally, never imported by a component.

## Token pipeline

Full guide, including the exact read-only `use_figma` pull script:
[`docs/token-pipeline.md`](docs/token-pipeline.md). When asked to sync
tokens from Figma, follow it — pull twice (Figma truncates at 20KB),
merge into `tokens/.figma-raw.json`, then `npm run tokens:refresh`.
