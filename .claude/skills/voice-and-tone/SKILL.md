---
name: voice-and-tone
description: Use when writing or editing any words in this project — rider-facing copy (alerts, status, errors, empty states, labels, buttons, examples in Figma and Storybook) and project docs (decision log, spec, README, build notes, CLAUDE.md, Notion, commit messages). Defines the voice, tone by situation, the transit word list, rider-copy rules and document formats.
---

# Voice and tone

The voice stays the same everywhere; the tone changes with the reader's
situation. A rider whose train is stuck needs a different tone from one
browsing a calm Sunday — same voice, though.

This is a design system foundation, like colour and type. Borrowed from:
Mailchimp (voice vs tone, tone by the reader's emotional state), GOV.UK
(plain English for public services), ASD-STE100 Simplified Technical
English (precision for instructions and rider copy), Strunk's *Elements
of Style* (concision).

## The voice: four traits

Each trait has habits you can check in the text.

| Trait | Not | Habits |
|---|---|---|
| **Clear** | clever | Everyday words. No idioms, puns or wordplay in service information. Jargon explained the first time, or cut. |
| **Direct** | blunt | The point first: status before cause, decision before reasoning. Active voice, present tense. |
| **Calm** | cheerful | No exclamation marks in service information. No blame, no drama ("chaos", "nightmare"). No apology without an action. |
| **Local** | folksy | Real Toronto names, spelled exactly. Warmth only when things are fine — a small human touch, never a joke during a disruption. |

## Tone by rider situation

| Situation | The rider feels | Tone | Example |
|---|---|---|---|
| All good | Relaxed | Warm, brief | "Normal service · All 31 stations" |
| Planned closure | Planning ahead | Helpful, specific | "Sat–Sun: no trains Broadview to Warden. Shuttle buses run every 5 minutes." |
| Delays | Impatient | Calm, factual | "Signal problem at Kipling. Allow an extra 10 minutes." |
| No service / major delays | Stressed, stuck | Calm, action first | "No trains on Line 4. Shuttle buses run between Sheppard-Yonge and Don Mills." |
| Their mistake | Slightly annoyed | Helpful, no blame | "No station called 'Unoin'. Check the spelling." |
| Our failure | Frustrated | Honest, with a next step | "We can't load live times right now. Try again in a minute." |
| Nothing to show | Unsure | Reassuring | "No alerts on your lines." |
| Done | Satisfied | Short | "Saved. You'll see Line 2 first." |

## Rider copy rules

From ASD-STE100, adapted. Apply to everything a rider reads.

1. **One term, one meaning.** Use the word list. A status name means the
   same thing on every screen.
2. **Order: what → where → what to do → when.** "Signal problem at
   Kipling · Allow an extra 10 minutes · until 9 am". Cause only if it
   helps the rider decide.
3. **20 words or fewer per sentence.** One instruction per sentence.
4. **Instructions start with a verb:** "Use Victoria Park instead."
   Buttons too: "Plan trip", "Plan another way".
5. **Sentence case** for headings, labels and buttons. Never ALL CAPS.
6. **No filler:** "please note", "simply", "just", "unfortunately",
   "we apologize for any inconvenience".
7. **Times and numbers:** digits always. "7:42 am", "3 pm" (no ":00"),
   "until 9 am", "Sat–Sun", "Sat 6 am – Sun close". "10 minutes" in
   sentences, "10 min" in pills and badges.
8. **Inclusive:** "step-free", "people using wheelchairs", "elevator out
   of service" — describe the access, not the person.

## Word list

| Use | Not | Note |
|---|---|---|
| Line 2 Bloor-Danforth, then Line 2 | the green line, BD | Colour is wayfinding, not a name |
| station | stop | Subway and LRT only: "Union station", "Kipling station" |
| stop | station | Buses and streetcars only: "the stop at King and Bathurst" |
| bus platform at Kipling station | Kipling bus station | Where both meet: the stop is *in* a station |
| Route 504 King | the 504 car | Routes have numbers and names |
| Normal service · Delays · Major delays · No service · Planned closure | Good service, OK, disruption, suspended | The five statuses — fixed names |
| shuttle buses | replacement buses, bustitution | |
| transfer ("Transfer at Spadina", "1 transfer") | change, connection, interchange | Moving between lines on one trip |
| stops (a count: "5 stops") | stations | How far a ride goes; the places are still stations |
| riders | customers, passengers, users | In rider copy and docs alike |
| King Street · King and Bathurst | King St. W., King/Bathurst | Full street names in sentences; "X and Y" for an intersection |
| step-free | accessible (meaning no stairs) | Accessible means more than stairs |
| elevator · escalator | lift | Canadian usage |
| Updated 7:48 am | Last updated at 07:48 | |
| Kipling → Jane | Kipling-Jane | The arrow marks an affected stretch; in a sentence, "between Kipling and Jane" |
| until 9 am | till, 'til, through 9 | |

## Documentation voice

Same four traits. The tone changes by document:

| Document | Tone | Habits |
|---|---|---|
| README | Friendly, first person ("I") | Honest about status, no hype; what and why before how |
| Decision log | Neutral, past tense | Use the template below; never rewrite an entry — supersede it |
| project-spec.md | Neutral, present tense | Current state only; history goes in the decision log |
| figma-build-notes.md | Terse, practical | Problem → cause → fix |
| How-to guides | Second person ("you") | Numbered steps, one action per step |
| Figma doc pages, Storybook | Short and practical | "Use it when…", "Don't…"; examples in the rider voice |
| CLAUDE.md | Imperative, terse | Pointers and rules, no prose |
| Commit messages | Imperative subject | Subject ≤ 72 characters; the body says why |
| Notion | Notes | Same voice; rough is fine |

**Figma doc pages, part by part** (first pass, 2026-10-06 — the owner
will review descriptions, Specs and Accessibility section by section):

| Part | Rule | Example |
|---|---|---|
| Header description | One or two sentences: what it is, then its one notable trait | "Pick or filter lines. A row of chips becomes a strip of line colours." |
| Section intro | One sentence: what this section shows | "Real compositions, ready to copy: filtering All alerts by line." |
| Property summary | `Properties — Name: values · …` then `Code: <selector inputs>` | "Properties — Selected: Off \| On · Label: text. Code: `<trakki-line-chip line>`" |
| Usage cards | Do, Do, Don't — each starts with a verb, one idea | "Don't use chips for actions — use a Button." |
| Accessibility rows | Check → how it's met, in words; numbers calculated, never typed | "Contrast → Selected text 4.7–12:1 on the line colours (AA)" |
| Specs rows | Part → tokens joined by " · ", values in brackets, ending with a Code row | "Pill → radius/pill · inset/s · gap/s · 40px tall" |
| Example content | The rider voice: real stations, the five status names, our time formats | "Signal problem at Kipling · Posted 7:42 am" |

**Decision log entry template:**

```markdown
### YYYY-MM-DD — Short title: the decision in a few words

**Decided:** what, in one or two sentences, with the names people will search for.

- Details, one idea per bullet.

**Why:** the reasoning — what it solves, what was compared.

**Explored and rejected:** (optional) the other options, one line each.

**Supersedes:** (optional) the entry it replaces.
```

**Mechanics:** Canadian spelling in prose ("colour", "organised"), US
spelling in code and CSS (`color`). En dash for ranges (Sat–Sun, 4.7–12:1).
Contrast as "4.7:1". Token names in backticks. No emoji in docs.

## Before and after

| Before | After |
|---|---|
| "Due to a signal problem, service may be disrupted. We apologize for the inconvenience." | "Signal problem at Kipling. Allow an extra 10 minutes." |
| "No results found." | "No alerts on your lines." |
| "Invalid input." | "No station called 'Unoin'. Check the spelling." |
| "It was decided that the border colour would be updated in order to improve the visibility." | "**Decided:** unselected edges use `border/default`. **Why:** the selected state stands out." |

## Check before you ship words

1. Is the point first?
2. Is every term from the word list?
3. Rider copy: 20 words or fewer per sentence, one instruction each?
4. No exclamation marks, blame or filler?
5. Canadian spelling in prose, US in code?
6. Read it as a rider on a crowded platform. Is it still clear?
