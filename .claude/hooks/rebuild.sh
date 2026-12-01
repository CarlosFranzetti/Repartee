#!/usr/bin/env bash
# PostToolUse: rebuild dist/ after an Edit or Write under src/
set -u
input=$(cat)
path=$(printf '%s' "$input" | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{const j=JSON.parse(s);process.stdout.write((j.tool_input&&j.tool_input.file_path)||"")}catch(e){}})')
root=$(cd "$(dirname "$0")/../.." && pwd)
case "$path" in
  "$root"/src/*|src/*) ;;
  *) exit 0 ;;
esac
out=$(cd "$root" && node tools/build.mjs 2>&1) || { echo "rebuild failed: $out" >&2; exit 2; }
echo "dist/ rebuilt after $path"
