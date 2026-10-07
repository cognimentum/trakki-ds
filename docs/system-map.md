# System map

> **Generated — do not edit.** Run `npm run system-map` after changing a component; `npm run tokens:test` fails while this file is out of date. Source: `scripts/system-map.mjs`.

What is connected to what, right now. *Why* it is that way lives in the [decision log](decision-log.md); how to use one component lives on its Figma doc page and in Storybook.

## Components

| Component | Selector | Built from | Used by |
|---|---|---|---|
| AccessibilityStatus | `ttc-accessibility-status` | Icon, LineBadge, StatusPill | *Patterns/All Alerts*, *Patterns/Union Station* |
| Accordion | `ttc-accordion` | AccordionItem (projected) | *Patterns/Union Station* |
| AccordionItem | `ttc-accordion-item` | Icon | Accordion, *Patterns/Union Station* |
| Alert | `ttc-alert` | LineBadge, StatusPill | *Patterns/All Alerts*, *Patterns/Line Status* |
| Button | `ttc-button` | — | *Patterns/All Alerts*, *Patterns/Line Status*, *Patterns/Union Station* |
| Card | `ttc-card` | CardDetail (projected) | *Patterns/Union Station* |
| CardDetail | `ttc-card-detail` | Icon | Card, *Patterns/Union Station* |
| Checkbox | `ttc-checkbox` | Icon | — |
| CountBadge | `ttc-count-badge` | — | TrackSection, TrackSection |
| Hero | `ttc-hero` | — | *Patterns/All Alerts*, *Patterns/Line Status*, *Patterns/Union Station* |
| Icon | `ttc-icon` | — | AccessibilityStatus, AccordionItem, CardDetail, Checkbox, LineChip, Link, StatusPill, TextField |
| LineBadge | `ttc-line-badge` | — | AccessibilityStatus, Alert, LineChip, LineStatus, *Patterns/All Alerts* |
| LineChip | `ttc-line-chip` | LineBadge, Icon | *Patterns/All Alerts* |
| LineStatus | `ttc-line-status` | LineBadge, StatusPill | LineStatusBoard, *Patterns/Line Status*, *Patterns/Union Station* |
| LineStatusBoard | `ttc-line-status-board` | LineStatus (projected) | *Patterns/Line Status* |
| Link | `a[ttcLink]` | Icon | *Patterns/All Alerts*, *Patterns/Union Station* |
| Radio | `ttc-radio` | — | — |
| RouteTrack | `ttc-route-track` | — | StatusSummary, TrackSection, TrackSection |
| Segment | `ttc-segment` | — | SegmentedControl, *Patterns/All Alerts* |
| SegmentedControl | `ttc-segmented-control` | Segment (projected) | *Patterns/All Alerts* |
| StatusPill | `ttc-status-pill` | Icon | AccessibilityStatus, Alert, LineStatus, StatusSummary |
| StatusSummary | `ttc-status-summary` | StatusPill, RouteTrack | *Patterns/All Alerts*, *Patterns/Line Status*, *Patterns/Union Station* |
| TextField | `ttc-text-field` | Icon | — |
| TrackSection | `ttc-track-section` | CountBadge (projected), RouteTrack (projected), CountBadge (projected), RouteTrack (projected) | *Patterns/All Alerts*, *Patterns/Line Status*, *Patterns/Union Station* |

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
| Patterns/All Alerts | Hero, Button, Link, StatusSummary, LineBadge, LineChip, LineChipInput, SegmentedControl, Segment, SegmentInput, Alert, AccessibilityStatus, TrackSection |
| Patterns/Line Status | Hero, Button, StatusSummary, Alert, TrackSection, LineStatusBoard, LineStatus |
| Patterns/Union Station | Hero, Button, Link, StatusSummary, LineStatus, AccessibilityStatus, Card, CardDetail, Accordion, AccordionItem, TrackSection |

## Shared tokens

Tokens used by two or more components. Before splitting or changing one, check every consumer. To split, add a component token that aliases the shared one first, then change it.

### Shared by a few (2–4 components)

| Token | CSS variable | Used by |
|---|---|---|
| `border-width/4` | `--ttc-border-width-4` | Alert, Card, Checkbox, Radio |
| `typography/font-size/18` | `--ttc-font-size-18` | Button, Hero, LineBadge, TextField |
| `theme/station` | `--ttc-theme-station` | Checkbox, Hero, Radio, RouteTrack |
| `badge/size/default` | `--ttc-badge-size-default` | AccordionItem, CountBadge, LineBadge |
| `feedback/error` | `--ttc-color-feedback-error` | Alert, StatusPill, TextField |
| `layout/gutter` | `--ttc-layout-gutter` | Hero, StatusSummary, TrackSection |
| `layout/track-gap` | `--ttc-layout-track-gap` | Hero, StatusSummary, TrackSection |
| `typography/line-height/28` | `--ttc-line-height-28` | Card, Hero, LineStatusBoard |
| `radius/container` | `--ttc-radius-container` | Alert, Card, LineStatusBoard |
| `spacing/4` | `--ttc-space-4` | AccordionItem, Link, SegmentedControl |
| `gap/xs` | `--ttc-space-gap-xs` | AccessibilityStatus, Alert, TextField |
| `inset/s` | `--ttc-space-inset-s` | AccordionItem, CountBadge, LineChip |
| `theme/focus-accent` | `--ttc-theme-focus-accent` | Checkbox, Radio, TextField |
| `badge/size/small` | `--ttc-badge-size-small` | CountBadge, LineBadge |
| `overlay/hover` | `--ttc-color-overlay-hover` | AccordionItem, SegmentedControl |
| `typography/font-size/12` | `--ttc-font-size-12` | CountBadge, LineBadge |
| `typography/font-size/20` | `--ttc-font-size-20` | Card, LineStatusBoard |
| `icon/size/default` | `--ttc-icon-size-default` | Button, Icon |
| `icon/size/large` | `--ttc-icon-size-large` | Button, Icon |
| `icon/size/small` | `--ttc-icon-size-small` | Button, Icon |
| `typography/line-height/16` | `--ttc-line-height-16` | CountBadge, LineBadge |
| `spacing/2` | `--ttc-space-2` | Hero, TextField |
| `spacing/20` | `--ttc-space-20` | Checkbox, Radio |
| `gap/l` | `--ttc-space-gap-l` | Hero, TrackSection |
| `inset/l` | `--ttc-space-inset-l` | Alert, Card |
| `theme/track` | `--ttc-theme-track` | Hero, RouteTrack |
| `track/line` | `--ttc-track-line` | Hero, RouteTrack |
| `track/ring` | `--ttc-track-ring` | Hero, RouteTrack |
| `track/size` | `--ttc-track-size` | Hero, RouteTrack |

### Used widely (5+ components)

Foundations most components rely on — a change here moves the whole system.

| Token | CSS variable | Components |
|---|---|---|
| `typography/font-family/body` | `--ttc-font-family-body` | 18 |
| `text/primary` | `--ttc-color-text-primary` | 16 |
| `typography/line-height/24` | `--ttc-line-height-24` | 15 |
| `typography/font-size/16` | `--ttc-font-size-16` | 14 |
| `typography/font-size/14` | `--ttc-font-size-14` | 12 |
| `typography/line-height/20` | `--ttc-line-height-20` | 12 |
| `gap/s` | `--ttc-space-gap-s` | 12 |
| `border-width/1` | `--ttc-border-width-1` | 11 |
| `border/default` | `--ttc-color-border-default` | 11 |
| `surface/default` | `--ttc-color-surface-default` | 11 |
| `typography/font-weight/bold` | `--ttc-font-weight-bold` | 10 |
| `typography/font-weight/regular` | `--ttc-font-weight-regular` | 9 |
| `radius/pill` | `--ttc-radius-pill` | 9 |
| `inset/m` | `--ttc-space-inset-m` | 9 |
| `border/focus` | `--ttc-color-border-focus` | 8 |
| `focus-ring/gap` | `--ttc-focus-ring-gap` | 8 |
| `focus-ring/width` | `--ttc-focus-ring-width` | 8 |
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
| `typography/font-family/heading` | `--ttc-font-family-heading` | 5 |
| `layout/title-min` | `--ttc-layout-title-min` | 5 |
| `gap/m` | `--ttc-space-gap-m` | 5 |
