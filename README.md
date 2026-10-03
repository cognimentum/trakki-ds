# TTC Design System

A TTC (Toronto Transit Commission)-themed design system — a portfolio
project demonstrating design system architecture, design tokens,
theming, and component-driven development. Built and designed solo,
using Figma for tokens/components and this repo for implementation.

## Status

Pre-implementation. Primitive and semantic (Light mode) color tokens
are live as Figma variables, currently being validated group-by-group
in a `UI Test Frame` Figma page built using only semantic tokens
(Surface and Border groups done; Action/Feedback/Overlay next). No
application code exists yet — implementation will be in Angular once
the token foundation is in place.

See [`docs/project-spec.md`](docs/project-spec.md) for exactly where
things stand, including the roadmap and a full decision log of *why*
each architecture choice was made.

## Where things live

- [`docs/project-spec.md`](docs/project-spec.md) — living source of
  truth for architecture and design decisions. Start here.
- [`CLAUDE.md`](CLAUDE.md) — loaded automatically by Claude Code (and
  read natively by some other AI coding tools) at the start of every
  session; points any agent at the docs below without relying on it to
  go looking.
- [`resources/`](resources/) — earlier planning notes, kept for
  historical context.
- **Figma file:** https://www.figma.com/design/ZxE90SVOH7BjWXhYCtJLG7/TTCDS?node-id=428-20&t=CeC3q7VdPBR7jLkV-1

Research links, inspiration, and project-management notes live in
Notion, not this repo.

## Stack

- **Design tokens:** Figma Variables (primitive → semantic → optional
  component-role tiers), compiled to CSS via
  [Style Dictionary](https://styledictionary.com/) once implementation
  starts
- **Implementation:** Angular (not yet started)

`CLAUDE.md` currently only points to the docs below — its own
commands/repo-layout section is filled in once implementation begins.

## Keeping this file in sync

This file is a derived summary of `docs/project-spec.md` — it has no
ground truth of its own. Update it in the same change whenever:

- A roadmap step in `project-spec.md` §7 flips to done, or the current
  focus changes → update **Status** here to match.
- A framework/stack decision is recorded in the Decision Log → update
  **Stack**.
- A new top-level doc is added (e.g. a docs/Storybook site later) → add
  it under **Where things live**.
- The Figma file URL/fileKey ever changes → update it here *and* in
  `CLAUDE.md` *and* `project-spec.md` — all three currently duplicate it.

If `project-spec.md` says something this file doesn't, that's a bug —
fix both in the same change, don't leave this file for later.
