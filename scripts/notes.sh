#!/bin/sh
# Notes that survive a compacted or new thread and are never committed.
#   notes.sh              print this branch's notes
#   notes.sh "text"       add a line to them
#   notes.sh look         print the looks used so far, in every project
#   notes.sh look "text"  record one: project, layout idea, typeface, colours, mood
if [ "$1" = look ]; then file="$HOME/.task-loop/looks.md"; shift
else file="$(git rev-parse --absolute-git-dir)/task-loop/$(git branch --show-current | tr / -).md" || exit 2; fi
if [ -n "$1" ]; then mkdir -p "$(dirname "$file")" && printf -- '- %s\n' "$*" >> "$file" && echo "noted"
elif [ -f "$file" ]; then tail -n 40 "$file"
else echo "nothing noted yet"; fi
