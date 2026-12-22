# Figma doc audit, 2026-12-17

Read-only run of `scripts/figma-doc-audit.js` over the component, pattern and
motif pages of the Trakki DS file.

## Coverage

29 pages:

- 28 ran through the full script.
- Route Track: the script stopped with `TypeError: not a function` (cause not
  found). Links, token names and contrast text were checked by hand: no
  findings. Descriptions are present. Clipping was not checked.

Not covered: Foundations (except Route Track), Explorations, Base, Archive.

## To fix

| Page | Finding |
|---|---|
| All Alerts | Stations on Anatomy, Usage, Accessibility and Code sit 60px below their headings |
| Union Station | Stations on the same four sections sit 68px below their headings |
| Combobox | The focus ring on "Field" is cut off by "Examples" |

**Fixed the same day:** the eight stations were moved to their headings, and
clipping was turned off on Combobox "Examples" (no cut rings left). Only
these findings were re-checked, not the whole audit. These are doc page
changes, so the library needs no publish for them.

## Accepted findings

| Page | Finding | Why |
|---|---|---|
| Text Field | Filled and Error variants aren't linked to *Value* | Fixed sample text; `figma-build-notes.md` |
| Field Group | Default variants aren't linked to *Error message*, Error variants to *Hint* | Each variant holds one of the two layers; `figma-build-notes.md` |

## No findings

Missing component or slot descriptions, unknown token names, tokens used but
not in Specs.

## Contrast numbers, recalculated

Every ratio stated on the component and pattern pages was recalculated from
`tokens/` (Light) and compared. All match except one sentence:

| Page | It says | Calculated |
|---|---|---|
| Line Status | "text 15.1–17.9:1 on white and on the line tints" | 15.1–17.9:1 on white; 8.9–16.1:1 on the line tints |

It still passes AA (4.5:1). Fixed the same day: the sentence now gives both
ranges.

Limit: each claim was matched to its token pair by its wording and the token
values, with a few pairs confirmed in the component styles, not by reading
the colour of every Figma layer.
