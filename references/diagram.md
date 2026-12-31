# Diagram

Shows how a change works to someone who has not read the code. Draw it once, last, from the notes
you already have. Skip it when nothing flows: copy, styling, config, a one-function fix.

**Pick one shape per diagram.**
- `flowchart TD`: decisions and paths. Questions as `{{"…?"}}`, not `{…}`, which draws huge.
- `sequenceDiagram`: people and systems taking turns, races, retries. `Note over A,B` marks the problem.

**Content.** 5 to 10 steps, plain words of about six each, numbered to match the explanation. Mark
the good result `:::good` and each confirmed problem `:::bad`. The explanation gives each step one
or two short sentences: what happens and why. A problem gets a small story with an example, the fix
and file:line. If a review bot already drew one, start from it but trace every arrow in the code;
they leave steps out.

**On the canvas** (Doop, unless another tool is named):
1. Create a canvas named after the PR or task, or reuse the one it already has.
2. `create_tokens`: ground #f4f5f7, surface #ffffff, ink #0a0a0a, muted #5f6368, line #9aa0a6,
   good #0b7a45, good-soft #e3f5ea, danger #c4271a, danger-soft #fdebe8 (each `--color-…`), and
   `--font-display` "Poppins", sans-serif.
3. `create_frame` from [diagram.html](../assets/diagram.html), width 1440, `fit_to_content: "height"`.
   Change only the title, subtitle, Mermaid text and list. Mermaid does the layout.
   Keep the script as it is: the live canvas runs scripts out of order and resets the diagram on edits.
4. Screenshot once with `delay_ms: 1500`. If a line crosses a box, reorder the edges.

One frame is the default. Add a second for the main problem as a sequence, or for a separate flow.
"Visualise this PR" in full means about five: at a glance, how it works, what was built, what to
fix, verdict. On an update, recheck the PR and edit only what changed.

**In the PR.** For your own PR, put the same Mermaid in the body in a ```` ```mermaid ```` block,
without `:::` marks, unless the repo's bot adds one. GitHub draws it. A localhost canvas link opens
only on this machine: give it to the user, never put it in the PR.

No canvas tool? Put the Mermaid and the explanation in the reply or the PR body.
