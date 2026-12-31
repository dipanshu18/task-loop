# Craft values

Use the project's tokens where they exist. These fill the gaps.

## Type

- **Choosing.** Working screens: the project's face, or the system font; one family, three weights at
  most. Showcase: choose from the subject (signage, manuals, packaging, period), then check it has
  the weights, figures and accents you need. Two families only if clearly different in role. Inter,
  Geist, Space Grotesk, Poppins and Playfair need a reason. Self-host in apps (preload one file,
  fallback with matching metrics); CDN font links are fine for standalone single-file prototypes.
- **Scale.** Pick a ratio and stick to it: 1.2 for apps (12, 14, 17, 20, 24), 1.333 or more for
  showcases (16, 21, 28, 38, 50, 67). At most five sizes on a screen. Neighbours that look nearly the
  same should be the same.
- **Hierarchy** by one or two of size, weight, colour. Not all three.
- **Line height** falls as size grows: body 1.5, 20–28px 1.25, above 40px 1.0–1.1. Tracking: 0 for
  body, -0.02em above 32px, +0.04em for small capitals. Body 16px (dense apps 14px), 45–75 characters.
- `text-wrap: balance` on headings, `pretty` on paragraphs, `tabular-nums` on changing or stacked
  numbers, real quotes and ellipsis. Inputs 16px on phones, or iOS zooms.

## Spacing maths

- Base 4: **4, 8, 12, 16, 24, 32, 48, 64, 96**. Nothing between.
- **Closeness is meaning.** Space inside a group is at most half the space around it: label to field
  8, field to field 16 or 24, section to section 48. If a line or box is needed to show a group, try
  space first.
- Container padding is at least the gap between its children. Buttons: side padding twice the top.
- **Nested corners:** inner radius = outer radius − padding. If that is under 2, use 0.
- Control heights 32, 40, 48, one size per row. Touch targets 44, drawn smaller if needed.
- One left edge per column. Text and icons share it; a borderless button is pulled out by its own
  padding so its label lines up. Numbers align right, headers align like their column.
- Optical fixes after looking: a play triangle moves 1–2px right; text beside an icon aligns to
  capitals, not the box; round shapes run slightly larger than square ones.
- Page gutter 16 on phones, 24–32 on tablets, 48 and up on desktop. Dense tables: rows 36–44.

## Colour

- Build in `oklch`: neutrals with a trace of the brand hue, one accent, and good, warning, danger.
  Roughly 80% ground, 15% ink and lines, 5% accent. Accent means "act" or "selected", never decoration.
- Text contrast 4.5:1, large text and control edges 3:1. Never colour alone: add a word or shape.
- Dark theme is its own set: lighter surfaces mean closer, softer accent, no pure black on white swap.
- One depth method per product: borders, or shadows, or tint. Shadows are two soft layers, tinted.

## Icons

- One family, one stroke, one style. Use the project's set; else pick one that suits the type weight
  (Lucide or Phosphor for apps). Never emoji, text glyphs or mixed sets.
- 16 beside 14px text, 20 beside 16px, 24 alone. Stroke close to the text's stem: 1.5 at 16–20.
- An icon earns its place by being faster to find than the word. Icon-only needs a known symbol, a
  tooltip and a label for screen readers. ↗ opens elsewhere, trash deletes, chevron expands.
- Same meaning, same icon everywhere. Filled marks the selected one, outline the rest.

## Motion

**Baseline, never skipped:** every control answers a hover and a press, focus is visible, menus and
dialogs open and close with motion, a changed row or number shows that it changed. Anything beyond that
needs a job: feedback, where something came from, or a state change. Actions started by keyboard are
instant.

| Moment | Do |
|---|---|
| Press | `scale(0.97)`, 100–150ms |
| Hover | colour only, `ease`, 150ms, inside `@media (hover: hover)` |
| Menu, tooltip | from `scale(0.96)` and opacity 0, 150–200ms, growing from its trigger |
| Dialog, sheet, toast | 200–300ms; exit about 20% faster |
| Moves on screen | `ease-in-out`; a spring only if a finger drives it |
| Group appearing | 30–50ms apart, six at most, once |
| Saved, lent, added | the row tints once and fades in 600ms, or its icon draws a tick |
| Success, first use | the one place for delight; a haptic on mobile |
| Showcase signature | the subject's own movement (a tool lifts off its hook, a page turns), once per visit or on touch |

Enter and exit with `cubic-bezier(0.23, 1, 0.32, 1)`. Only `transform` and `opacity`. Never
`transition: all`, `ease-in`, `scale(0)`. It must be interruptible and honour reduced motion.
React Native: Reanimated, native stack and sheets.

**Feels fast:** respond within 100ms, show the result before the server confirms and undo on failure,
no spinner under 300ms, skeletons the same size as the content, nothing jumps when data lands.
Undo beats "Are you sure?" when the action can be reversed.

## Breakers

Names: `J`, `Aleksandra Wiśniewska-Kowalczyk`, `王秀英`, one unbroken 40-letter word. Text: empty, 2,000
characters, `<b>x</b>`. Numbers: 0, 1 ("1 items"), 1284567, negative. Lists: 0, 1, 500. Time: today,
midnight, month end, clock change. Also 200% zoom, 390px, keyboard only, slow network, failed save,
double click, back button.
