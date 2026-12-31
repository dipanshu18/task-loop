# task-loop

An agent skill that gives a coding agent one standing workflow for everyday work in an existing
codebase: features, fixes, bug reports, PR reviews, CI failures and releases.

You type "fix this" with a screenshot, or paste a PR link. The agent already knows to work in its
own branch, write the tests first, run the app, review its own diff, and ask before it pushes.

## How it works

```mermaid
flowchart TD
  A["1 · You ask for a change"] --> B["2 · Read the code, find the closest example"]
  B --> C["3 · Separate worktree, capture 'before'"]
  C --> D["4 · Failing tests, then the code"]
  D --> E["5 · Run the app and try to break it"]
  E --> F["6 · Review the full diff, draw the flow"]
  F --> G{{"7 · May I open the PR?"}}
  G -->|Yes| H["8 · PR with before/after media, until CI is green"]
  G -->|Not yet| B
```

Small changes stay small: the agent does them itself. Larger ones are split between a test writer
and an implementer who may not edit the tests.

## What you can ask

| You say | You get |
|---|---|
| "Add…", "change…", "fix…" | The full loop, ending in a PR once you agree |
| A bug report or an error | The cause and a plan, with no edits until you say so |
| "Review this PR" | A verdict from reading **and running** it, plus a diagram |
| "Design…", "make it look better" | UI that fits the product, or a look of its own for a landing page |
| "How should I…", "which is best" | Options compared in one table, with a recommendation |
| "Visualise this PR" | Diagrams with a plain-English explanation of each step |
| "CI is failing", "fix the conflicts" | The same PR, repaired |
| "Run it on my phone" | The app installed and open, with a login |
| "Make a release" | The repo's own release steps, confirmed on the right commit |
| "Handoff" | A document the next person or agent can continue from |

### Optional inputs

Add any of these to a request, in plain words:

| Say | Effect |
|---|---|
| `options 3` | Compare that many approaches or looks before building |
| `bold` / `safe` | How far a new look may go |
| `plan` | Stop after the plan |
| `quick` | Smallest path: no delegates or diagram |
| `ship` | Commit, push and open the PR without asking. Never merges |
| a model name | Use that model |

Example: `/task-loop redesign the pricing page, options 3, bold`

## Install

```bash
git clone https://github.com/dipanshu18/task-loop.git ~/task-loop

# Claude Code
mkdir -p ~/.claude/skills && ln -s ~/task-loop ~/.claude/skills/task-loop

# Agents that read ~/.agents/skills
mkdir -p ~/.agents/skills && ln -s ~/task-loop ~/.agents/skills/task-loop
```

Start a new session. The skill loads by itself when a request matches, or call it by name:
`/task-loop` in Claude Code. To update, run `git -C ~/task-loop pull`.

**Needs** `git` and the [GitHub CLI](https://cli.github.com), signed in. Screenshots and recordings
are added to PRs with `gh`'s `--attach` flag, so use a version that has it.

**Optional:** Node 22+ and Chrome, for the design checks (`ui.sh` downloads [Impeccable](https://impeccable.style)'s detector
through `npx`), a browser tool for live checks, `ffmpeg` for recordings, and
[Doop](https://doop.design) for diagrams on a canvas. Without a canvas, diagrams go in the reply or
the PR as Mermaid.

## Make it yours

It started as one person's way of working, so a few defaults are personal. The likely edits:

| To change | Edit |
|---|---|
| Which models write tests, implement and review | `references/delegate.md` |
| Which browser and devices are used for checks | `references/verify.md` |
| Taste, motion values and banned patterns | `references/design.md`, `references/craft.md`, `scripts/ui.sh` |
| Diagram tool, colours and layout | `references/diagram.md`, `assets/diagram.html` |
| The quality bar and the final report | `SKILL.md` |

A project's own rules (`AGENTS.md`, `CLAUDE.md`) come before the skill, and your message comes
before both. The one exception is PR media, which always goes up through `gh`.

## What is inside

```
SKILL.md                 The workflow. The only file loaded when the skill starts.
references/delegate.md   Splitting larger work between agents
references/verify.md     Running the app, before/after media
references/design.md     Design process: frame, learn from real work, build order, critique
references/craft.md      Values: type, spacing maths, colour, icons, motion, awkward data
references/solve.md      Splitting work, comparing options, speed, getting unstuck
references/diagram.md    Diagrams with explanations
references/pr.md         Opening a PR and getting it green
references/review.md     Investigating bugs, reviewing PRs
assets/diagram.html      Canvas template for a diagram
scripts/notes.sh         Notes that survive a new thread, and a log of looks already used
scripts/tests.sh         Detects edited, added or removed tests
scripts/look.mjs         Measures any page: type, spacing, colour, icons, motion, layout problems
scripts/ui.sh            AI-looking and off-taste UI patterns, on changed lines only
scripts/pr.sh            Conflicts, checks and open review threads in one call
```

Reference files are read only when a step needs them, and the scripts run without being loaded,
which keeps token use low.

The scripts also work on their own, from inside any repo:

```bash
sh ~/task-loop/scripts/pr.sh 123        # status of PR 123
sh ~/task-loop/scripts/ui.sh main       # design check of this branch
node ~/task-loop/scripts/look.mjs https://example.com 390   # measure a page at phone width
sh ~/task-loop/scripts/tests.sh save    # remember the current tests
sh ~/task-loop/scripts/tests.sh check   # did anyone touch them?
```

## Safety

The skill tells the agent to ask before committing, pushing or opening a PR, unless you already
said to ship. It never merges without being asked, treats production as read-only while
investigating, and asks before writing raw SQL. These are instructions, not a sandbox: keep your
agent's own permission settings on.

## Credits

Written from scratch for one person's habits, with ideas learned from
[pstack](https://github.com/cursor/plugins/tree/main/pstack),
[Matt Pocock's skills](https://github.com/mattpocock/skills),
[Emil Kowalski's Agents with Taste](https://aiforui.dev/agents-with-taste),
[Anthropic's frontend-design](https://github.com/anthropics/skills) and
[Impeccable](https://github.com/pbakaus/impeccable), whose detector does the pattern checks.
