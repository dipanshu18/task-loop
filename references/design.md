# Design engineering

Design is its own craft here, not the last coat on a feature. Work as the person who decides how it
should feel **and** writes the code. The project's `DESIGN.md`, theme and components win over this.

## 1. Frame it

Say in two lines who uses this, how often, on what device, and the one thing they came to do. Then
choose the kind:

- **Working screen** (app, dashboard, settings, mobile): familiar beats original. Match the screens
  beside it. Spend the effort on order, density, states and speed. One signature detail is enough.
  Count the clicks of the main task and remove one. Used all day: `/` to search, arrows and Enter in
  lists, Esc back. No idle half of a screen: open on the most urgent item.
- **Showcase** (landing page, portfolio): must not be mistaken for another site. One bold idea taken
  from the subject's real world; everything else quiet.

## 2. Learn from real work, do not copy it

Skip for a small change. Otherwise look at two or three: a link the user gave, one that does exactly
this well, one from another field with the same problem. To find them: a gallery tool if there is one
(Doop's `search_inspiration`), web search, or galleries such as onepagelove.com and land-book.com.

`node <skill>/scripts/look.mjs <url> [width] [shot.png]` prints a page's real type, spacing, colour,
icons and motion. **Open the screenshot too:** numbers do not show an idea. Memory says where to look,
never what is there.

- Write one line each: **what works, why it works there, does that reason hold here?** Take the
  reason. If it does not hold, leave it.
- What all of them do is a habit users already have: keep it. Where they differ is your choice.
- Never lift layout plus colour plus type from one source, nor any text, logo, image or
  illustration. If someone could name the source from your screen, change it.

## 3. Decide before code

Five lines: hierarchy (first, second, third thing seen); type; spacing rhythm; colour; the signature
detail. For a showcase, ask "would another client get this plan?" and change every line where the
answer is yes. Then run `sh <skill>/scripts/notes.sh look`, which lists earlier looks, and differ from
the last three on **all** of colour family, typeface class and layout idea. Record yours at the end.

Avoid as defaults: cream with serif and terracotta; near-black with one neon; purple gradients;
bright yellow and navy with huge condensed capitals; hero, three cards, footer; a small label above
each heading; identical rounded cards; repeating the same accent hue or side-rail spec table across
showcases. Escaping one of these by jumping to another is still a default.

No direction given on a new look? Show options ([solve.md](solve.md)): on real data if the change has
any, so the data slice comes first; else as static frames.

## 4. Build in this order

Values are in [craft.md](craft.md); read it now.

1. Real content and data, unstyled, in reading order. Weak copy cannot be styled better.
2. Layout and spacing in grey. If the order is not clear when you squint, fix it here.
3. Type, then colour, then icons.
4. Every state: hover, focus, pressed, disabled, loading, empty, error, one item, hundreds.
5. Motion last: the baseline in craft.md always, then one signature moment on a showcase.

## 5. The user's taste

- Shared components, never native selects, dialogs, or date and time pickers.
- Minimal. Cut descriptions, helper text and icons that repeat what the label says.
- Fill the width. No narrow text beside blank space, nothing chopped or overlapping.
- Many options go in a filter menu, not a row of tabs. No cards inside cards.
- Buttons say what happens, and keep that word through the flow: "Lend", then "Lent".

## 6. Critique like a stranger

1. `sh <skill>/scripts/ui.sh [base | file... | url]` for AI-looking and off-taste patterns (pass files
   directly for standalone prototypes, or a URL for a running page).
2. `look.mjs` on your own page at 1280 and 390 (`--full` for the whole page, `--click "<selector>"`
   for opened menus, tabs or dialogs): fix every line under `problems`.
3. Feed it the breakers in craft.md.
4. Look at one screenshot per width (and check labels inside SVGs or charts by eye at 390px, since
   `look.mjs` skips SVG internals). Name the weakest thing and fix it. Remove one thing. Cover the
   logo: could this be any product?

When the user corrects a look and a fresh agent would repeat the mistake, offer to add one line with
the reason to `DESIGN.md`, or here if it applies everywhere. Prefer a check in `ui.sh`.
