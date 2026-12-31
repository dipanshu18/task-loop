# Delegate

You own the contract, the diff and the final check.

| Role | Default | Use when |
|---|---|---|
| Test writer | Gemini Neon | Larger behaviour change |
| Implementer | Gemini Neon, as a separate task; Sonnet after two failed reviews | Same |
| Reviewer | You, since you did not write it | Add an independent Sonnet only for permissions, money, migrations or outside systems, or when you wrote a large part |
| Device QA | Sonnet, one per platform | Long device runs, so screenshots stay out of your context |
| Searcher | `Explore` on Claude Code: it skips the repo docs and starts about 4x cheaper | Wide read-only search |

- Models the user names win, for that request.
- If a delegate will not start, retry once, then use the closest other model and say so.
- T3 Code: `orchestrator_capabilities` once, then `delegate_task`; Gemini is provider
  `antigravity`. For Claude from a Claude session, use the native agent tool.
- Send work in one complete brief, not rounds. Parallel only with separate files, users,
  records and ports. Fix small findings yourself.

## Brief

Put in what you already found, so the delegate does not explore again: absolute worktree path;
goal in two sentences; exact files, names, rules and edge cases; the file to imitate; what must
not change; the commands to run. No secrets or customer data. End every brief with:

> No commits, pushes or subagents. Batch tool calls. Report in under 200 words: files, results,
> problems. No diffs or logs.

Then add the role:

- **Test writer:** Write failing tests only, no source. Someone else implements and may not edit
  them, so keep them lean, correct and possible. Test behaviour, not exports or file shape.
  Confirm each fails because the behaviour is missing.
- **Implementer:** Make the failing tests pass by changing source only. Tests are checksummed.
  If one looks wrong, stop and report evidence. Reuse first; no dead code, raw SQL, test-only
  hacks or unrelated edits.
- **Reviewer:** Read-only. Review `git diff <base>` and untracked files against `<rules>`: bugs,
  permissions, races, broken callers, dead code, needless complexity, weak tests. Rank by
  severity with file:line, failure scenario and fix. Say so if there are none. (Do not tell it
  what you suspect.)
- **Device QA:** Edit no source. Use the running `<app, ports, database, login>`; prove it talks
  to `<backend>` first. Run `<numbered scenarios with expected results>`, then try to break it.
  Save media in `<path>`. Pass or fail each, plus what you could not test.

## Protect the tests

Run in the worktree, with this skill's folder as `<skill>`:

`sh <skill>/scripts/tests.sh save` once you have read and accepted the tests, then
`sh <skill>/scripts/tests.sh check` when the implementer reports. Any difference: restore the
tests and send the work back.
