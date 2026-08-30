# CLAUDE.md

Guidance for Claude Code (or any other AI agent) working in this
repository. This file is loaded automatically at the start of every
session — keep it short and pointer-shaped, not a copy of the docs it
points to.

## Start here

- [`docs/project-spec.md`](docs/project-spec.md) — the living source of
  truth for architecture and design decisions, including the full
  decision log of *why* each choice was made. Read this before making
  or suggesting any architecture/token decision.
- [`README.md`](README.md) — current status and orientation, kept in
  sync with `project-spec.md` (see that file's own "Keeping this file
  in sync" section — the same obligation applies here).

## Figma

**File:** https://www.figma.com/design/ZxE90SVOH7BjWXhYCtJLG7/TTCDS?node-id=428-20&t=CeC3q7VdPBR7jLkV-1
(fileKey `ZxE90SVOH7BjWXhYCtJLG7`) — needed for every `use_figma` /
`get_variable_defs` / `get_metadata` call against this project.

## Commands

None yet — no application code exists. This section gets filled in
once Angular implementation starts (`project-spec.md` §7, step 10):
build/test/storybook commands, repo layout, and the token pipeline,
following the pattern of the sibling `design-system` project's own
`CLAUDE.md`.
