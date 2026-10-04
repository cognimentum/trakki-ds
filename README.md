# TTC-Inspired Design System

A design system inspired by the TTC (Toronto Transit Commission) — a
portfolio project exploring design system architecture, design tokens,
theming, and component-driven development. Built and designed solo,
using Figma for tokens/components and this repo for implementation.
Not an official TTC product.

## Status

Pre-implementation. Primitive and semantic (Light mode) color tokens
are live as Figma variables, currently being validated group-by-group
in a `UI Test Frame` Figma page built using only semantic tokens
(Surface and Border groups done; Action/Feedback/Overlay next). A
first-draft typography scale, spacing and radius tokens exist as
Figma variables and text styles, each with a specimen page. The first
component, Button, is designed in Figma with a documentation page. No application code exists yet —
implementation will be in Angular once the token foundation is in
place.

See [`docs/project-spec.md`](docs/project-spec.md) for exactly where
things stand, including the roadmap, and
[`docs/decision-log.md`](docs/decision-log.md) for *why* each
architecture choice was made.

## Where things live

- [`docs/project-spec.md`](docs/project-spec.md) — living source of
  truth for the current architecture and design decisions. Start here.
- [`docs/decision-log.md`](docs/decision-log.md) — dated record of
  *why* each decision was made, newest first.
- [`docs/figma-build-notes.md`](docs/figma-build-notes.md) — how the
  Figma file was built: Plugin API gotchas and layout fixes.
- [`CLAUDE.md`](CLAUDE.md) — loaded automatically by Claude Code (and
  read natively by some other AI coding tools) at the start of every
  session; points any agent at the docs below without relying on it to
  go looking.
- [`resources/`](resources/) — earlier planning notes, kept for
  historical context.
- **Figma file:** https://www.figma.com/design/ZxE90SVOH7BjWXhYCtJLG7/TTCDS?node-id=428-20&t=CeC3q7VdPBR7jLkV-1

Research links, inspiration, and project-management notes live in
Notion, not this repo: [**Transit**](https://app.notion.com/p/2b2ad8c9fe9f80ab89daff35ee054f8f)
(project page), including the
[**🔖 Reference Links**](https://app.notion.com/p/3b3ad8c9fe9f804cac0ac738eb47939f)
database of design systems, Figma libraries and articles used as
inspiration. These are private to the owner's Notion workspace.

## Stack

- **Design tokens:** Figma Variables (primitive → semantic → optional
  component-role tiers), compiled to CSS via
  [Style Dictionary](https://styledictionary.com/) once implementation
  starts
- **Implementation:** Angular (not yet started). Hand-built styling on
  the tokens; a headless library (Angular Aria, Angular Primitives or
  Spartan NG, not yet chosen) for complex-interaction components only

`CLAUDE.md` currently only points to the docs below — its own
commands/repo-layout section is filled in once implementation begins.

## Keeping this file in sync

This file is a derived summary of `docs/project-spec.md` — it has no
ground truth of its own. Update it in the same change whenever:

- A roadmap step in `project-spec.md` §9 flips to done, or the current
  focus changes → update **Status** here to match.
- A framework/stack decision is recorded in `decision-log.md` → update
  **Stack**.
- A new top-level doc is added (e.g. a docs/Storybook site later) → add
  it under **Where things live**.
- The Figma file URL/fileKey ever changes → update it here *and* in
  `CLAUDE.md` *and* `project-spec.md` — all three currently duplicate it.

If `project-spec.md` says something this file doesn't, that's a bug —
fix both in the same change, don't leave this file for later.
