---
name: task-loop
description: The user's standing workflow for work in an existing codebase. Use for any request to build, change, fix, investigate, review or release something, including a bare bug report, screenshot, PR link, "CI failing", "fix conflicts" or "run it on my phone". Also for UI design, redesigns and comparing approaches. Not for new projects (scaffold-project), general questions, or subagents working from a brief.
argument-hint: "[request] [options 3] [bold] [plan] [quick] [ship] [model name]"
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
| "How should I…", "options", "which is best" | [solve.md](references/solve.md) → Options | Table and a recommendation |
| Design, redesign, "make it look better" | The loop with [design.md](references/design.md) | PR, after permission |
| Question | Read the code or data | Answer, no edits |
| "Review this PR" | [review.md](references/review.md) → Review, **always including running it** | Verdict and diagram |
| "Visualise", "canvas", "diagram" | [diagram.md](references/diagram.md) | Link |
| CI, conflicts, review comments, "update the PR" | [pr.md](references/pr.md) | Same PR, green |
| "Run it", "on my phone" | [verify.md](references/verify.md) | It is open; URL and login given. Clean up when they say done |
| "Make a release" | The repo's release doc or script, only what was named | Each environment confirmed on the intended commit |
| "Handoff" | `docs/HANDOFF-<slug>.md`: what, why, how, decisions, done, remaining, how to test. Never commit it | The doc |

"Investigate, then fix" is both, without stopping between. "Continue" means rebuild state from
git, the PR and running tasks, then carry on.

## Inputs

Everything is optional and in plain words; nothing set means the default.

| Say | Effect |
|---|---|
| `options 3` | Compare that many approaches or looks before building |
| `bold` / `safe` | How far a new look may go. Working screens default to safe, showcases to bold |
| `plan` | Stop after the plan |
| `quick` | Smallest path: no delegates or diagram. Tests and live check stay |
| `ship` | Commit, push and open the PR without asking. Never merges. No remote: commit on the branch |
| a model, link, screenshot, file | Use that model; treat the rest as the reference |

If something needed is missing, ask in one round: numbered, each with your recommended answer, so
"yes" accepts them all. Never ask what the code or a link can tell you.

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
- **Long thread.** Do not reopen a skill file already read here. When a task is done and the next is
  unrelated, say that a new thread is cheaper, and leave what it needs in a short note.
- **Do not poll.** Use the harness's wait or watch, and end the turn.
- Run only the affected tests while working, and the full checks once at the end.
- Open a reference file only on reaching its step. Progress updates are one line.

Never save by skipping live verification, reading the full diff, or the test snapshot.

## Loop

**Size it.** No behaviour change: edit, look, ship. Small (about one function): test first,
all by yourself. Larger: split it with [solve.md](references/solve.md), then
[delegate.md](references/delegate.md), or do the slices yourself in order if told not to use agents. Visible UI: [design.md](references/design.md) before the first edit.

1. **Understand.** Read the repo's docs for the area. Trace where the data comes from and who
   else reads it, and find the nearest feature to copy. Check the effect on outside systems
   (CRM, email, SMS, calendar) and whether the other client (web or mobile) needs it too. If you
   present a plan, include rough files and lines. A redesign needs an approved mockup first.
2. **Isolate.** Use the session's own worktree, or
   `git fetch origin && git worktree add --no-track -b <fix|feature>/<slug> ../<repo>-worktrees/<slug> origin/<base>`.
   No remote: branch from the local base. Copy env files, install with the frozen lockfile. An open PR's work goes on its branch; a
   merged one needs a new branch.
3. **Capture "before"** ahead of the first edit, if there is one: screenshots, a recording for interactions,
   or real output if there is no screen. [verify.md](references/verify.md)
4. **Test first.** Write failing tests and confirm they fail for the right reason. Then make
   them pass without editing them. A wrong test goes back to its author with evidence.
5. **Verify live** on every surface touched (browser, iOS, Android), then try to break it:
   empty, long, duplicate and old data, wrong role, double click, reload, failed network.
   Check the neighbours. Capture "after".
6. **Review the full diff** against the quality bar. UI: step 6 of [design.md](references/design.md). Run full lint, types and tests.
   Then, if the change has a flow, draw it: [diagram.md](references/diagram.md).
7. **Ask once:** may I commit, push and open the PR? Say what changed, how it was verified,
   the diagram link and the title. Skip if they already said to ship, or the PR is already open.
   Merging always needs an explicit request.
8. **Ship** with [pr.md](references/pr.md). Done means: template filled, media visible, CI
   green, review comments handled, no conflicts. Then stop only what you started.

## Quality bar

- The smallest change that works. No option, abstraction, table or file nobody asked for.
- Looks like its neighbours. Reuse helpers and components before writing one.
- No dead code, stale comments, debug output or test-only hacks.
- Query through the ORM. **Ask before writing any raw SQL** in source.
- UI passes [design.md](references/design.md): project components, every state, phone width.
- Other behaviour stays the same. Fix side effects you cause; report older problems.
- If the diff grows too big to review, or holds independent parts, propose a split.

## Report

Plain English a non-engineer could follow, outcome first, about 150 words: what changed, where
it was verified, the PR link, and anything untested, skipped or decided for them.

If the user corrects this process, offer to add it here. Project facts go in that project's docs.
