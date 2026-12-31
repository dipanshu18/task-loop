# Pull request

**Commit.** Follow the repo's commit and attribution rules. Stage explicit paths; leave out
handoffs, media, seeds and env files. Fix a failing hook, never `--no-verify`. Push with
`git push -u origin HEAD`.

**Body.** Fill the repo's template: why first, then what. Include behaviour changed elsewhere,
migrations and what was left out. Claim only checks that ran. Write `body.md` beside the media
with relative images in a `Screen | Before | After` table, then:

```bash
gh pr create --title "…" --body-file body.md --attach before.png --attach after.png --attach demo.mp4
```

- gh rewrites image paths and adds videos at the end as players. A video plays only as a bare URL
  alone on its line, so never link it.
- `gh pr edit` takes the same flags. Start from the current body, so nobody's text is lost.
- If some uploads fail, the PR still exists: add the rest with `gh pr edit`. Read the body back
  once and check for leftover local paths.

**Until done.** `sh <skill>/scripts/pr.sh <number>` prints conflicts, unfinished or failed checks
and open review threads in one call. Wait with the harness's PR watcher, else
`gh pr checks <n> --watch`. Collect CI failures and review comments, then fix them in one push.

- **CI:** `gh run view <id> --log-failed | tail -80`, reproduce, fix the cause. If it also fails on
  the base branch or is flaky, show evidence and leave it.
- **Review comments, bots included:** judge each one against the code. Valid: fix it, with a test.
  Not valid: say why, with evidence. On the user's own PR, reply and resolve the thread.
- **Conflicts:** merge the base in, no rebase or force-push. Understand both sides, regenerate
  lockfiles and generated files, check migration numbers, and rerun checks.
- **Requested change:** same loop, new "after" media, and update the title and body.

**Someone else's PR.** Change only what was asked, media in the body, no comments or reviews unless
asked. Refetch before commenting and drop findings already fixed. A teammate's question: write an
answer the user can forward, do not post it.
