# Trip planner (M4): design

Look: TP-3, TP-4 and TP-5 on the Figma page `TP — Trip planner`. Journey:
*Plan a step-free trip* (Notion, Riders, Journeys & Stories).

## What it is

The `/plan` screen. A rider picks two subway stations and learns first
whether the trip is step-free today, then how to make it.

Not in M4: place search, travel minutes, several routes, saved trips,
choosing a departure time.

## Flow

1. **Empty form** (TP-4): From, To, "I need a step-free route", **Plan trip**.
   A short route line joins From and To. The checkbox starts on when the
   saved step-free preference is on. Unchecking it applies to this trip only;
   the saved preference stays.
2. **Station suggestions** (TP-5): each one shows its line and elevator
   state. The number of suggestions is announced.
3. **Result** (TP-3): the form folds into one row with a **Change** link,
   then the answer, then the trip line.

## The answer

| Situation | Top of screen | Button |
|---|---|---|
| Step-free on, all working | "Step-free all the way" | none |
| No step-free at the start | "Not step-free today" and the reason | Start at Ossington |
| No step-free at a transfer | the same | Transfer at Spadina |
| No step-free at the end | the same | Get off at St Andrew |
| No way around | the same | none |
| Step-free off | "11 stops · 1 transfer" | none |

The reason is one sentence: "The elevator at Dufferin is out until 6 pm."
or "Christie has no elevator."

After the button, the trip redraws with "Changed from Dufferin" and an
**Undo** button. With step-free off, a broken elevator still shows on its
station.

## The way around

- **Start:** the nearest station on the same line with a working elevator,
  in the direction of the trip.
- **End:** the nearest one on the same line, back toward the start.
- **Transfer:** another transfer station that connects the same two lines.

The app can't say how to reach another station: it covers the subway only.

## The trip line

Start, transfers and end have their own rows, as does any station with a
problem. The stations between fold into "5 stops · Line 2 toward Kennedy".
Each part is in its line's colour. Alerts on the way show on the trip line,
with the status pills the route diagram uses.

## Form errors

- "Pick two different stations."
- "No station called 'Unoin'. Check the spelling."

Loading and connection errors use Loading and Message, as on other screens.

## What to build

| Piece | Where | Note |
|---|---|---|
| Combobox | `ttc-ds` | Needs the headless-library decision first |
| Trip line | `ttc-ds` | Based on the route diagram's station and fold rows |
| Route finder | `transit-app` | Fewest transfers, then fewest stops. On a tie, St George before Spadina |
| Form | `transit-app` | A composition: no new component |

Tests: the route finder and each way-around rule against the fixtures;
Combobox by keyboard and by touch; the trip line with and without a problem.

## Later

Edge cases left out of this demo, kept in the Notion *Ideas* database:

- A start or end that trains aren't stopping at (Main Street in the Line 2
  disruption scenario).
- Several broken elevators on one trip.
