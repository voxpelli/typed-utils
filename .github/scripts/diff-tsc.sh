#!/usr/bin/env bash
# Checks whether a change to @voxpelli/typed-utils adds `tsc` errors to a
# dependent project: type checks the project with a "base" build (what the
# change is compared against) and a "head" build (the change), and fails only
# if head has more errors than base.
#
# Everything that isn't caused by the change only results in a warning, so the
# check never fails because of a dependent's own state: errors that already
# exist with base, or a base build that can't be installed.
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

skip () {
  echo "::warning::${PROJECT_NAME}: $1, skipping"
  echo "### :warning: ${PROJECT_NAME}: skipped, $1" >> "$SUMMARY"
  exit 0
}

if [ ! -x node_modules/.bin/tsc ]; then
  skip "no local TypeScript"
fi

# Installs a build and counts the tsc errors it results in
check () {
  local label="$1" tgz="$2"

  if ! npm install --no-save --ignore-scripts --no-audit --no-fund --force "$tgz" > "$OUT/install-$label.log" 2>&1; then
    cat "$OUT/install-$label.log"
    return 1
  fi

  echo "${label}: @voxpelli/typed-utils@$(node -p "require('./node_modules/@voxpelli/typed-utils/package.json').version")"

  node_modules/.bin/tsc -p . --noEmit --pretty false > "$OUT/tsc-$label.raw" 2>&1
  grep 'error TS' "$OUT/tsc-$label.raw" | sed "s#${PWD}/##g" > "$OUT/tsc-$label.txt" || true
}

check base "$BASE_TGZ" || skip "the base build of @voxpelli/typed-utils could not be installed"

if ! check head "$HEAD_TGZ"; then
  echo "::error::${PROJECT_NAME}: the head build of @voxpelli/typed-utils could not be installed"
  echo "### :x: ${PROJECT_NAME}: the head build could not be installed" >> "$SUMMARY"
  exit 1
fi

base_count=$(wc -l < "$OUT/tsc-base.txt")
head_count=$(wc -l < "$OUT/tsc-head.txt")

echo "tsc errors: ${base_count} with base, ${head_count} with head"

if [ "$head_count" -gt "$base_count" ]; then
  status=":x: ${PROJECT_NAME}: $((head_count - base_count)) more \`tsc\` error(s) with head"
elif [ "$base_count" -gt 0 ]; then
  status=":warning: ${PROJECT_NAME}: no added \`tsc\` errors, but ${base_count} already with base"
  echo "::warning::${PROJECT_NAME}: ${base_count} tsc error(s) already with the base build, unrelated to this change"
else
  status=":white_check_mark: ${PROJECT_NAME}: no \`tsc\` errors"
fi

{
  echo "### ${status}"
  echo
  echo "| \`tsc\` errors | base | head |"
  echo "|---|---:|---:|"
  echo "| count | ${base_count} | ${head_count} |"
  for label in head base; do
    if [ -s "$OUT/tsc-$label.txt" ]; then
      echo
      echo "<details><summary>Errors with ${label}</summary>"
      echo
      echo '```'
      cat "$OUT/tsc-$label.txt"
      echo '```'
      echo "</details>"
    fi
  done
} >> "$SUMMARY"

if [ "$head_count" -gt "$base_count" ]; then
  echo "Errors with head:"
  cat "$OUT/tsc-head.txt"
  echo "::error::${PROJECT_NAME}: $((head_count - base_count)) more tsc error(s) with the head build of @voxpelli/typed-utils than with base"
  exit 1
fi
