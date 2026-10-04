# CLAUDE.md

Guidance for Claude Code (or any other AI agent) working in this
repository. This file is loaded automatically at the start of every
session — keep it short and pointer-shaped, not a copy of the docs it
points to.

## Start here

- [`docs/project-spec.md`](docs/project-spec.md) — the living source of
  truth for the current architecture and design decisions. Read this
  before making or suggesting any architecture/token decision.
- [`docs/decision-log.md`](docs/decision-log.md) — *why* each choice
  was made, newest first. New decisions get an entry at the top, in
  the same change that updates `project-spec.md`.
- [`docs/figma-build-notes.md`](docs/figma-build-notes.md) — Figma
  Plugin API gotchas and build details; check before editing the Figma
  file programmatically.
- [`README.md`](README.md) — current status and orientation, kept in
  sync with `project-spec.md` (see that file's own "Keeping this file
  in sync" section — the same obligation applies here).

## Figma

**File:** https://www.figma.com/design/ZxE90SVOH7BjWXhYCtJLG7/TTCDS?node-id=428-20&t=CeC3q7VdPBR7jLkV-1
(fileKey `ZxE90SVOH7BjWXhYCtJLG7`) — needed for every `use_figma` /
`get_variable_defs` / `get_metadata` call against this project.

## Notion

Research and inspiration live in Notion, readable through the Notion
MCP connection: [Transit](https://app.notion.com/p/2b2ad8c9fe9f80ab89daff35ee054f8f)
(project page) and its
[🔖 Reference Links](https://app.notion.com/p/3b3ad8c9fe9f804cac0ac738eb47939f)
database. Check it when looking for inspiration or prior research.

## Commands

None yet — no application code exists. This section gets filled in
once Angular implementation starts (`project-spec.md` §8, step 10):
build/test/storybook commands, repo layout, and the token pipeline,
following the pattern of the sibling `design-system` project's own
`CLAUDE.md`.
