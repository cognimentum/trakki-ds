# Figma Build Notes

How the Figma file was actually built: Plugin API gotchas, layout fixes,
and other implementation details that matter for maintaining the file
but aren't design decisions. **Newest first.** Design decisions and their
reasoning live in [`decision-log.md`](decision-log.md); the current state
lives in [`project-spec.md`](project-spec.md).

## Quick reference (as of 2026-10-05)

Node IDs for `use_figma` scripts (fileKey `ZxE90SVOH7BjWXhYCtJLG7`).
Remember: switch page with `await figma.setCurrentPageAsync(page)` once
per call; load another page with `await page.loadAsync()` before
instancing its components.

| What | Page | Documentation frame | Component set(s) |
|---|---|---|---|
| Button | `936:560` | `937:2` | `Button` `936:621` · `Button / On colour` `1005:73` |
| Hero | `1006:2` | `1007:4` | `Hero` component `1006:3` |
| Line Badge | `1062:111` | `1063:361` | `Line badge` `1062:142` · `Route badge` `1062:155` |
| Status Pill | `1076:10` | `1076:57` | `Status pill` `1076:26` |
| Line Status Board | `1112:2` | `1114:62` | `Line status row` `1114:61` · `Line status board` (component) `1112:16` |
| Alert | `1120:2` | `1122:57` | `Alert` `1121:187` |
| Status Summary | `1158:10` | `1163:8` | `Status summary` component `1158:11` |
| Route Track (Foundations, motif) | `1158:2` | `1161:3882` | `Route track` component `1158:7` |
| Route Diagram | `1599:2` | `1599:500` | `Route diagram station` `1599:202` · `Route diagram fold` `1599:287` · `Route diagram stretch` `1599:360` · `Route diagram` `1599:371` (native slots) |
| Trip Line | `1622:2` | `1622:3` | `Trip line` `1622:1438` · `Trip line single stop` `1622:1011` · `Trip line alert` `1622:1036` |
| Line Status (Patterns) | `1161:3` | `1161:4` | — (pattern) |
| All Alerts (Patterns) | `1313:282` | `1313:283` | — (pattern) |
| Union Station (Patterns) | `1344:371` | `1344:372` | — (pattern) |
| Form Layout (Patterns) | `1628:128` | `1628:129` | — (pattern) |
| Text Field | `1170:2` | `1171:5` | `Text field` `1170:201` |
| Combobox | `1619:237` | `1619:347` | `Combobox` `1619:344` · `Combobox option` `1619:258` |
| Checkbox & Radio | `1176:2` | `1178:6` | `Checkbox` `1176:35` · `Radio` `1176:60` |
| Field Group | `1627:379` | `1627:499` | `Field group` `1627:498` (native slot) |
| Line Chip | `1183:52` | `1184:22` | `Line chip` `1183:101` |
| Count Badge | `1208:2` | `1209:2` | `Count badge` `1208:11` |
| Accessibility Status | `1222:2` | `1223:23` | `Accessibility status` `1222:51` |
| Accordion | `1328:2` | `1329:4732` | `Accordion item` `1328:51` |
| Track Section | `1348:4` | `1349:60` | `Track section` `1348:5` (native slot) |
| App Bar | `1407:2` | `1409:42` | `App bar` `1407:68` · `Nav link` `1407:23` · `Tab bar` `1407:69` |
| Message & Loading | `1407:7240` | `1409:7336` | `Message` `1407:7264` · `Loading` `1407:7265` |
| Card | `1335:2` | `1338:12` | `Card` `1335:7` · `Card detail` `1335:3` (single components) |
| Link | `1320:2` | `1320:40` | `Link` `1320:39` |
| Segmented Control | `1228:2` | `1230:4` | `Segment` `1228:19` · `Segmented control` `1228:20` |
| Icons | `1082:5` | `1082:1225` | one set per icon (e.g. `arrow-right` Bold = `1082:158`) |
| DT — Doc template (exploration) | `1093:2` | — | — |
| VD — Visual direction (exploration) | `980:3` | `980:4` | — |
| AC — Alert in context (exploration) | `1130:2` | `1130:3` | — |
| LS — Line page structure (exploration) | `1140:2` | `1140:3` | — |
| LP — Line page (exploration) | `1149:2` | `1149:3` | — |
| AA — All alerts (exploration) | `1201:2` | `1201:3` | — |
| US — Union station (exploration) | `1324:873` | `1324:874` | — |
| NM — Naming (exploration) | `1402:2` | `1402:3` | — |
| RD — Route diagram (exploration) | `1592:2` | `1592:3` | — |
| TP — Trip planner (exploration) | `1614:2` | `1614:3` | — |
| Base (`Component Header` `946:84`) | `450:418` | — | — |
| Foundations: Colour · Typography · Spacing & Radius | `428:20` · `625:808` · `933:37` | | |

**App audit** — `scripts/figma-app-audit.js`, read-only, against the app
file (no setup). Flags `Width` variants other than Phone on phone-width
screens (≤ 430px), local (non-library) instances, and text squashed below
4px. Run it after the app file accepts a library update.

**Doc audit** — `scripts/figma-doc-audit.js`, read-only. Set `PAGE_ID`,
paste into `use_figma`, run per page (pages can run in parallel). It
checks property links, component and slot descriptions (Figma only lets
slots carry a per-property description), Specs/Accessibility token names, tokens used but
undocumented, lists contrast numbers for review, and flags misaligned
stations and clipped focus rings. **Known, accepted findings:** Text
field's Filled and Error variants show fixed sample text ("Union",
"Unoin") instead of the Value property — a TEXT property has one default
for the whole set. Contrast numbers it lists must match a calculation
(they all did on 2026-10-06).

**Building a component — the trap that keeps biting:** `resize()` resets
auto-layout sizing to FIXED. After resizing a component, set the hugging
axis back to `AUTO` (`counterAxisSizingMode` for a horizontal row,
`primaryAxisSizingMode` for a vertical stack) — Text Field and
Accessibility Status both shipped clipped rows until this was fixed.

**Adding a component doc page** (the template in `project-spec.md` §9):
clone the Status Pill documentation frame onto the new page, delete the
cloned component set (cloning duplicates components), move the real set
into a `Variant grid` (labels + `Property summary`), fill the sections
in order (Variants · Anatomy? · Themes & tones? · Examples · Usage ·
Accessibility · Specs ending in a `Code` row), set the header props
(`Title`, `Description`, `Status`, `Code status` "Code" with
`Code done` on), then
re-run the station step last — stations are absolute children whose y
comes from each section title's `absoluteTransform` (see the rollout
notes below). Section heading = a `Heading` auto-layout row: `Number`
(neutral-400, same style) + title text.

---

### 2026-12-21 — Code names and the app file

- **Unchanged parts keep old token names after a publish:** the app file
  accepted the update, but its tab bars and three "In My lines" buttons still
  read `--ttc-`. Fix: import the component by key, then `swapComponent` to it.
  Check its properties and size before and after.
- **`findAllWithCriteria` doesn't look inside instances:** it missed text
  there. Use `findAll` when searching for leftover text.
- **`clone()` drops prototype links** on instances moved into a slot. Note
  the `reactions` first, then put them back with `setReactionsAsync`.
- **Component descriptions read back HTML-encoded** (`&#39;`). Decode one
  level before writing them back.
- **Filters on All alerts:** a Track section with no heading or station, then
  Field group (Row, no hint) and Segmented control, as in the app.

### 2026-12-16 — Field group build

- **Slots merge across variants by name:** `createSlot()` in each variant,
  all named `Options`, gives one slot property after `combineAsVariants`.
- **Accepted doc audit finding:** the Default variants aren't linked to
  *Error message*, and the Error variants aren't linked to *Hint*. An error
  replaces the hint, so each variant holds only one of the two layers.
- **One TEXT default per set:** *Label* reads "My lines" on the Stacked
  variants too. Set it on each instance.

### 2026-12-10 — App file: Plan screens

- Four screens, phone and wide: empty form, suggestions, not step-free,
  step-free. The form's short route line is a local frame (dot and line
  bound to `border/strong`), as it is page styling in code.
- Wide from phone: clone the content frames into a wide shell; form and
  answer are 480 wide plus the gutters, the trip bar fills.
- **Setting `Current` on a Tab bar's Nav link replaces its sublayers**, and
  a loop over `findAll` results fails with "node does not exist". Fix:
  collect ids first, then fetch each with `getNodeByIdAsync`.

### 2026-12-10 — Trip Line build

- The doc frame was cloned from **Route Diagram** (same five sections), then
  its cloned components were removed from the `Variant grid`.
- Rows are Route diagram station and fold instances, each with its own Theme
  mode; they are exposed so a screen can edit names.
- A one-stop ride and an alert pill have no row in Route diagram: two small
  components hold them.

### 2026-12-09 — Combobox build

- **"Cannot set component property references on instance sublayer":**
  `findOne` by name matched the Line badge's own `Label` layer. Fix: keep a
  reference to each layer as you create it.
- **A focus ring was cut** in a new component and its example frame:
  both clip by default. Fix: `clipsContent = false`.
- A TEXT property used by one variant only fails the doc audit, so the
  suggestion count is a plain text layer.
- Sets made with `combineAsVariants` have no outline: add the dashed
  `#9747FF` stroke by hand.

### 2026-12-09 — App file: route diagram on Line 2

- Rows come from the running app, scenario by scenario, not from the
  exploration frame: "Not stopping" is a **Major delays** pill, while the
  station component's default pill is No service. Set the variant first,
  then the text.
- Screens: Line 2 phone (normal, disruption), the Flows clone and wide;
  Elevators section added to both Home disruption screens (cloned from
  Home — step-free first, extra rows removed).

### 2026-12-09 — Route diagram build

- **Variant dots rendered as solid blobs** on the doc page: the cloned
  template resolved Layout = Wide (`track/line` 16, `track/ring` 10)
  against a 16px dot. Fix: set the sets, and any diagram on a wide frame,
  to Layout = Phone explicitly.
- **A bound size grows from the top-left**, so a CENTER constraint loses
  the dot and line on Wide. Fix: hold each in its own auto-layout frame
  (`Dot area`, `Line area`) that stretches with the track and centres it.
  The sets and the doc `Variant grid` stay pinned to Phone; the `stretch`
  and `diagram` components no longer are.
- **A nested pill's label didn't change** with
  `skipInvisibleInstanceChildren` on: `findOne` skips layers inside a
  hidden instance. Set it to `false` first.
- The Status pill has no text property; override its text layer.

### 2026-10-29 — App file: Journey — Daily commuter prototype

- The flow follows the Notion journey *The commuter on the Line 2 page*:
  first visit (tap Line 2) → Home in the Line 2 disruption scenario →
  Line 2 page. Three new phone screens on Screens — Phone: Line 2 —
  normal (in My lines), Home — Line 2 disruption, Line 2 — disruption
  (in My lines). The M1 screen is kept as "Line 2 — disruption (old, M1)".
- **Prototype links only work on one page.** The flow's frames are
  clones in a `Journey — Daily commuter` section on Flows; the Screens
  pages stay the source. Re-clone after changing a screen.
- **A fresh clone's nested instances aren't found in the same call.**
  After cloning a screen whose nested instances have overrides (the Tab
  bar's Nav links, a board row), `findAll` in that call misses them.
  Clone in one `use_figma` call, wire reactions in the next.
- **Theme mode sits on more than the screen.** The Hero, the App bar,
  the Tab bar and an alert's Line badge can carry their own explicit
  mode. On a line screen: Hero and badges on the line's mode, App bar and
  Tab bar on TTC base.
- Wiring: `setReactionsAsync` on the Line chip, the board row and the
  "Line 2 page" Link (Move in, left, 300 ms), the My lines Nav link back
  (Move out, right); `page.flowStartingPoints` names the flow.
- The Line status board has four fixed rows (Lines 1, 2, 4, 5), so the
  Line page's station list (six stations) isn't on these screens.

### 2026-10-28 — App file: Home screens

- Six screens: first visit, normal (Line 2) and step-free first (Lines 1
  and 2), on Screens — Phone and Screens — Wide. Built by cloning a
  screen (App bar, Hero, Footer, Tab bar come along), then setting the
  **screen's** Theme mode to TTC base — the clone keeps the source's
  Line 2 mode and every section under it turns green.
- **Slot content renders clipped after text overrides.** Instances
  appended to a Track section's slot showed one line of each text and
  no pill, though the nodes were right. Fix: set each slot child to
  Fixed, resize by 1px, back to Fill — Figma relays it out.
- **Hidden rows don't come along in a clone.** A Line status board with
  rows hidden had no `Row Line 1` in its clone to show again. Place a
  fresh board instead and hide the rows you don't need.
- Wide from phone: Layout mode Wide, resize 1280, swap the App bar to
  `Width=Wide`, drop the Tab bar, Status summary `Width=Wide`. The Wide
  App bar comes with Alerts current: swap it to `Current=Off`.
- Home's Alerts use **Expression=Default** (the card with the coloured
  edge), as in code; Plain is the Line page's.
- The Checkbox master's label hugs: a long label runs off a phone
  screen. Set on the instance for now (label Fill, height auto).

### 2026-10-27 — Button Tertiary variant

- **Text decoration syncs across the Button set's labels.** Setting
  `textDecoration` (or range decoration) on one variant's Label changed
  all 60 labels in `Button`, though the text style kept `NONE` and a
  scratch text with the same style took the override fine. Cause not
  found. Fix: Tertiary's underline is its own layer — the Label sits in a
  `Label wrap` (vertical auto layout, hug) with an absolute `Underline`
  rectangle (1px, Hover 2px; stretch horizontally) bound to
  `text/primary` (Disabled: `text/disabled`). It follows the label's
  width and leaves the icon un-underlined, like the code.
- **A drop shadow on a frame with no fill renders nothing**, so a
  transparent Tertiary showed no focus ring. The Focus variants fill with
  `surface/default`; the ring then shows.
- Tertiary variants were cloned from Secondary (15), so their property
  links were re-set from the source's children; the doc audit confirmed
  none missing. Danger rows moved down 206px to make room.

### 2026-10-07 — Phone pass: Alert title group, Status summary and Line chip variants

- **Status summary** became a set (`Width = Phone | Wide`) with
  `combineAsVariants` — the 22 existing instances stayed (Wide); the 7
  inside frames whose Layout mode is Phone were switched to Phone by
  walking up to the nearest explicit Layout mode.
- **Line chip** `Size = Compact`: cloned the 8 variants, re-linked Label,
  Badge, Icon and Icon glyph (clones drop links), laid them out as two
  more grid rows with "Compact ·" row labels. 32px via a `spacing/32`
  min height with the content centred — Figma can't do the code's
  border-subtracting `calc()`.
- **A `<fieldset>` won't shrink below its content** (browser default
  `min-width: min-content`) — a swiping chip row inside one made the
  whole page scroll sideways until `min-width: 0`. And a scrolling
  fieldset clips its own `<legend>`: scroll an inner row instead.

### 2026-10-07 — Moving a consumer file to a new library version

- After republishing, the app file showed **no update notice**, and
  removing and re-adding the library didn't move existing instances
  either (likely because a script had already imported the new version
  alongside the old one).
- Fix by script: `swapComponent()` each top-level instance (App bar, Tab
  bar) to the freshly imported variant, after saving the nested Nav links'
  Label / Icon / Current and restoring them.
- **Changing a variant property after a swap can resolve to the old copy
  of the set** — 6 of 24 Nav links went back to the old version. Swap
  those directly to the new variant instead of setting `Current`.
- Check: every Nav link's main component carries the Icon colour mode
  (24/24).

### 2026-10-07 — Library fixes: Icon colour mode, master themes

- **Overrides don't survive a swap; modes do.** Glyph colour is now the
  `icon/colour` variable (all 58 glyphs); a component sets the `Icon
  colour` mode on its variant. Tested: swapping a wide Nav link's icon
  keeps it white.
- Masters checked for explicit modes across all pages; the rule is in the
  spec (§2). Doc pages re-checked: Bold Alerts and the Status summary
  master now show TTC base.

### 2026-10-07 — App file screens from the published library

- **Import, don't copy:** `importComponentSetByKeyAsync` for a set,
  `importComponentByKeyAsync` for a single component (a set's key fails
  with the single-component call). Keys come from the design system file.
- **Library modes:** import any one variable of the collection
  (`teamLibrary.getVariablesInLibraryCollectionAsync` →
  `importVariableByKeyAsync`); its collection then takes
  `setExplicitVariableModeForCollection`.
- **Masters with an explicit Theme mode** (Hero, Status summary) pass it to
  instances — set the screen's theme on each instance (parked: clear it
  on the masters).
- **Fill after the parent has a width:** a Track section appended to a
  screen stays 1152 wide until set to Fill; its slot content lays out at
  that width and gets cropped. Set Fill top-down.
- **Icon colours reset on swap** (Nav link Icon, or a Current switch):
  re-bind the glyph to the library's `theme/on-block` (parked).
- App file pages: Read me · Screens — Phone (375) · Screens — Wide (1280)
  · Flows (journey prototypes, from M2).

### 2026-10-07 — App bar, Message, Loading; the app file

- **Swapping an icon resets its colour override.** After setting a Nav
  link's Icon property, set the glyph's fill again on the instance.
- **The On-colour Button has no Small size** — the app's Demo button
  uses Default rather than adding a size for one use.
- A layout that changes structure between Phone and Wide (tabs at the
  bottom vs links in the bar) can't be a mode: it's a `Width` variant.
- The app file (`2oz9sKbl4Iz2BeTEaTJjM8`, team Playground) can only
  instance components once the library is published — a Figma UI step.

### 2026-10-07 — Mobile-ready (Layout modes)

- **Pin existing frames before binding new mode tokens.** The new
  `Layout` collection defaults to Phone, so every top-level frame on every
  page was set to `Wide` first — otherwise binding the Hero would have
  shrunk every desktop page.
- **Positions can't be bound, padding can.** The Route track and Hero
  stations sit in a `Stop` frame whose top padding is the offset token;
  the track line sits in a `Line` frame that centres it at any width.
- **Text can't bind a min width** (frames can): wrap the title in a
  frame and bind that (`Title` in Accessibility status), or type the
  value and note it (Alert title: 160 = `layout/title-min`).
- **Min size can't be overridden in an instance** — set it on the master.
- **A Fill text in a wrapping row starts at zero width** and stacks one
  letter per line: give it a min width in the master.
- **Headless Chrome won't go below ~500px wide** with `--window-size`;
  phone screenshots need DevTools emulation
  (`Emulation.setDeviceMetricsOverride`).

### 2026-10-06 — Track Section build

- **Instances can't move a child** (`relative-transform` can't be
  overridden): the station's 4px vs 8px offset became a variant —
  `Route track` is now a set, `Align = Body | Heading`.
- **`combineAsVariants` keeps instances and values, but renames
  properties:** `Station#1158:0` became `Station#1346:0`; all 40 instances
  kept their Station on/off. Scripts that look up a key by its full name
  break — match by prefix.
- **Native slots work:** `component.createSlot()`, and the slot can be
  moved into a nested auto-layout frame. Fill it by appending to the
  instance's `SLOT` node.
- **Frames moved into a slot came in with vertical FILL** and collapsed
  (the slot hugs): set `layoutSizingVertical = 'HUG'` after the move.
- Top padding sits on the heading row, not the content column, so hiding
  the heading also drops the padding — the same rule as the code.

### 2026-10-06 — Union Station pattern build

- **Cloned screens keep their explicit Theme modes.** The All Alerts
  Hero and Status summary instances carried TTC base, so they stayed
  black after the screen was set to Line 1. Clear the instances' modes
  (`clearExplicitVariableModeForCollection`) and set the mode once on
  the screen.
- A Status pill's label isn't a property: for "Out of service" / "In
  service", set the variant (No service / Normal) and override the text.

### 2026-10-06 — Card build

- **A different colour on one side needs a child, not a stroke.** Figma
  strokes take one colour per node, so the Card's top edge is an `Edge`
  rectangle (`theme/accent`, height bound to `border-width/4`) inside a
  clipping frame, with the frame's own stroke on the sides and bottom
  only (`strokeTopWeight` 0). In CSS it's simply `border-top`.
- **A label template inside a frame you delete is gone for later
  clones.** Clone it to the page first, remove it at the end.

### 2026-10-05 — Line Chip build

- **`findOne(name)` reaches into instances:** looking up the chip's
  `Label` text found a layer inside the Line badge instance, and setting
  property links on an instance sublayer throws. Use
  `children.find(...)` for the component's own layers.
- In code, `trakki-icon`'s host `display` beats a single-class
  `display: none` — the hidden check showed on unselected chips. Give
  the hiding rule more specificity (or use `visibility`, as Checkbox
  does).

### 2026-10-05 — Text Field build

- **`resize()` after `primaryAxisSizingMode = 'AUTO'` fixes the height
  again** — the variants came out 80px tall and clipped their error
  messages. Set hug *after* resizing (or set `primaryAxisSizingMode`
  back to `AUTO` once the width is set).
- **Audit property links after any variant cloning:** the Large `Button`
  variants (added by cloning, long ago) had no Label link — 15 fixed.
  Quick check: every variant's text node has
  `componentPropertyReferences.characters`.
- **New auto-layout frames clip their content by default** — a focus
  ring (drop shadow outside the field) got cut by the hugging wrapper
  frames and doc sections. Wherever a focused control sits, set
  `clipsContent = false` on its wrappers.
- Focus effects are copied from the Button's Focus variant (two drop
  shadows bound to `focus-ring/width` + `border/focus` and
  `focus-ring/gap` + `surface/default`); the border is 2px
  `theme/focus-accent`.

### 2026-10-05 — Route Track, Status Summary, Plain alerts, Line Status pattern

- **Cloning a variant inside a set drops its component-property links**
  (`componentPropertyReferences` came back `{}`): the Plain alerts
  ignored Title/Body/Meta/Line badge until re-linked. After cloning
  variants, re-link and check every variant.
- **An explicit Theme mode on a nested component wins over its
  parent's** — Route Track carried Line 2 from its master, so it stayed
  green inside every Status Summary theme. Masters of nested building
  blocks should *not* set an explicit mode (clear it with
  `clearExplicitVariableModeForCollection`); only the top-level master
  or the instance sets it.
- Alignment by layout: rows are `paddingLeft/Right = spacing/64`,
  `itemSpacing = gap/2xl`, content FILL + a 48px Route Track (FILL
  height) — the track lands exactly under the Hero's.
- Pattern page = the component template with sections renamed
  (Examples · Anatomy · Usage · Accessibility · Code); Anatomy and Code
  reuse the Specs token table.

### 2026-10-05 — Alert build

- **Adding a Themes & tones section to a cloned doc page:** clone the
  Examples section as the shell, insert it after Variants, clone the
  last Station, then renumber every section's `Number` text — the
  stations step re-pairs stations to sections by order.
- **Grid width budget:** the body is 1152 wide; label column (~151px
  for `Status=Major delays`) + 40 + 2 × variant + 32 + 40 must fit, so
  the variants are 432 wide. Instances are resized freely in examples.
- **Token pull without retyping:** for a one-variable change, the new
  variable was added to `.figma-raw.json` by script and the file was
  checked against Figma with a per-collection checksum computed the
  same way on both sides (it caught a pure ordering difference in
  Primitives, fixed to match Figma).
- Bold variants set the `Theme` mode (Line 2) on the variant component;
  instances in Themes & tones override it per line.

### 2026-10-05 — Line Status Board build

- **A cloned layer loses its property links.** Cloning the open
  variant's `Panel` into the closed variants (hidden, so a Body override
  survives switching Open) dropped the `Body` link — re-link after the
  clone; the doc audit catches it.
- **A TEXT property syncs text styling across every variant it links.**
  The Link set's `Label` property linked Inline (Body/M/Regular) and
  Standalone (Body/M/SemiBold) labels; any later edit to one label
  (style, underline) was copied to all, and linking dropped the
  underline. Fix: no text property — instances edit the label text
  directly. Use a TEXT property only when every variant shares one style.
- **A focus ring (drop shadows) needs a fill and `clipsContent`.** With
  no fill, or with `clipsContent = false`, the frame casts its shadow from
  its children, so the ring hugs the glyphs or vanishes. Give the Focus
  variant its background fill and clip content.
- **`textDecorationThickness` isn't available** through the plugin API —
  a 2px hover underline lives in Specs and code only.
- **A hidden nested instance has no loaded children.** Adding an
  `Icon` (visibility bound to a boolean, default off) to the Line chip
  variants: `findAll` found the glyph only in two variants, so its fill
  stayed `text/primary` and the Step-free icon vanished on black. Fix:
  unbind `visible`, show it, set the fill, hide it, rebind.
- **Instances keep the source's Theme mode.** Hero and Status summary
  instances cloned from a line page came out in Line 1 / Line 2 — set
  `setExplicitVariableModeForCollection(theme, '1004:0')` (TTC base) on
  each, and on nested Route track instances.
- **A TEXT property can't share a name with a variant property** —
  the row's `Detail` text property clashed with the new `Detail = Off |
  On` variant; renamed it `Detail text` before setting both on
  instances.
- **`findOne(n => n.name === 'Track')` finds the header's track first**
  (inside the `Component Header` instance). The page track is a direct
  child of the documentation frame — look it up with
  `doc.children.find(…)`. It has vertical constraint STRETCH, so it
  follows the frame's height without a resize.
- A cloned doc frame keeps the source page's **green "Code" badge
  style** (a `colour/green/200` fill override) even after the label
  changes to "Code — not started" — copy the master badge's fills back
  and turn `Code done` off (and the reverse for a finished page).
- The board's rows are **exposed instances**, and so are the badge and
  pill inside each row, so Line / Status / Name / Detail are all
  editable from the board instance's properties panel.

### 2026-10-05 — Doc template rollout

- Track and stations are **absolute children** of the documentation
  frame (`layoutPositioning = 'ABSOLUTE'`): the track starts at the
  header's bottom (x 56, 16 wide), stations sit at x 40, centred on each
  section title. Their y is computed from
  `absoluteTransform` *after* every layout change — re-run that step
  whenever a section's height changes, or the stations drift.
- Moving the body inset from 60 to 128px made 1220-wide children
  overflow: set them to FILL (texts also `textAutoResize = 'HEIGHT'`);
  `Variant grid` frames (no auto-layout) are narrowed by **tightening
  the column pitch**, keeping the variants' 40px inset inside the set.
  The first attempt shifted the variants left past that inset, and
  because component sets clip their content, the first column of
  Button's Themes & tones grid was cut off.
- **Lookup by name finds the first match**: cloning the Specs table for
  Accessibility gave two `Token table` frames, so a later
  `findOne(name)` added the Code row to the wrong one. Scope lookups to
  the section.
- A cloned table set to `layoutSizingVertical = 'FILL'` inside a hugging
  section collapsed to 1px — set it to HUG.

### 2026-10-05 — Icons import and Button icon slot

- **Plugin scripts have no `fetch`**, so SVGs can't be pulled from a CDN
  inside `use_figma`. `npm run icons:build` writes
  `icons/.figma-icons.json` (path data per icon and weight); the import
  script embeds those paths and calls `figma.createNodeFromSvg()` with a
  24×24 / `viewBox 0 0 256 256` wrapper, then
  `createComponentFromNode`. Each glyph is one `VECTOR` named `Glyph`,
  constraints SCALE, fill bound to `text/primary`.
- **Check imported paths visually** — the first import had one
  hand-copy typo (an arc flag in `tram` Bold); it was invisible at 24px
  but was rebuilt from the exact path anyway.
- **`swapComponent()` to a component on another page can leave empty
  instances** (0 children) even after `page.loadAsync()`. Recreating the
  instance with `createInstance()` (and re-linking
  `componentPropertyReferences`) worked. Button icons: `visible` → the
  `Icon` boolean, `mainComponent` → the `Icon glyph` instance swap; the
  glyph's fill copies the label's bound fill so it follows every
  variant's colour (including Disabled).
- A fresh `Component Header` instance shows the code badge in its
  default dark style; the other pages override it to the green "done"
  style — copy the `Figma` badge's fills onto it and turn `Code done` on
  (the Phosphor check, Bold, 16px).

### 2026-10-05 — Status Pill build

- **A TEXT component property has one default for the whole set.**
  Linking every variant's label to a `Label` property made all five show
  the last value set. Each status needs its own default label, so the
  property was removed; labels are plain text, overridden per instance.
- Marker shapes are native nodes: ellipse (●), `createPolygon()` with
  `pointCount` 3 (▲) and 4 (◆), rectangle (■), and an ellipse with a 2px
  inside stroke (○), each sized by `status-pill/marker-size`.
- `resize()` on an auto-layout frame fixes **both** axes — the board
  preview collapsed to 10px until `primaryAxisSizingMode` was set back
  to `AUTO`.

### 2026-10-05 — Line Badge build

- **A failed `use_figma` script rolls back completely** — a script that
  threw halfway (cloning the Hero doc page, then failing on the spec
  table) left nothing behind, so it was safe to fix and rerun as a
  whole.
- Route badges hug their text: `primaryAxisSizingMode = 'AUTO'` must be
  set **after** `resize()` (which resets it to FIXED), and `minWidth`
  can be bound to a variable (`badge/size/*`) so short numbers stay
  square.
- The line badge's `Ring` is an absolute ellipse (stroke
  `theme/on-block`, 2px inside, constraints STRETCH) whose `visible` is
  linked to a BOOLEAN component property.
- The doc page was cloned from the Hero documentation frame; cloning a
  frame that contains a main component duplicates the component, so the
  copy was removed before moving the real sets in.

### 2026-10-05 — Pages shrank after the header swap

- The Typography and Spacing & Radius page frames were auto-layout with
  **hug** width; their width had come from the old 1340px `Header`.
  `Component Header` instances are set to **fill**, so once they replaced
  the old header nothing held the width and both pages collapsed to
  948px — the 64px type specimen wrapped onto two lines.
- Fixed by giving those page frames a **fixed 1340px** width (the
  documentation template width). Rule: a page frame that contains
  fill-width children needs a fixed width.

### 2026-10-05 — Stale instance rendering after scripted changes

- After a script moved many `Line Block` instances (new parents, FILL /
  HUG sizing, explicit modes), some instances *looked* wrongly spaced in
  the editor while their measured values (padding, gaps, sizes) were
  identical to the others. Expanding those instances' layers in the
  sidebar made Figma redraw them correctly.
- So when something looks off after a big scripted change but the
  numbers match: force a redraw first (expand the layers, or reload the
  file) before treating it as a real bug.

### 2026-10-04 — Theme-bound components

- Components bound to `Theme` tokens show whatever mode their container
  sets; the component masters set an explicit mode (Line 1) so they
  don't render in TTC base by default. Instances set their own mode with
  `setExplicitVariableModeForCollection`.
- The stale-fill gotcha (below) hit again when the On colour set kept
  `action/disabled` from its source variant — fixed the same way.

### 2026-10-04 — Stale fill after rebinding to the same variable

- Re-binding a fill to the **same** variable it already used, via
  `setBoundVariableForPaint({ type: 'SOLID', color: {r:0,g:0,b:0} }, …)`,
  can leave the placeholder black showing — the binding is unchanged so
  Figma doesn't re-resolve. Rebinding to a *different* variable works.
- Fix: use the variable's resolved colour (follow aliases) as the
  paint's base colour before binding. A sweep over the E matrix fixed 9
  such fills.

### 2026-10-04 — Visual direction explorations

- Explorations override instances instead of editing components, so
  the real Button is untouched (Version C's 48px buttons are overrides).
- **Gotcha:** binding `fontSize`/`lineHeight` on a text node that has a
  text style applied silently does nothing — the style wins and the
  value stays. Clear the style first (`await
  text.setTextStyleIdAsync('')`), then bind.
- **Gotcha:** an instance's height included its 1px inside stroke
  (`strokesIncludedInLayout`), making the outlined Secondary 2px taller
  than Primary at the same padding. Set it to `false` to match.
  **Fixed at the source the same day:** all 45 Button variants now have
  `strokesIncludedInLayout = false`, so every outlined Secondary is the
  same height as Primary/Danger (40 / 28 / 56) everywhere it's used.

### 2026-10-04 — Variable renames and code syntax

- `variable.name = '…'` renames in place and keeps the ID, so every
  binding survives. Ran a read-only dry run first (all 164 new names
  and CSS names, checked for collisions) before applying.
- `variable.setVariableCodeSyntax('WEB', 'var(--trakki-…)')` — the value is
  the full `var(...)` expression, not just the custom-property name.
- Doc pages contain variable names as plain text; those don't follow a
  rename. Updated them with a regex over text nodes on the affected
  pages (load each node's fonts via `getRangeAllFontNames` first).

### 2026-10-04 — Focus ring as drop-shadow spread

- Two `DROP_SHADOW` effects (offset 0, radius 0): `border/focus` with
  spread bound to `Focus-Ring/Width` (4), and `surface/default` with
  spread bound to `Focus-Ring/Gap` (2). Bind with
  `figma.variables.setBoundVariableForEffect(effect, 'color' | 'spread',
  variable)` — it returns a new effect object.
- **Gotcha:** drop-shadow *spread* only renders on a frame/component
  with `clipsContent = true`. With clipping off the effects exist (and
  stay bound) but nothing shows. All Button variants now clip.

### 2026-10-04 — `Component Header` component (Base page)

- Made from the Button page's header with `createComponentFromNode`,
  then the Button page's header was swapped for an instance.
- Properties: `Eyebrow`, `Title`, `Description` (TEXT), and for each
  badge a TEXT label plus a BOOLEAN show/hide — `Status`, `Figma
  status`, `Code status`.
- **Track gotcha:** with stations positioned absolutely and constraint
  `vertical: SCALE`, they squash into ovals whenever the header's
  height changes (e.g. a one-line description). Fixed by making the
  `Route track` frame a vertical auto-layout with `SPACE_BETWEEN`
  (fixed 48×48 stations) and the red bar an absolute child with
  `vertical: STRETCH` — stations stay round and evenly spaced at any
  height.
- Track colour isn't a property yet: change it by swapping the bound
  `Colour/*` variable on the `Track` and `Station` layers.

### 2026-10-04 — Vertical route track in the component header

- The track is a child frame of the header (auto-layout) with
  `layoutPositioning = 'ABSOLUTE'`, 48px wide at `x = 40`, so it ignores
  the auto-layout flow.
- Inside it: a 16px red bar (`vertical: STRETCH`) and three 48px
  station ellipses (white fill, red ring). Header `paddingLeft` raised
  to 128 to clear the track.

### 2026-10-04 — Button component set

- Variants were built as 30 `COMPONENT`s then `figma.combineAsVariants`;
  they stack at (0,0), so each is positioned manually on a 150×72 grid
  and the set resized to fit.
- The `Label` text property: `set.addComponentProperty('Label', 'TEXT',
  'Button')` returns a key like `Label#936:0`; link each variant's text
  with `text.componentPropertyReferences = { characters: key }`, and set
  it on instances with `instance.setProperties({ [key]: '…' })`.
- Focus state = an `OUTSIDE` stroke coloured `border/focus` with
  `strokeWeight` bound to `Focus-Ring/Width`. Figma strokes can't be
  offset from the edge, so there's no gap between button and ring.
- The component set sits inside the documentation frame's `Variant
  grid` (a plain frame, not auto-layout) so the row/column property
  labels can be positioned around it.

### 2026-10-04 — Spacing & Radius tokens and specimen page

- `createVariableAlias(primitive)` as the value makes a `Sizing` token
  an alias; the specimen reads the alias target back via
  `Object.values(v.valuesByMode)[0].id` to print `Gap/M → Spacing/16`.
- Corner radius binds per corner: `topLeftRadius`, `topRightRadius`,
  `bottomLeftRadius`, `bottomRightRadius` — there's no single
  `cornerRadius` binding. Padding likewise binds per side.
- A rectangle's `width` can be bound to a `GAP`-scoped spacing variable
  through the API even though the scope hides it from the width picker
  in the UI — used for the spacing-scale bars.
- Two `Radius/*` groups exist in different collections (`Primitives`:
  numeric; `Sizing`: families). Look variables up by name *and*
  collection, or the wrong one is returned.

### 2026-10-04 — Text styles, cover, and page dividers

- **Text styles accept variable bindings for `fontFamily`, `fontSize`,
  `lineHeight` and `fontWeight`** via `style.setBoundVariable(field,
  variable)` — all four verified on every style. (Some Plugin API
  guidance claims size/weight/line height aren't bindable; that's wrong
  for text styles in this file.) Binding `fontWeight` to a FLOAT
  variable works with Radio Canada because it's a variable font.
- Applying a style to existing text: `await
  text.setTextStyleIdAsync(styleId)`, after loading the style's fonts.
  Fills aren't part of a text style, so the semantic colour bindings on
  each text node survive.
- The cover's "Design System" title uses `Heading/XXL` with a local
  size override (128/136) — a deliberate one-off for the cover, so it
  isn't bound to a size variable.
- `figma.setFileThumbnailNodeAsync` isn't supported through the MCP
  `use_figma` tool. To use the cover as the file thumbnail, set it by
  hand: right-click the `Cover` frame → *Set as thumbnail*.
- Divider pages (`::Foundations::` etc.) are ordinary empty pages;
  ordering is done with `figma.root.insertChild(index, page)`.

### 2026-08-30 — Extending `Base Swatch Row` for `neutral-50` / `75`

Context: [decision log, 2026-08-30 — Added `neutral-50` and `neutral-75`
primitives](decision-log.md).

- The `Base Swatch Row` master component (on the `Base` page) was
  extended to 11 swatch slots (`100`-`900`, then `50`, `75` appended at
  the end), default `visible: true` on the two new slots — matching the
  same default-visible, hide-per-row-that-doesn't-need-them convention
  a sibling project uses for its own equivalent component, chosen so
  only the 6 rows that *don't* need the extra steps carry an override,
  rather than the reverse.
- **Root-caused a real Plugin-API gotcha in the process:** inserting a
  newly-cloned child at a non-terminal index (`insertChild(0, clone)`,
  putting the new slots *before* the existing 9) silently failed to
  propagate to any instance of the component — not the already-placed
  rows, and not even a brand-new instance created fresh afterward.
  *Appending* new children instead (`appendChild`, adding them *after*
  the existing 9) propagated correctly and immediately, to both
  existing and new instances, confirmed by cross-checking against a
  sibling project's own equivalent component (which extends its swatch
  row the same append-only way and propagates correctly). The two
  broken front-inserted slots were removed and re-added via append.
- **Consequence:** the master's own child order is now `100`...`900`,
  `50`, `75` — not light-to-dark. This doesn't matter for the 6
  brand-hue rows (their extra 2 slots stay hidden via a per-instance
  override), but it does for Neutral, which needs `50`/`75` to read
  *first*, left of `100`. Reordering an instance's children risks the
  same propagation failure as the original front-insert, so the Neutral
  row was detached from the component and its 11 swatches rebuilt
  directly in the correct visual order — the one row that no longer
  syncs with the master, which is an acceptable, deliberate tradeoff
  since it's already the one row that diverges from the shared 9-step
  shape.
- The row's own container auto-grows to fit its content (it's an
  auto-layout frame), but its ancestors (`Colour Swatches`,
  `677:520`'s canvas frame) were fixed-width and needed manually
  widening (1414px → 1624px) to avoid clipping the now-wider row.
- The Neutral row's actual Figma label is `Tracks Grey` (see §3) —
  preserved through the rebuild.
- **Right-aligned the swatch group so every row's right edge lines up**,
  regardless of how many swatches it shows. The master's row container
  changed from hug-width/left-aligned to a fixed width (1504, matching
  the widest row's real content need) with `SPACE_BETWEEN` alignment —
  the row label stays pinned left, the swatch group hugs its own
  visible content but gets pushed flush against the row's right edge.
  This propagated correctly to the 6 brand-hue instances (a simple
  property change on an existing node, unlike the child-insertion
  gotcha above) and now matches the Neutral row's right edge exactly
  (1484 within each row's local coordinates). Matches the same
  fixed-width-plus-space-between pattern a sibling project's equivalent
  component uses.
