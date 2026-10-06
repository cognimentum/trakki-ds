# System map

> **Generated — do not edit.** Run `npm run system-map` after changing a component; `npm run tokens:test` fails while this file is out of date. Source: `scripts/system-map.mjs`.

What is connected to what, right now. *Why* it is that way lives in the [decision log](decision-log.md); how to use one component lives on its Figma doc page and in Storybook.

## Components

| Component | Selector | Built from | Used by |
|---|---|---|---|
| AccessibilityStatus | `ttc-accessibility-status` | Icon, LineBadge, StatusPill | *Patterns/All Alerts* |
| Accordion | `ttc-accordion` | AccordionItem (projected) | — |
| AccordionItem | `ttc-accordion-item` | Icon | Accordion |
| Alert | `ttc-alert` | LineBadge, StatusPill | *Patterns/All Alerts*, *Patterns/Line Status* |
| Button | `ttc-button` | — | *Patterns/All Alerts*, *Patterns/Line Status* |
| Checkbox | `ttc-checkbox` | Icon | — |
| CountBadge | `ttc-count-badge` | — | *Patterns/All Alerts* |
| Hero | `ttc-hero` | — | *Patterns/All Alerts*, *Patterns/Line Status* |
| Icon | `ttc-icon` | — | AccessibilityStatus, AccordionItem, Checkbox, LineChip, Link, StatusPill, TextField |
| LineBadge | `ttc-line-badge` | — | AccessibilityStatus, Alert, LineChip, LineStatus, *Patterns/All Alerts* |
| LineChip | `ttc-line-chip` | LineBadge, Icon | *Patterns/All Alerts* |
| LineStatus | `ttc-line-status` | LineBadge, StatusPill | LineStatusBoard, *Patterns/Line Status* |
| LineStatusBoard | `ttc-line-status-board` | LineStatus (projected) | *Patterns/Line Status* |
| Link | `a[ttcLink]` | Icon | *Patterns/All Alerts* |
| Radio | `ttc-radio` | — | — |
| RouteTrack | `ttc-route-track` | — | StatusSummary, *Patterns/All Alerts*, *Patterns/Line Status* |
| Segment | `ttc-segment` | — | SegmentedControl, *Patterns/All Alerts* |
| SegmentedControl | `ttc-segmented-control` | Segment (projected) | *Patterns/All Alerts* |
| StatusPill | `ttc-status-pill` | Icon | AccessibilityStatus, Alert, LineStatus, StatusSummary |
| StatusSummary | `ttc-status-summary` | StatusPill, RouteTrack | *Patterns/All Alerts*, *Patterns/Line Status* |
| TextField | `ttc-text-field` | Icon | — |

## Directives

| Directive | Selector | Pairs with |
|---|---|---|
| CheckboxInput | `input[type=checkbox][ttcCheckbox]` | Checkbox |
| LineChipInput | `input[type=checkbox][ttcLineChip], input[type=radio][ttcLineChip]` | LineChip |
| RadioInput | `input[type=radio][ttcRadio]` | Radio |
| SegmentInput | `input[type=radio][ttcSegment]` | Segment |
| TextFieldInput | `input[ttcInput], textarea[ttcInput]` | TextField |

## Patterns

| Pattern | Built from |
|---|---|
| Patterns/All Alerts | Hero, Button, Link, StatusSummary, LineBadge, LineChip, LineChipInput, SegmentedControl, Segment, SegmentInput, CountBadge, Alert, AccessibilityStatus, RouteTrack |
| Patterns/Line Status | Hero, Button, StatusSummary, Alert, RouteTrack, LineStatusBoard, LineStatus |

## Shared tokens

Tokens used by two or more components. Before splitting or changing one, check every consumer. To split, add a component token that aliases the shared one first, then change it.

### Shared by a few (2–4 components)

| Token | CSS variable | Used by |
|---|---|---|
| `typography/font-size/18` | `--ttc-font-size-18` | Button, Hero, LineBadge, TextField |
| `gap/m` | `--ttc-space-gap-m` | AccessibilityStatus, Alert, LineStatus, LineStatusBoard |
| `theme/station` | `--ttc-theme-station` | Checkbox, Hero, Radio, RouteTrack |
| `badge/size/default` | `--ttc-badge-size-default` | AccordionItem, CountBadge, LineBadge |
| `border-width/4` | `--ttc-border-width-4` | Alert, Checkbox, Radio |
| `feedback/error` | `--ttc-color-feedback-error` | Alert, StatusPill, TextField |
| `typography/font-family/heading` | `--ttc-font-family-heading` | Hero, LineBadge, LineStatusBoard |
| `spacing/2` | `--ttc-space-2` | Hero, RouteTrack, TextField |
| `spacing/4` | `--ttc-space-4` | AccordionItem, Link, SegmentedControl |
| `gap/xs` | `--ttc-space-gap-xs` | AccessibilityStatus, Alert, TextField |
| `inset/s` | `--ttc-space-inset-s` | AccordionItem, CountBadge, LineChip |
| `theme/focus-accent` | `--ttc-theme-focus-accent` | Checkbox, Radio, TextField |
| `badge/size/small` | `--ttc-badge-size-small` | CountBadge, LineBadge |
| `overlay/hover` | `--ttc-color-overlay-hover` | AccordionItem, SegmentedControl |
| `typography/font-size/12` | `--ttc-font-size-12` | CountBadge, LineBadge |
| `icon/size/default` | `--ttc-icon-size-default` | Button, Icon |
| `icon/size/large` | `--ttc-icon-size-large` | Button, Icon |
| `icon/size/small` | `--ttc-icon-size-small` | Button, Icon |
| `typography/line-height/16` | `--ttc-line-height-16` | CountBadge, LineBadge |
| `typography/line-height/28` | `--ttc-line-height-28` | Hero, LineStatusBoard |
| `radius/container` | `--ttc-radius-container` | Alert, LineStatusBoard |
| `spacing/16` | `--ttc-space-16` | Hero, RouteTrack |
| `spacing/20` | `--ttc-space-20` | Checkbox, Radio |
| `spacing/48` | `--ttc-space-48` | Hero, RouteTrack |
| `spacing/64` | `--ttc-space-64` | Hero, StatusSummary |
| `spacing/8` | `--ttc-space-8` | Hero, RouteTrack |
| `theme/track` | `--ttc-theme-track` | Hero, RouteTrack |

### Used widely (5+ components)

Foundations most components rely on — a change here moves the whole system.

| Token | CSS variable | Components |
|---|---|---|
| `typography/font-family/body` | `--ttc-font-family-body` | 16 |
| `typography/line-height/24` | `--ttc-line-height-24` | 15 |
| `text/primary` | `--ttc-color-text-primary` | 14 |
| `typography/font-size/16` | `--ttc-font-size-16` | 13 |
| `typography/font-size/14` | `--ttc-font-size-14` | 12 |
| `typography/line-height/20` | `--ttc-line-height-20` | 12 |
| `border-width/1` | `--ttc-border-width-1` | 10 |
| `border/default` | `--ttc-color-border-default` | 10 |
| `surface/default` | `--ttc-color-surface-default` | 10 |
| `gap/s` | `--ttc-space-gap-s` | 10 |
| `radius/pill` | `--ttc-radius-pill` | 9 |
| `inset/m` | `--ttc-space-inset-m` | 9 |
| `border/focus` | `--ttc-color-border-focus` | 8 |
| `focus-ring/gap` | `--ttc-focus-ring-gap` | 8 |
| `focus-ring/width` | `--ttc-focus-ring-width` | 8 |
| `typography/font-weight/bold` | `--ttc-font-weight-bold` | 8 |
| `typography/font-weight/regular` | `--ttc-font-weight-regular` | 8 |
| `typography/font-weight/semibold` | `--ttc-font-weight-semibold` | 8 |
| `text/secondary` | `--ttc-color-text-secondary` | 7 |
| `radius/control` | `--ttc-radius-control` | 7 |
| `theme/block` | `--ttc-theme-block` | 7 |
| `theme/on-block` | `--ttc-theme-on-block` | 7 |
| `border-width/2` | `--ttc-border-width-2` | 6 |
| `text/disabled` | `--ttc-color-text-disabled` | 6 |
| `text/on-color` | `--ttc-color-text-on-color` | 6 |
| `action/disabled` | `--ttc-color-action-disabled` | 5 |
| `action/primary` | `--ttc-color-action-primary` | 5 |
| `border/strong` | `--ttc-color-border-strong` | 5 |
