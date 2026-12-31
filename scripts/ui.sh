#!/bin/sh
# Lists AI-looking and off-taste UI patterns. Usage: ui.sh [base-branch] | ui.sh <file...> | ui.sh <url>
# Uses the Impeccable detector (no AI, nothing uploaded) plus this skill's own bans.
export DO_NOT_TRACK=1 IMPECCABLE_NO_UPDATE_CHECK=1
detect() { npx -y impeccable@4.13.22 detect --json "$@" 2>/dev/null; }
show='
const fs=require("fs"),[,mode,root,added]=process.argv;let d;
try{d=JSON.parse(fs.readFileSync(0,"utf8"))}catch{console.log("detector did not run: check npx and the network");process.exit(3)}
const lines=added&&new Set(fs.readFileSync(added,"utf8").split("\n").map(l=>l.split("\t").slice(0,2).join(":")));
const out=new Set();
for(const x of d){const f=root?x.file.replace(root+"/",""):x.file;
 if(lines&&x.line&&!lines.has(f+":"+x.line))continue;
 out.add(`${mode==="url"?"":f+":"+x.line+" "}[${x.antipattern}${x.severity==="advisory"?", minor":""}] ${String(x.snippet||"").slice(0,110)}`)}
for(const l of [...out].slice(0,40))console.log(l);
if(out.size>40)console.log(`… ${out.size-40} more`);
console.log(`detector: ${out.size} finding(s)`)'

tmp=$(mktemp -d) && trap 'rm -rf "$tmp"' EXIT
run_bans() {
  ban() { re="$1" why="$2" awk -F'\t' 'BEGIN{re=ENVIRON["re"];why=ENVIRON["why"]}{t=$0;sub(/^[^\t]*\t[^\t]*\t/,"",t)} t~re{print $1":"$2" ["why"]"}' "$tmp/added"; }
  {
    ban '<select[ >]|<dialog[ >]|type="(date|time|datetime-local)"' 'native control: use the shared component'
    ban '(window\.|[^A-Za-z.])(alert|confirm|prompt)\(|Alert\.(alert|prompt)\(' 'native dialog: use the shared component'
    ban 'transition-all|transition: *all' 'name the properties that move'
    ban 'scale\(0\)|[ "]scale-0[ "]' 'start from 0.96, not 0'
    ban '[ "]ease-in[ ";]|: *ease-in[ ;]' 'ease-in feels slow: use ease-out'
  } > "$tmp/bans"
  cat "$tmp/bans"; echo "taste: $(wc -l < "$tmp/bans" | tr -d ' ') finding(s)"
}

case "$1" in
  http*)
    curl -fsSL "$1" 2>/dev/null | awk -v f="$1" '{print f"\t"NR"\t"$0}' > "$tmp/added"
    run_bans
    detect "$1" | node -e "$show" url ""
    exit ;;
esac

if [ -n "$1" ] && [ -f "$1" ]; then
  for f in "$@"; do
    [ -f "$f" ] || { echo "no such file: $f"; exit 2; }
    awk -v f="$f" '{print f"\t"NR"\t"$0}' "$f"
  done > "$tmp/added"
  run_bans
  detect "$@" | node -e "$show" files ""
  exit
fi

cd "$(git rev-parse --show-toplevel)" || exit 2
root=$(pwd -P)
[ -z "$1" ] || git rev-parse -q --verify "$1" >/dev/null || { echo "no such base: $1"; exit 2; }
for b in "$1" origin/HEAD origin/main origin/master main master HEAD; do
  [ -n "$b" ] && base=$(git merge-base HEAD "$b" 2>/dev/null) && break
done
echo "comparing with $b"
ui='\.(tsx|jsx|vue|svelte|astro|html|css|scss)$'
{ git diff --name-only --diff-filter=d "$base"; git ls-files -o --exclude-standard; } |
  grep -E "$ui" | grep -vE '\.(test|spec|stories|gen)\.' | sort -u > "$tmp/files"
[ -s "$tmp/files" ] || { echo "no changed UI files"; exit 0; }
# file <tab> line <tab> text, for every added line
while IFS= read -r f; do
  if git ls-files --error-unmatch "$f" >/dev/null 2>&1; then git diff -U0 "$base" -- "$f"
  else git diff -U0 --no-index /dev/null "$f"; fi |
    awk -v f="$f" '/^@@/{split($3,a,/[+,]/);n=a[2];on=1;next} on&&/^\+/{print f"\t"n"\t"substr($0,2);n++}'
done < "$tmp/files" > "$tmp/added"
run_bans
tr '\n' '\0' < "$tmp/files" | DO_NOT_TRACK=1 xargs -0 npx -y impeccable@4.13.22 detect --json 2>/dev/null |
  node -e "$show" files "$root" "$tmp/added"
