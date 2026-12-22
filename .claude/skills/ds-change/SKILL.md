---
name: ds-change
description: Use when changing anything in the design system — a component, variant, token, layout rule or doc page, in code or in Figma — including small fixes from a review ("move the icon", "add padding"), and before calling such a change done or committing it.
---

# Design system change

Every change runs the same cycle, so the result doesn't depend on what one
session remembered: **brief → build → review → close the loop.** Context
lives in `CLAUDE.md` and the docs it points to; this skill is the cycle.

## 1. Brief (write it in chat before building)

Fill in every line. "—" is an answer; a blank line isn't.

```
Change:     what changes, in one sentence
Why:        the feedback or need, quoted when it came from the owner
Fixed:      what must not change (names, tokens, other variants, rider copy, accessibility)
Driver:     how it serves modern & playful · accessibility first · mobile-first
Touches:    code / Figma library / app file / tokens / docs
Shared:     components or tokens affected (from docs/system-map.md)
```

Small fix from a review → the brief can be 3 lines, but **Fixed** and
**Shared** are always filled in.

## 2. Build

Code and Figma together, in the same change. Phone width first. For a
layout difference, try in order: auto layout (wrap, fill, min width) →
a Layout mode value → a `Width` variant (structure only).

## 3. Review by type of change

| Change | Check |
|---|---|
| Colour | Contrast **calculated** (never typed) for every state, Light and Dark, each line theme; colour never the only signal |
| Layout / spacing | 320, 375 and 1280 with no sideways scroll; stations still meet their first line; Figma variant and mode match the code |
| Type | Hierarchy holds on a phone; text styles, not loose values |
| Component | `npx ng test trakki-ds --watch=false`; Storybook story per state; `scripts/figma-doc-audit.js` on its page, fixed until clean; the checks in `docs/accessibility.md` |
| Token | `npm run tokens:refresh` then `npm run tokens:test`; every consumer in the system map still right |
| App screens | `npm run app:test`; screenshots at 375 and 1280; `scripts/figma-app-audit.js` on the app file |

## 4. Close the loop (before saying done)

- [ ] `npm run system-map` (tokens:test fails while it's stale)
- [ ] `docs/project-spec.md` describes the new state; `docs/decision-log.md` has an entry at the top (voice-and-tone template)
- [ ] README still true (spec's "Keeping this file in sync")
- [ ] Figma library changed → ask the owner to **publish**; after they accept the update in the app file → run `figma-app-audit.js` there
- [ ] Notion: **📍 Now** page updated (step ticked if its proof holds, last session); anything "good enough for now" → the Notion *Ideas* database (status Inbox), with where it came from
- [ ] A concept new to the owner → Learning Log entry
- [ ] Summary to the owner: what changed, checks run with results, what's waiting on them

## Common mistakes

| Mistake | Fix |
|---|---|
| Fixed the master, assumed screens follow | Instances keep their variant; publish ≠ updated. Run the app audit |
| Variant grew, doc page shifted | Re-run the doc audit: stations move with the content |
| Fixed-height frame around Fill text | Hug height; text resizes by height |
| A no-heading rule broke one kind of content | Check every content type that section holds (rows, boxed messages, loading) |
| Said "done" with the app file stale | Done means published, accepted and audited — or say what's still waiting |
