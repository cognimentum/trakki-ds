# System map

> **Generated — do not edit.** Run `npm run system-map` after changing a component; `npm run tokens:test` fails while this file is out of date. Source: `scripts/system-map.mjs`.

What is connected to what, right now. *Why* it is that way lives in the [decision log](decision-log.md); how to use one component lives on its Figma doc page and in Storybook.

## Components

| Component | Selector | Built from | Used by |
|---|---|---|---|
| AccessibilityStatus | `trakki-accessibility-status` | Icon, LineBadge, StatusPill | *Patterns/All Alerts*, *Patterns/Union Station* |
| Accordion | `trakki-accordion` | AccordionItem (projected) | *Patterns/Union Station* |
| AccordionItem | `trakki-accordion-item` | Icon | Accordion, *Patterns/Union Station* |
| Alert | `trakki-alert` | LineBadge, StatusPill | *Patterns/All Alerts*, *Patterns/Line Status* |
| AppBar | `trakki-app-bar` | NavLink (projected) | — |
| Button | `trakki-button` | — | *Patterns/All Alerts*, *Patterns/Form layout*, *Patterns/Line Status*, *Patterns/Union Station* |
| Card | `trakki-card` | CardDetail (projected) | *Patterns/Union Station* |
| CardDetail | `trakki-card-detail` | Icon | Card, *Patterns/Union Station* |
| Checkbox | `trakki-checkbox` | Icon | *Patterns/Form layout* |
| Combobox | `trakki-combobox` | Icon, LineBadge, TextField, TextFieldInput | *Patterns/Form layout* |
| CountBadge | `trakki-count-badge` | — | TrackSection, TrackSection |
| FieldGroup | `trakki-field-group` | Icon | *Patterns/Form layout* |
| Hero | `trakki-hero` | — | *Patterns/All Alerts*, *Patterns/Line Status*, *Patterns/Union Station* |
| Icon | `trakki-icon` | — | AccessibilityStatus, AccordionItem, CardDetail, Checkbox, Combobox, FieldGroup, LineChip, Link, Message, NavLink, RouteDiagram, StatusPill, TextField, TripLine |
| LineBadge | `trakki-line-badge` | — | AccessibilityStatus, Alert, Combobox, LineChip, LineStatus, RouteDiagram, *Patterns/All Alerts* |
| LineChip | `trakki-line-chip` | LineBadge, Icon | *Patterns/All Alerts*, *Patterns/Form layout* |
| LineStatus | `trakki-line-status` | LineBadge, StatusPill | LineStatusBoard, *Patterns/Union Station* |
| LineStatusBoard | `trakki-line-status-board` | LineStatus (projected) | — |
| Link | `a[trakkiLink]` | Icon | *Patterns/All Alerts*, *Patterns/Union Station* |
| Loading | `trakki-loading` | — | — |
| Message | `trakki-message` | Icon | — |
| NavLink | `a[trakkiNavLink]` | Icon | AppBar |
| Radio | `trakki-radio` | — | — |
| RouteDiagram | `trakki-route-diagram` | Icon, LineBadge, StatusPill | *Patterns/Line Status* |
| RouteTrack | `trakki-route-track` | — | StatusSummary, TrackSection, TrackSection |
| Segment | `trakki-segment` | — | SegmentedControl, *Patterns/All Alerts* |
| SegmentedControl | `trakki-segmented-control` | Segment (projected) | *Patterns/All Alerts* |
| StatusPill | `trakki-status-pill` | Icon | AccessibilityStatus, Alert, LineStatus, RouteDiagram, StatusSummary, TripLine |
| StatusSummary | `trakki-status-summary` | StatusPill, RouteTrack | *Patterns/All Alerts*, *Patterns/Line Status*, *Patterns/Union Station* |
| TextField | `trakki-text-field` | Icon | Combobox |
| TrackSection | `trakki-track-section` | CountBadge (projected), RouteTrack (projected), CountBadge (projected), RouteTrack (projected) | *Patterns/All Alerts*, *Patterns/Line Status*, *Patterns/Union Station* |
| TripLine | `trakki-trip-line` | Icon, StatusPill | — |

## Directives

| Directive | Selector | Pairs with |
|---|---|---|
| CheckboxInput | `input[type=checkbox][trakkiCheckbox]` | Checkbox |
| LineChipInput | `input[type=checkbox][trakkiLineChip], input[type=radio][trakkiLineChip]` | LineChip |
| RadioInput | `input[type=radio][trakkiRadio]` | Radio |
| SegmentInput | `input[type=radio][trakkiSegment]` | Segment |
| TextFieldInput | `input[trakkiInput], textarea[trakkiInput]` | TextField |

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
| `border-width/4` | `--trakki-border-width-4` | Alert, Card, Checkbox, Radio |
| `surface/subtle` | `--trakki-color-surface-subtle` | Combobox, CountBadge, Message, RouteDiagram |
| `typography/font-size/18` | `--trakki-font-size-18` | Button, Hero, LineBadge, TextField |
| `typography/font-size/20` | `--trakki-font-size-20` | AppBar, Card, LineStatusBoard, Message |
| `layout/track-gap` | `--trakki-layout-track-gap` | Hero, RouteDiagram, StatusSummary, TrackSection |
| `inset/l` | `--trakki-space-inset-l` | Alert, Card, Message, TrackSection |
| `theme/track` | `--trakki-theme-track` | AppBar, Hero, Loading, RouteTrack |
| `badge/size/default` | `--trakki-badge-size-default` | AccordionItem, CountBadge, LineBadge |
| `overlay/hover` | `--trakki-color-overlay-hover` | AccordionItem, AppBar, SegmentedControl |
| `typography/font-size/12` | `--trakki-font-size-12` | AppBar, CountBadge, LineBadge |
| `icon/size/default` | `--trakki-icon-size-default` | AppBar, Button, Icon |
| `icon/size/small` | `--trakki-icon-size-small` | Button, Icon, LineChip |
| `typography/line-height/16` | `--trakki-line-height-16` | AppBar, CountBadge, LineBadge |
| `spacing/20` | `--trakki-space-20` | Checkbox, Loading, Radio |
| `spacing/32` | `--trakki-space-32` | CountBadge, FieldGroup, LineChip |
| `theme/focus-accent` | `--trakki-theme-focus-accent` | Checkbox, Radio, TextField |
| `track/size` | `--trakki-track-size` | Hero, RouteDiagram, RouteTrack |
| `badge/size/small` | `--trakki-badge-size-small` | CountBadge, LineBadge |
| `feedback/success` | `--trakki-color-feedback-success` | Alert, Message |
| `typography/font-size/24` | `--trakki-font-size-24` | RouteDiagram, TrackSection |
| `icon/size/large` | `--trakki-icon-size-large` | Button, Icon |
| `input/padding-x/default` | `--trakki-input-padding-x-default` | Combobox, TextField |
| `input/padding-y/default` | `--trakki-input-padding-y-default` | Combobox, TextField |
| `typography/line-height/32` | `--trakki-line-height-32` | RouteDiagram, TrackSection |
| `spacing/2` | `--trakki-space-2` | Hero, TextField |
| `spacing/8` | `--trakki-space-8` | AppBar, Loading |
| `gap/l` | `--trakki-space-gap-l` | Hero, TrackSection |
| `inset/xs` | `--trakki-space-inset-xs` | AppBar, LineChip |
| `track/line` | `--trakki-track-line` | Hero, RouteTrack |
| `track/ring` | `--trakki-track-ring` | Hero, RouteTrack |

### Used widely (5+ components)

Foundations most components rely on — a change here moves the whole system.

| Token | CSS variable | Components |
|---|---|---|
| `typography/font-family/body` | `--trakki-font-family-body` | 25 |
| `text/primary` | `--trakki-color-text-primary` | 22 |
| `typography/line-height/24` | `--trakki-line-height-24` | 19 |
| `typography/font-size/16` | `--trakki-font-size-16` | 18 |
| `typography/font-size/14` | `--trakki-font-size-14` | 16 |
| `typography/line-height/20` | `--trakki-line-height-20` | 16 |
| `gap/s` | `--trakki-space-gap-s` | 16 |
| `border-width/1` | `--trakki-border-width-1` | 13 |
| `border/default` | `--trakki-color-border-default` | 13 |
| `typography/font-weight/bold` | `--trakki-font-weight-bold` | 13 |
| `surface/default` | `--trakki-color-surface-default` | 12 |
| `text/secondary` | `--trakki-color-text-secondary` | 12 |
| `typography/font-weight/semibold` | `--trakki-font-weight-semibold` | 12 |
| `radius/pill` | `--trakki-radius-pill` | 11 |
| `gap/xs` | `--trakki-space-gap-xs` | 11 |
| `border/focus` | `--trakki-color-border-focus` | 10 |
| `focus-ring/width` | `--trakki-focus-ring-width` | 10 |
| `inset/m` | `--trakki-space-inset-m` | 10 |
| `focus-ring/gap` | `--trakki-focus-ring-gap` | 9 |
| `typography/font-weight/regular` | `--trakki-font-weight-regular` | 9 |
| `radius/control` | `--trakki-radius-control` | 9 |
| `typography/font-family/heading` | `--trakki-font-family-heading` | 8 |
| `gap/m` | `--trakki-space-gap-m` | 8 |
| `theme/block` | `--trakki-theme-block` | 8 |
| `theme/on-block` | `--trakki-theme-on-block` | 8 |
| `border-width/2` | `--trakki-border-width-2` | 7 |
| `spacing/4` | `--trakki-space-4` | 7 |
| `text/disabled` | `--trakki-color-text-disabled` | 6 |
| `text/on-color` | `--trakki-color-text-on-color` | 6 |
| `typography/line-height/28` | `--trakki-line-height-28` | 6 |
| `action/disabled` | `--trakki-color-action-disabled` | 5 |
| `action/primary` | `--trakki-color-action-primary` | 5 |
| `border/strong` | `--trakki-color-border-strong` | 5 |
| `feedback/error` | `--trakki-color-feedback-error` | 5 |
| `layout/gutter` | `--trakki-layout-gutter` | 5 |
| `layout/title-min` | `--trakki-layout-title-min` | 5 |
| `radius/container` | `--trakki-radius-container` | 5 |
| `inset/s` | `--trakki-space-inset-s` | 5 |
| `theme/station` | `--trakki-theme-station` | 5 |
