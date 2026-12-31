# Design

For any visible UI. The project's `DESIGN.md`, theme and components win over this file.

## 1. Which kind of screen

- **Working screen** (app, dashboard, settings, mobile): familiar beats original. It must look like
  the screens beside it. Spend taste on hierarchy, density, states and copy, not decoration.
- **Showcase** (landing page, portfolio, marketing): must not look like any other site. Do step 2.

## 2. Give a showcase its own look

Before code, write five lines: subject and audience; the one thing people should remember; type;
colour; layout. Take them from the subject's real world (its tools, materials, places, words), not
from "modern and clean". Then:

- Ask "would I give a different client the same plan?" Change every line where the answer is yes.
- Look at the user's or repo's last design, if any, and differ on at least three of: layout,
  typeface, light or dark, colour, corner shape, density, imagery.
- Not by default: cream with serif and terracotta; near-black with one neon; purple gradients;
  hero, three cards, logos, footer; a small label above each heading; Inter, Geist or Space Grotesk.
- One bold idea; everything else quiet. A reference link means import and study it first, then take
  its principles, not its page.

No direction given? Show options ([solve.md](solve.md)) before building.

## 3. The user's taste

- Shared components, never native selects, dialogs, or date and time pickers.
- Minimal. Cut descriptions, helper text and icons that repeat what the label says.
- Fill the width. No fixed-width text beside blank space, and nothing chopped or overlapping.
- Text optically centred in buttons, toasts and badges. Icons and text share one line.
- A real icon for the action (↗ opens elsewhere, trash deletes). If the word is enough, no icon.
- Many options go in a filter menu, not a row of tabs. No cards inside cards.
- Numbers in columns use `tabular-nums`. Buttons say what happens: "Save changes", not "Submit".
- Every state: hover, focus, pressed, disabled, loading as a skeleton, empty with a next step, error
  with a fix. Touch targets 44px. Check 390px and long names.

## 4. Micro-interactions

First ask if it should move. Used 100 times a day or by keyboard: no animation. It needs a job:
feedback, where something came from, or a state change. Removing motion is a valid result.

| Moment | Do |
|---|---|
| Press | `scale(0.97)`, 100–150ms |
| Hover | colour only, `ease`, 150ms, inside `@media (hover: hover)` |
| Menu, tooltip | from `scale(0.96)` and opacity 0, 150–200ms, growing from its trigger |
| Dialog, sheet, toast | 200–300ms; exit about 20% faster |
| Moves on screen | `ease-in-out`; a spring only if a finger drives it |
| Success, first use | the one place for delight; a haptic on mobile |

Enter and exit with `cubic-bezier(0.23, 1, 0.32, 1)`. Animate `transform` and `opacity` only. Never
`transition: all`, `ease-in`, or `scale(0)`. Honour reduced motion. Use the project's motion tokens,
and no new library for a fade. React Native: Reanimated, native stack and sheets.

## 5. Check

`sh <skill>/scripts/ui.sh [base]` lists AI-looking patterns and the bans above on changed lines only.
`sh <skill>/scripts/ui.sh http://…` also measures contrast and text size on a page without login. Fix
or justify each line. Then look at one screenshot with the logo covered: could this be any product?
What one thing can go?

When the user corrects a look and a fresh agent would repeat the mistake, offer to add one line, with
the reason, to `DESIGN.md`, or here if it applies everywhere. Prefer a check in `ui.sh` when code can
match it.
