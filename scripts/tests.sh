#!/bin/sh
# Detects edited, added or removed test files between "save" and "check".
cd "$(git rev-parse --show-toplevel)" || exit 2
store="$(git rev-parse --absolute-git-dir)/task-loop-tests"
snap() {
  git ls-files -co --exclude-standard |
    grep -E '(\.|_)(test|spec)\.|(^|/)(tests?|__tests__|__snapshots__)/' | sort -u |
    while IFS= read -r f; do [ -f "$f" ] && shasum "$f"; done
}
case "$1" in
  save) snap > "$store"; echo "saved $(wc -l < "$store" | tr -d ' ') test files" ;;
  check)
    [ -f "$store" ] || { echo "nothing saved"; exit 2; }
    snap | diff "$store" - && echo "tests unchanged" ;;
  *) echo "usage: tests.sh save|check"; exit 2 ;;
esac
