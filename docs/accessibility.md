# Accessibility contract

What Trakki promises about accessibility, and how each promise is checked.
Agreed 2026-12-16.

## The claim

> Trakki components are built and tested to meet **WCAG 2.2 level AA**.
> This covers the WCAG 2.0 level AA web requirement of Ontario's
> **AODA** (Accessibility for Ontarians with Disabilities Act).

This is the target for v1. It holds for a component once its checks below
pass.

- **AODA:** section 14 of O. Reg. 191/11 asks public sector and large
  organisations for WCAG 2.0 AA, except 1.2.4 (live captions) and 1.2.5
  (audio description). Trakki is a personal project, so AODA doesn't bind
  it. Trakki adopts that bar because a Toronto transit service would have
  to meet it.
- **Not a conformance statement.** WCAG conformance applies to whole pages.
  A page built from these components can still fail.
- WCAG 2.2 drops 2.0's criterion 4.1.1 (Parsing), which W3C now treats as
  met for HTML.

## Who handles what

| The system handles | The page author handles |
|---|---|
| Colour contrast of its token pairs | Contrast of anything they add |
| Colour is never the only signal | Clear, accurate content |
| Keyboard operation and visible focus | Focus order across the page, and focus not hidden by fixed bars |
| Names, roles and states | Labels and text passed into components |
| Target size and reflow at 320px | Heading order, page titles and landmarks |
| Reduced motion | When to show and announce changes |

## Proof, per component

| Check | How | Status on 2026-12-16 |
|---|---|---|
| Automated | axe, and a violation fails the build | Since 2026-12-31: `npm run a11y:test` checks every story, and runs in the deploy workflow. 97 of 97 pass |
| Keyboard, zoom and 320px | Short checklist | No checklist yet |
| Screen reader | VoiceOver on a phone, with the result and date | No results recorded here yet |

Automated checks find only some problems, so all three are needed.

## Known limits

- Tested with one screen reader (VoiceOver), not NVDA, JAWS or TalkBack.
- The automated check runs in the TTC base theme at one screen size, so the
  line themes and phone width aren't covered by it.
- Dark mode has no colour values yet, so the claim covers Light mode.
- Some decorative graphics are under 3:1. Nothing depends on seeing them;
  the list is in [`project-spec.md`](project-spec.md) §1.
