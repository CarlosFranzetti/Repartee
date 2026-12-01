#!/usr/bin/env bash
# PreToolUse on Bash: before `git commit`, make sure dist/ is current and the fast regression suite passes
set -u
input=$(cat)
cmd=$(printf '%s' "$input" | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{const j=JSON.parse(s);process.stdout.write((j.tool_input&&j.tool_input.command)||"")}catch(e){}})')
case "$cmd" in *"git commit"*) ;; *) exit 0 ;; esac
root=$(cd "$(dirname "$0")/../.." && pwd)
cd "$root" || exit 0
# only gate commits that touch game source
git diff --cached --name-only | grep -qE '^(src/|tools/build\.mjs)' || exit 0
node tools/build.mjs >/dev/null 2>&1 || { echo "build failed; fix it before committing" >&2; exit 2; }
if ! git diff --quiet -- dist/; then
  echo "dist/ is out of date for the staged src/ change: run 'git add dist' and commit again" >&2; exit 2
fi
out=$(node tests/regress.mjs 2>&1) || { echo "tests/regress.mjs failed:"; echo "$out" | tail -20; exit 2; } >&2
exit 0
