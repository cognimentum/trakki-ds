# Route diagram (M3): design

Look: RD-2 and RD-4 on the Figma page `RD — Route diagram`. Neutral tint.

## What it is

A whole line on a phone: stations on the track, quiet stretches folded, an
affected stretch grouped as one block. It replaces the station list (a Line
status board) at the bottom of the Line page.

## What stays visible

A station gets its own row when any of these is true:

- It is an end of the line.
- It has a transfer.
- It is an end of an affected stretch.
- It has its own alert (for example, "Not stopping").
- An alert names it as the station to use instead.
- It has an elevator out of service **and** the rider needs step-free routes.

Everything else folds. A single station never folds.

A folded row says how many stations it holds, how many have no elevator,
and how many have an elevator out of service. The elevator counts show only
when they are more than zero.

## Component

`<ttc-route-diagram line stations stretches stepFree>`

| Input | Holds |
|---|---|
| `line` | Line number, which sets the theme |
| `stations` | In line order: id, name, transfers, has an elevator, elevator out, status and label, note, link |
| `stretches` | From and to (station ids), status, label |
| `stepFree` | The rider needs step-free routes |

The component decides what folds. The app only passes facts.

If two stretches overlap, they share one block and both messages head it.

- `from` and `to` given backwards: the component uses line order.
- A station id that isn't on the line: no block for that stretch, and a
  warning for developers. The alert higher on the page still shows.

## Accessibility

- The stations are an ordered list. The track is hidden from screen readers.
- A folded row is a button with `aria-expanded`. It opens and closes.
- A transfer reads "Transfer to Line 1".
- An elevator icon reads "Step-free". No elevator is written out: "No elevator".
- An affected block has a heading that names the stretch and the status.
- Color is never the only signal: every state has words.
- Works at 320px with no sideways scroll.

## App and data

A new pure function, `toRouteDiagram()`, turns the line, its current alerts
and the elevator records into the component's inputs. It also feeds the
Line page's status summary.

### Model changes

| Today | Becomes |
|---|---|
| `Line.stops: string[]` | `Line.stations: LineStation[]` |
| `Alert.stations?: string[]` (two names can mean a stretch) | `stretch?: { from, to }` for a section, `stations?` for single stations |
| nothing | `Alert.useInstead?: string[]` |

`LineStation` is `id`, `name`, `transfers` and `hasElevator`. Alerts and
elevator records match stations by `id`, never by name. An elevator record
that names a line counts only on that line.

### Demo data

- Every station on Lines 1, 2, 4 and 5 (38, 31, 5 and 25 entries), as objects.
- The Line 2 and St Clair alerts move to the new fields.
- One Line 2 elevator outage, so the step-free setting has something to show.
- Which stations have elevators is **demo data**, and the page says so. Live
  data replaces it at M6.

### Behaviour

- Elevator outages come from the elevator records. Escalators and planned
  work don't count.
- `stepFree` comes from the saved "I need step-free routes" setting.
- Planned closures stay under "Coming up", not in the diagram.
- If live status fails to load, the diagram still shows the stations.

## Not in this version

- Direction (eastbound or westbound).
- Bus and streetcar stops.
- Line 6.
- A wide-screen layout of its own: it is the phone column, centred.

## Done when

- Unit tests cover the fold rules (`stepFree` on and off, backwards and
  unknown stretch ids) and `toRouteDiagram()`.
- Storybook shows: normal service, a disrupted line, step-free on, all open.
- The Figma component set and doc page pass the doc audit.
- The Line page uses it, checked at 320, 375 and 1280.
- The library is published, the app file updated and its audit run.
