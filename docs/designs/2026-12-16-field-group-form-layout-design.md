# Field group and Form layout: design

Agreed on 2026-12-16. Step 5 of v1. The need comes from the
[family audit](../audits/2026-12-16-family-audit.md): the app builds a group with a title by
hand on My lines, All alerts and the Demo panel.

## Brief

| Line | |
|---|---|
| Change | Add the Field group component and the Form layout pattern |
| Why | A rider picks several lines, or one demo moment, and the system has no group for it |
| Fixed | Checkbox, Radio, Line chip and Text field don't change; rider copy stays, except where noted below; no new token unless the build needs one |
| Driver | Accessibility first (a named group with one hint or error); mobile-first (the row is designed at phone width) |
| Touches | Code, Figma library, app, docs |
| Shared | Uses Icon and `feedback/error`; the app's All alerts and My lines screens use the new component |

## Field group

A title, an optional hint or error, and the options the author puts inside.

```html
<ttc-field-group label="My lines" hint="Choose one or more." layout="row">
  <ttc-line-chip line="1"><input type="checkbox" ttcLineChip /> Yonge-University</ttc-line-chip>
</ttc-field-group>
```

| Input | Values | Notes |
|---|---|---|
| `label` | text, required | The visible title, styled as Text field's label |
| `hint` | text | Help under the title |
| `error` | text | Replaces the hint |
| `layout` | `stacked` (default), `row` | How the options are arranged |

**Layouts**

- **Stacked:** one option per line. For checkboxes and radios.
- **Row:** for chips. On a phone, one line that scrolls sideways to the
  screen edge, fading at the end. From 768px, it wraps. This is what
  `page.scss` in the app does today.

**Hint and error** sit under the title, above the options, so riders read
them before choosing. This differs from Text field, which shows them below
its input. The error has Text field's icon, colour and type. The group gets
no red box or edge.

**Accessibility**

- A native `fieldset` with a `legend`.
- The hint or error is tied to the fieldset with `aria-describedby`.
- The options keep their own native inputs, keys and focus rings.
- Check with VoiceOver on a phone that the hint and error are read. If they
  aren't, move the message text inside the `legend`.
- In the row, a focused chip scrolls fully into view and its ring isn't
  clipped.

**Figma:** one set, **Layout** (Stacked, Row) × **State** (Default, Error),
with a Label property, a hint switch and text, and a slot for the options.
It gets a doc page.

**Playful detail:** none of its own. The chips and radios inside carry it.

**Not included:** a horizontal radio layout, a disabled group, a hidden
title.

## Form layout

A pattern: written rules and two examples. No component.

| Rule | Choice |
|---|---|
| Order | Heading, then fields in the rider's order, then options that change the answer, then one main button |
| Columns | One, at every width, 480px at most |
| Spacing | `gap/m` between fields; `gap/xl` between sections of a longer form |
| Grouping | One question with several options gets a Field group. A single checkbox stands alone |
| Main button | Full width, last, never disabled. Pressing it shows what's missing |
| Errors | Next to what's wrong. No error summary (out of v1) |
| After an error | Focus moves to the first field with a problem |
| Saved at once | Choices that save on change need no button |

**Examples**

- **Plan a trip:** From, To, step-free, Plan trip. The route line joining
  From and To belongs to this example, not to the rules.
- **Pick your lines:** a Field group that saves at once.

**Deliverables:** a Figma pattern page and a Storybook story
(*Patterns/Form layout*), both with a phone layout.

## Changes in the app

| Screen | Change |
|---|---|
| My lines | Hand-built group → Field group, row. "Choose one or more. We save your choice on this device." becomes its hint |
| All alerts | Hand-built group → Field group, row |
| Demo panel | Hand-built group → Field group, stacked. The title "Scenario", hidden today, becomes visible |
| Plan | On a failed submit, focus moves to the first field with an error |

The hand-built styles these replace are removed.

## Checks

- Unit tests: fieldset and legend, hint, error replacing hint,
  `aria-describedby`, both layouts, projected inputs still work in a form.
- Stories for each layout and state.
- App tests: focus after a failed submit.
- 320, 375 and 1280px with no sideways page scroll.
- Contrast calculated, doc audit clean, `npm run system-map`.
- The three checks in [accessibility.md](../accessibility.md). The
  VoiceOver one needs a phone and a person.

## Order of work

1. Field group in Figma and Angular together.
2. The app's three groups move to it.
3. Form layout page, story and the Plan focus change.
4. The owner publishes the library; then the app file audit.
