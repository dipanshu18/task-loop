---
name: task-loop
description: The user's standing workflow for work in an existing codebase. Use for any request to build, change, fix, investigate, review or release something, including a bare bug report, screenshot, PR link, "CI failing", "fix conflicts" or "run it on my phone". Not for new projects (scaffold-project), general questions, or subagents working from a brief.
---

# Task loop

Subagent with a brief? Stop here and follow the brief.

Precedence: the user's message, then the repo's rules, then this file. One exception: PR
media always goes up with `gh --attach`, never a screenshots branch.

## Path

| Message | Do | Ends with |
|---|---|---|
| Feature, change, fix | The loop below | PR, after permission |
| Bug report or error without "fix" | [review.md](references/review.md) → Investigate | Cause and plan, no edits |
| Question | Read the code or data | Answer, no edits |
| "Review this PR" | [review.md](references/review.md) → Review, **always including running it** | Verdict and diagram |
| "Visualise", "canvas", "diagram" | [diagram.md](references/diagram.md) | Link |
| CI, conflicts, review comments, "update the PR" | [pr.md](references/pr.md) | Same PR, green |
| "Run it", "on my phone" | [verify.md](references/verify.md) | It is open; URL and login given. Clean up when they say done |
| "Make a release" | The repo's release doc or script, only what was named | Each environment confirmed on the intended commit |
| "Handoff" | `docs/HANDOFF-<slug>.md`: what, why, how, decisions, done, remaining, how to test. Never commit it | The doc |

"Investigate, then fix" is both, without stopping between. "Continue" means rebuild state from
git, the PR and running tasks, then carry on.

## Spend few tokens

Every turn re-reads the whole conversation, so turns and leftover output cost far more than
what you write.

- **Batch.** Put all independent reads, searches and commands in one turn; chain dependent
  ones with `&&`. One call per turn is the main waste.
- **Read once.** Search first, then read the whole range you need in one go, not in slices.
  Do not reread what you just read or wrote. In a very long doc, grep for the heading.
- **Keep output short.** `git diff --stat` before a diff; skip lockfiles and generated code.
  Send test and build output to a log and print only failures.
- **Images stay in context.** Check with page text, responses or rows. Open only the final
  before/after pair.
- **Do it yourself under about 15 calls.** A subagent reloads every repo doc before it starts.
- **Do not poll.** Use the harness's wait or watch, and end the turn.
- Run only the affected tests while working, and the full checks once at the end.
- Open a reference file only on reaching its step. Progress updates are one line.

Never save by skipping live verification, reading the full diff, or the test snapshot.

## Loop

**Size it.** No behaviour change: edit, look, ship. Small (about one function): test first,
all by yourself. Larger: [delegate.md](references/delegate.md).

1. **Understand.** Read the repo's docs for the area. Trace where the data comes from and who
   else reads it, and find the nearest feature to copy. Check the effect on outside systems
   (CRM, email, SMS, calendar) and whether the other client (web or mobile) needs it too. Ask
   only what the code cannot answer: one round, with a recommended option. If you present a
   plan, include rough files and lines. A redesign needs an approved mockup first.
2. **Isolate.** Use the session's own worktree, or
   `git fetch origin && git worktree add --no-track -b <fix|feature>/<slug> ../<repo>-worktrees/<slug> origin/<base>`.
   Copy env files, install with the frozen lockfile. An open PR's work goes on its branch; a
   merged one needs a new branch.
3. **Capture "before"** ahead of the first edit: screenshots, a recording for interactions,
   or real output if there is no screen. [verify.md](references/verify.md)
4. **Test first.** Write failing tests and confirm they fail for the right reason. Then make
   them pass without editing them. A wrong test goes back to its author with evidence.
5. **Verify live** on every surface touched (browser, iOS, Android), then try to break it:
   empty, long, duplicate and old data, wrong role, double click, reload, failed network.
   Check the neighbours. Capture "after".
6. **Review the full diff** against the quality bar. Run full lint, types and tests.
   Then, if the change has a flow, draw it: [diagram.md](references/diagram.md).
7. **Ask once:** may I commit, push and open the PR? Say what changed, how it was verified,
   the diagram link and the title. Skip if they already said to ship, or the PR is already open. Merging always
   needs an explicit request.
8. **Ship** with [pr.md](references/pr.md). Done means: template filled, media visible, CI
   green, review comments handled, no conflicts. Then stop only what you started.

## Quality bar

- The smallest change that works. No option, abstraction, table or file nobody asked for.
- Looks like its neighbours. Reuse helpers and components before writing one.
- No dead code, stale comments, debug output or test-only hacks.
- Query through the ORM. **Ask before writing any raw SQL** in source.
- UI uses the project's components and theme, never native selects, dialogs or date pickers.
  Check alignment, clipping and phone width. Short copy, no needless descriptions.
- Other behaviour stays the same. Fix side effects you cause; report older problems.
- If the diff grows too big to review, or holds independent parts, propose a split.

## Report

Plain English a non-engineer could follow, outcome first, about 150 words: what changed, where
it was verified, the PR link, and anything untested, skipped or decided for them.

If the user corrects this process, offer to add it here. Project facts go in that project's docs.
