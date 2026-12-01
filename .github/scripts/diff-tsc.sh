#!/usr/bin/env bash
# Compares a dependent project's `tsc` diagnostics between two builds of
# @voxpelli/typed-utils: the "base" (what the change is compared against) and
# the "head" (the change). Only diagnostics that appear with head fail the
# check, so pre-existing errors and the breakage of an unrelated major upgrade
# (dependents pin many majors) don't show up as regressions.
#
# Errors are matched on location and error code, not on the full message: a
# pre-existing error whose message quotes a changed typed-utils type is
# reported as reworded, not as new.
#
# Run from the dependent project's directory:
#   diff-tsc.sh <base.tgz> <head.tgz>
#
# Env: PROJECT_NAME (for messages), GITHUB_STEP_SUMMARY (optional)

set -uo pipefail

BASE_TGZ="$(realpath "$1")"
HEAD_TGZ="$(realpath "$2")"
PROJECT_NAME="${PROJECT_NAME:-$(basename "$PWD")}"
OUT="$(mktemp -d)"
SUMMARY="${GITHUB_STEP_SUMMARY:-/dev/null}"

if [ ! -x node_modules/.bin/tsc ]; then
  echo "::notice::${PROJECT_NAME} has no local TypeScript, nothing to compare"
  echo "### ${PROJECT_NAME}: skipped, no local \`tsc\`" >> "$SUMMARY"
  exit 0
fi

check () {
  local label="$1" tgz="$2"

  if ! npm install --no-save --ignore-scripts --no-audit --no-fund --force "$tgz" > "$OUT/install-$label.log" 2>&1; then
    cat "$OUT/install-$label.log"
    echo "::error::${PROJECT_NAME}: could not install the ${label} build of @voxpelli/typed-utils"
    exit 1
  fi

  echo "${label}: @voxpelli/typed-utils@$(node -p "require('./node_modules/@voxpelli/typed-utils/package.json').version")"

  node_modules/.bin/tsc -p . --noEmit --pretty false > "$OUT/tsc-$label.raw" 2>&1
  grep 'error TS' "$OUT/tsc-$label.raw" | sed "s#${PWD}/##g" | sort > "$OUT/tsc-$label.txt" || true
}

check base "$BASE_TGZ"
check head "$HEAD_TGZ"

# "file(line,col): error TS1234: message" -> "file(line,col): error TS1234"
error_key () {
  sed -E 's/^(.*: )?(error TS[0-9]+):.*$/\1\2/' "$1"
}
error_keys () {
  error_key "$1" | sort
}
# Lines of $1 whose key is listed in $2
lines_with_keys () {
  paste <(error_key "$1") "$1" | awk -F '\t' 'NR == FNR { keys[$0] = 1; next } ($1 in keys) { print $2 }' "$2" -
}

error_keys "$OUT/tsc-base.txt" > "$OUT/keys-base.txt"
error_keys "$OUT/tsc-head.txt" > "$OUT/keys-head.txt"
comm -13 "$OUT/keys-base.txt" "$OUT/keys-head.txt" > "$OUT/keys-new.txt"
comm -23 "$OUT/keys-base.txt" "$OUT/keys-head.txt" > "$OUT/keys-fixed.txt"

lines_with_keys "$OUT/tsc-head.txt" "$OUT/keys-new.txt" > "$OUT/new.txt"
lines_with_keys "$OUT/tsc-base.txt" "$OUT/keys-fixed.txt" > "$OUT/fixed.txt"
# Same location and code, different message: informational only
comm -13 "$OUT/tsc-base.txt" "$OUT/tsc-head.txt" | grep -vxF -f "$OUT/new.txt" > "$OUT/reworded.txt" || true

base_count=$(wc -l < "$OUT/tsc-base.txt")
head_count=$(wc -l < "$OUT/tsc-head.txt")
new_count=$(wc -l < "$OUT/new.txt")
fixed_count=$(wc -l < "$OUT/fixed.txt")
reworded_count=$(wc -l < "$OUT/reworded.txt")

echo "tsc errors: ${base_count} with base, ${head_count} with head (${new_count} new, ${fixed_count} gone, ${reworded_count} reworded)"

{
  if [ "$new_count" -gt 0 ]; then
    echo "### :x: ${PROJECT_NAME}: ${new_count} new \`tsc\` error(s) with head"
  else
    echo "### :white_check_mark: ${PROJECT_NAME}: no new \`tsc\` errors"
  fi
  echo
  echo "| | base | head | new | gone | reworded |"
  echo "|---|---:|---:|---:|---:|---:|"
  echo "| \`tsc\` errors | ${base_count} | ${head_count} | ${new_count} | ${fixed_count} | ${reworded_count} |"
  for kind in new fixed reworded; do
    if [ -s "$OUT/$kind.txt" ]; then
      echo
      echo "<details><summary>${kind/fixed/gone} errors</summary>"
      echo
      echo '```'
      cat "$OUT/$kind.txt"
      echo '```'
      echo "</details>"
    fi
  done
} >> "$SUMMARY"

if [ "$new_count" -gt 0 ]; then
  echo "New tsc errors with head:"
  cat "$OUT/new.txt"
  echo "::error::${PROJECT_NAME}: ${new_count} new tsc error(s) with the head build of @voxpelli/typed-utils"
  exit 1
fi
