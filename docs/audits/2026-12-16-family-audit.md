# Family audit

Run on 2026-12-16. This is a dated snapshot: it isn't updated as components
change. For what's connected to what now, see [system-map.md](../system-map.md).

## Result

**One component to add: Field group.** The second slot stays unused, and the
v1 component list is closed.

**Test** (spec §1): add a component only if a realistic rider task can't be
built well with what exists.

**Evidence:** the five journeys in the Notion *Journeys* database, the app's
screen templates, and the *Ideas* database.

| Verdict | Means |
|---|---|
| Fine | The task can be built well today |
| Add | It can't; a new component |
| Ideas | Nice to have, or a change to an existing component; parked |

## Forms and choosing

Text field, Checkbox, Radio, Combobox, Line chip, Segmented control.

| Rider task | What we use | Gap | Verdict |
|---|---|---|---|
| Pick From and To | Combobox, Checkbox, Button | Field order, widths and button row have no written rule | Fine; the Form layout pattern covers it |
| Pick or filter my lines | Line chip | The app builds the group and its legend by hand, on Home and All alerts | **Add: Field group** |
| Pick a demo moment | Radio | Same hand-built group | Covered by Field group |
| Switch the grouping | Segmented control | None | Fine |

## Status and feedback

Status pill, Alert, Message, Loading, Status summary, Accessibility status,
Line status board.

| Rider task | What we use | Gap | Verdict |
|---|---|---|---|
| Is my line OK? | Status summary, Line status board, Status pill | None | Fine |
| What happened, and until when? | Alert | None | Fine |
| What can I do instead? | Alert body text, Accessibility status | Alert has no place for a button or link | Ideas (*Alert action*) |
| Is the station step-free? | Status summary, Accessibility status | None | Fine |
| All clear, closed, failed, loading | Message, Track section, Loading | All alerts and Home say "all clear" in different ways | Fine; a usage rule, not a component |

## Lines and routes

Line badge, Route track, Track section, Route diagram, Trip line, Count badge.

| Rider task | What we use | Gap | Verdict |
|---|---|---|---|
| Which stations are affected? | Route diagram | None | Fine |
| Read my trip | Trip line | Known edge cases: several broken elevators, trains not stopping | Ideas |
| Use a station on two lines | Line badge, Line status row | The Hero eyebrow takes one line | Ideas (component option) |
| How many alerts? | Count badge | None | Fine |
| When is the next one? | None | No next-arrivals component | Ideas; no v1 journey asks for it |

## Actions and navigation

Button, Link, App bar.

| Rider task | What we use | Gap | Verdict |
|---|---|---|---|
| Move between the four areas | App bar | None | Fine |
| Act, or go to more detail | Button, Link | None | Fine |

## Content and layout

Hero, Card, Accordion. Icon is a foundation.

| Rider task | What we use | Gap | Verdict |
|---|---|---|---|
| Pick an entrance | Card | None | Fine |
| Hours and facilities when needed | Accordion | None | Fine |
| See the trip answer first, then change it | Button, Trip line | The app builds the trip bar and answer block by hand | Ideas; one screen uses them |

## Weakest call

**Alert action.** Two journeys ask for an action beside the alert, and Alert
can't hold one. It stays in *Ideas* because the journeys also accept shuttle
details, which the alert text can carry, and because it's an option on Alert,
not a new component.

## Not checked

Whether each component has all four parts. That's a separate step. Seen in
passing: Loading has no tests or stories.
