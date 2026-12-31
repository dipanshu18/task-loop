# Solve

For work larger than one sitting, or with more than one sensible approach.

## Split

Cut it into slices that each work end to end (data, API, screen, test) and can be shown on their own.
Not "all the database, then all the UI". Clean-up that makes the change easy goes first.

- List each slice in one line: what the user can do after it, and what it waits for.
- Finish and check one before starting the next. Independent slices may run in parallel.
- A rename across the codebase: add the new form, move callers in batches, delete the old one.
- `sh <skill>/scripts/notes.sh "…"` keeps the list and decisions; without text it prints them. Never
  committed, and it survives a compacted or new thread. Add a line when a slice ends.

## Options

Only when the choice is hard to undo, affects speed or shape of the code, or is a new look. If one
answer is clearly right, take it and say why in a line.

Think of two or three that differ in approach, not detail: one is always "do less" (delete, reuse, or
a platform feature). Compare them in one table:

| Option | How | Speed | Code | Risk | Undo |
|---|---|---|---|---|---|

Speed is a measured number or marked "guess". Code is files and lines, removed as well as added. Then
recommend one, say what would change your mind, and carry on unless the choice is the user's: product
behaviour, cost, or look. If a ten-minute experiment settles it, run it instead of arguing.

**A look:** three versions with different structure, not three colours, on the real page with real
data (`?variant=a`, development only) or as three canvas frames. The user may mix them. Rebuild the
winner properly and delete the rest. Compare looks on: idea, clicks for the main task, what is seen
first, phone, weakness.

One mind can write all options. Use separate agents only if asked, or if a wrong choice is costly.

## Fast and clean

Measure first, change one thing, measure again, and keep the numbers for the PR. Stop at the first
that is enough: do not do it, do it once, do it less, do it later, do it in parallel, do it cheaper.
Usual suspects: queries in a loop, missing index, requests in series, large bundles or images,
re-renders. No speed work without a number showing the need.

Clean means fewer things to know: name the data shape first, make wrong states impossible in the
types, check input at the edge and trust it inside, put one decision in one place. If deleting a
helper makes the code simpler, delete it.

## When stuck

Decide the passing check and a limit of five tries before looping. After two failed fixes, write down
what both assumed and test that. At the limit, stop and report what is known.
