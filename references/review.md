# Investigate and review

## Investigate

Read-only until told to fix.

1. Open every screenshot and video. Separate what they saw from what they concluded.
2. Trace screen to stored data. Check recent commits: it may be new, or fixed but unreleased.
3. Get real evidence: logs, job dashboards, the database. **Production is strictly read-only:** a
   read-only transaction with a timeout, `SELECT` only, no retries, deploys or variable changes.
   Name the project and environment. Never print secrets; mask customer details. Raw read queries
   are fine here.
4. Reproduce it, or call it a hypothesis. Look for the same mistake in sibling screens and clients.

Report what is happening, why (file:line and proof), who is affected, whether it is a bug, a
setting or by design, and the smallest fix with rough files and lines. Then stop, unless told to fix.

## Review

1. Get the body, comments, `--stat` and the diff without generated files, in one call. Check it out
   in its own worktree.
2. **Run it in the same pass**, without being asked: seed, use it on every surface, try to break it
   ([verify.md](verify.md)). Test races and permissions for real.
   UI: run `sh <skill>/scripts/ui.sh <base>` and judge it against [design.md](design.md).
3. Judge it against the quality bar in SKILL.md. Reproduce or trace each finding before reporting it.
4. Draw how it works, with the confirmed problems in red: [diagram.md](diagram.md).

Give the verdict first (**merge**, **merge after fixes**, **do not merge**), then what it does in
plain English, findings by severity with file:line and fix, the diagram link, and what was not tested. Say if CI is red
or it conflicts. Post, push or merge only if asked. "Merge if fine" needs no open findings, green CI
and no conflicts.
