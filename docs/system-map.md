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
| AppBar | `ttc-app-bar` | NavLink (projected) | — |
| Button | `ttc-button` | — | *Patterns/All Alerts*, *Patterns/Form layout*, *Patterns/Line Status*, *Patterns/Union Station* |
| Card | `ttc-card` | CardDetail (projected) | *Patterns/Union Station* |
| CardDetail | `ttc-card-detail` | Icon | Card, *Patterns/Union Station* |
| Checkbox | `ttc-checkbox` | Icon | *Patterns/Form layout* |
| Combobox | `ttc-combobox` | Icon, LineBadge, TextField, TextFieldInput | *Patterns/Form layout* |
| CountBadge | `ttc-count-badge` | — | TrackSection, TrackSection |
| FieldGroup | `ttc-field-group` | Icon | *Patterns/Form layout* |
| Hero | `ttc-hero` | — | *Patterns/All Alerts*, *Patterns/Line Status*, *Patterns/Union Station* |
| Icon | `ttc-icon` | — | AccessibilityStatus, AccordionItem, CardDetail, Checkbox, Combobox, FieldGroup, LineChip, Link, Message, NavLink, RouteDiagram, StatusPill, TextField, TripLine |
| LineBadge | `ttc-line-badge` | — | AccessibilityStatus, Alert, Combobox, LineChip, LineStatus, RouteDiagram, *Patterns/All Alerts* |
| LineChip | `ttc-line-chip` | LineBadge, Icon | *Patterns/All Alerts*, *Patterns/Form layout* |
| LineStatus | `ttc-line-status` | LineBadge, StatusPill | LineStatusBoard, *Patterns/Union Station* |
| LineStatusBoard | `ttc-line-status-board` | LineStatus (projected) | — |
| Link | `a[ttcLink]` | Icon | *Patterns/All Alerts*, *Patterns/Union Station* |
| Loading | `ttc-loading` | — | — |
| Message | `ttc-message` | Icon | — |
| NavLink | `a[ttcNavLink]` | Icon | AppBar |
| Radio | `ttc-radio` | — | — |
| RouteDiagram | `ttc-route-diagram` | Icon, LineBadge, StatusPill | *Patterns/Line Status* |
| RouteTrack | `ttc-route-track` | — | StatusSummary, TrackSection, TrackSection |
| Segment | `ttc-segment` | — | SegmentedControl, *Patterns/All Alerts* |
| SegmentedControl | `ttc-segmented-control` | Segment (projected) | *Patterns/All Alerts* |
| StatusPill | `ttc-status-pill` | Icon | AccessibilityStatus, Alert, LineStatus, RouteDiagram, StatusSummary, TripLine |
| StatusSummary | `ttc-status-summary` | StatusPill, RouteTrack | *Patterns/All Alerts*, *Patterns/Line Status*, *Patterns/Union Station* |
| TextField | `ttc-text-field` | Icon | Combobox |
| TrackSection | `ttc-track-section` | CountBadge (projected), RouteTrack (projected), CountBadge (projected), RouteTrack (projected) | *Patterns/All Alerts*, *Patterns/Line Status*, *Patterns/Union Station* |
| TripLine | `ttc-trip-line` | Icon, StatusPill | — |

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
| Patterns/Form layout | Button, Checkbox, CheckboxInput, Combobox, FieldGroup, LineChip, LineChipInput |
| Patterns/Line Status | Hero, Button, StatusSummary, Alert, TrackSection, RouteDiagram |
| Patterns/Union Station | Hero, Button, Link, StatusSummary, LineStatus, AccessibilityStatus, Card, CardDetail, Accordion, AccordionItem, TrackSection |

## Shared tokens

Tokens used by two or more components. Before splitting or changing one, check every consumer. To split, add a component token that aliases the shared one first, then change it.

### Shared by a few (2–4 components)

| Token | CSS variable | Used by |
|---|---|---|
| `border-width/4` | `--ttc-border-width-4` | Alert, Card, Checkbox, Radio |
| `surface/subtle` | `--ttc-color-surface-subtle` | Combobox, CountBadge, Message, RouteDiagram |
| `typography/font-size/18` | `--ttc-font-size-18` | Button, Hero, LineBadge, TextField |
| `typography/font-size/20` | `--ttc-font-size-20` | AppBar, Card, LineStatusBoard, Message |
| `layout/track-gap` | `--ttc-layout-track-gap` | Hero, RouteDiagram, StatusSummary, TrackSection |
| `inset/l` | `--ttc-space-inset-l` | Alert, Card, Message, TrackSection |
| `theme/track` | `--ttc-theme-track` | AppBar, Hero, Loading, RouteTrack |
| `badge/size/default` | `--ttc-badge-size-default` | AccordionItem, CountBadge, LineBadge |
| `overlay/hover` | `--ttc-color-overlay-hover` | AccordionItem, AppBar, SegmentedControl |
| `typography/font-size/12` | `--ttc-font-size-12` | AppBar, CountBadge, LineBadge |
| `icon/size/default` | `--ttc-icon-size-default` | AppBar, Button, Icon |
| `icon/size/small` | `--ttc-icon-size-small` | Button, Icon, LineChip |
| `typography/line-height/16` | `--ttc-line-height-16` | AppBar, CountBadge, LineBadge |
| `spacing/20` | `--ttc-space-20` | Checkbox, Loading, Radio |
| `spacing/32` | `--ttc-space-32` | CountBadge, FieldGroup, LineChip |
| `theme/focus-accent` | `--ttc-theme-focus-accent` | Checkbox, Radio, TextField |
| `track/size` | `--ttc-track-size` | Hero, RouteDiagram, RouteTrack |
| `badge/size/small` | `--ttc-badge-size-small` | CountBadge, LineBadge |
| `feedback/success` | `--ttc-color-feedback-success` | Alert, Message |
| `typography/font-size/24` | `--ttc-font-size-24` | RouteDiagram, TrackSection |
| `icon/size/large` | `--ttc-icon-size-large` | Button, Icon |
| `input/padding-x/default` | `--ttc-input-padding-x-default` | Combobox, TextField |
| `input/padding-y/default` | `--ttc-input-padding-y-default` | Combobox, TextField |
| `typography/line-height/32` | `--ttc-line-height-32` | RouteDiagram, TrackSection |
| `spacing/2` | `--ttc-space-2` | Hero, TextField |
| `spacing/8` | `--ttc-space-8` | AppBar, Loading |
| `gap/l` | `--ttc-space-gap-l` | Hero, TrackSection |
| `inset/xs` | `--ttc-space-inset-xs` | AppBar, LineChip |
| `track/line` | `--ttc-track-line` | Hero, RouteTrack |
| `track/ring` | `--ttc-track-ring` | Hero, RouteTrack |

### Used widely (5+ components)

Foundations most components rely on — a change here moves the whole system.

| Token | CSS variable | Components |
|---|---|---|
| `typography/font-family/body` | `--ttc-font-family-body` | 25 |
| `text/primary` | `--ttc-color-text-primary` | 22 |
| `typography/line-height/24` | `--ttc-line-height-24` | 19 |
| `typography/font-size/16` | `--ttc-font-size-16` | 18 |
| `typography/font-size/14` | `--ttc-font-size-14` | 16 |
| `typography/line-height/20` | `--ttc-line-height-20` | 16 |
| `gap/s` | `--ttc-space-gap-s` | 16 |
| `border-width/1` | `--ttc-border-width-1` | 13 |
| `border/default` | `--ttc-color-border-default` | 13 |
| `typography/font-weight/bold` | `--ttc-font-weight-bold` | 13 |
| `surface/default` | `--ttc-color-surface-default` | 12 |
| `text/secondary` | `--ttc-color-text-secondary` | 12 |
| `typography/font-weight/semibold` | `--ttc-font-weight-semibold` | 12 |
| `radius/pill` | `--ttc-radius-pill` | 11 |
| `gap/xs` | `--ttc-space-gap-xs` | 11 |
| `border/focus` | `--ttc-color-border-focus` | 10 |
| `focus-ring/width` | `--ttc-focus-ring-width` | 10 |
| `inset/m` | `--ttc-space-inset-m` | 10 |
| `focus-ring/gap` | `--ttc-focus-ring-gap` | 9 |
| `typography/font-weight/regular` | `--ttc-font-weight-regular` | 9 |
| `radius/control` | `--ttc-radius-control` | 9 |
| `typography/font-family/heading` | `--ttc-font-family-heading` | 8 |
| `gap/m` | `--ttc-space-gap-m` | 8 |
| `theme/block` | `--ttc-theme-block` | 8 |
| `theme/on-block` | `--ttc-theme-on-block` | 8 |
| `border-width/2` | `--ttc-border-width-2` | 7 |
| `spacing/4` | `--ttc-space-4` | 7 |
| `text/disabled` | `--ttc-color-text-disabled` | 6 |
| `text/on-color` | `--ttc-color-text-on-color` | 6 |
| `typography/line-height/28` | `--ttc-line-height-28` | 6 |
| `action/disabled` | `--ttc-color-action-disabled` | 5 |
| `action/primary` | `--ttc-color-action-primary` | 5 |
| `border/strong` | `--ttc-color-border-strong` | 5 |
| `feedback/error` | `--ttc-color-feedback-error` | 5 |
| `layout/gutter` | `--ttc-layout-gutter` | 5 |
| `layout/title-min` | `--ttc-layout-title-min` | 5 |
| `radius/container` | `--ttc-radius-container` | 5 |
| `inset/s` | `--ttc-space-inset-s` | 5 |
| `theme/station` | `--ttc-theme-station` | 5 |
