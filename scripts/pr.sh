#!/bin/sh
# One-call PR status: conflicts, checks that are not green, open review threads.
[ -n "$1" ] || { echo "usage: pr.sh <number>"; exit 2; }
# GitHub works out conflicts on the first request, so ask once before the real read.
[ "$(gh pr view "$1" --json mergeable --jq .mergeable)" = UNKNOWN ] && sleep 4
gh pr view "$1" --json url,state,headRefOid,mergeable,mergeStateStatus,statusCheckRollup --jq '
  "\(.url) \(.state) \(.headRefOid[0:9]) \(.mergeable) \(.mergeStateStatus)",
  ([.statusCheckRollup[] | {n: (.name // .context), s: (if (.conclusion // "") != "" then .conclusion else (.state // .status) end), u: (.detailsUrl // .targetUrl)}]
   | "checks: \(length) total, \(map(select(.s | IN("SUCCESS","SKIPPED","NEUTRAL"))) | length) ok",
     (.[] | select(.s | IN("SUCCESS","SKIPPED","NEUTRAL") | not) | "  \(.s) \(.n) \(.u)"))' || exit 1
gh api graphql -F n="$1" -F owner='{owner}' -F repo='{repo}' -f query='
  query($owner:String!,$repo:String!,$n:Int!){repository(owner:$owner,name:$repo){pullRequest(number:$n){
    reviewThreads(first:100){nodes{id isResolved path line comments(first:1){nodes{databaseId author{login} body}}}}}}}' --jq '
  [.data.repository.pullRequest.reviewThreads.nodes[] | select(.isResolved | not)]
  | "open threads: \(length)", (.[] | .comments.nodes[0] as $c
    | "- \(.path):\(.line) [\(.id) #\($c.databaseId)] \($c.author.login): \($c.body | gsub("(?s)<details>.*"; "") | gsub("<[^>]*>|\\s+"; " ") | .[0:900])")'
