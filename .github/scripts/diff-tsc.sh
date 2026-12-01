#!/usr/bin/env bash
# Checks whether a change to @voxpelli/typed-utils adds `tsc` errors to a
# dependent project: type checks the project with a "base" build (what the
# change is compared against) and a "head" build (the change), and fails only
# if head has more errors than base, or has an error at a location where base
# had none. The latter catches a new error that's hidden in the count because
# the change also fixes an old one. Errors are matched on location and error
# code, not on the message, as messages quote types from this package. The
# dependent's code is the same in both runs, so locations can't shift.
#
# It also fails if tsc crashes, runs out of memory or times out with head but
# not with base, as the count can't be trusted then.
#
# Everything that isn't caused by the change only results in a warning, so the
# check never fails because of a dependent's own state: errors that already
# exist with base, a base build that can't be installed, or tsc failing with
# base.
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

  # Same version number in both builds, so assert the files really are this build's
  mkdir "$OUT/pkg-$label" && tar xzf "$tgz" -C "$OUT/pkg-$label"
  if ! diff -rq -x node_modules "$OUT/pkg-$label/package" node_modules/@voxpelli/typed-utils; then
    echo "node_modules/@voxpelli/typed-utils doesn't match ${tgz}"
    return 1
  fi

  echo "${label}: @voxpelli/typed-utils@$(node -p "require('./node_modules/@voxpelli/typed-utils/package.json').version")"

  : > "$OUT/tsc-$label.all"
  run_tsc "$label" -p . || return 2
  # A project that publishes type declarations also gets declaration errors
  # (eg. TS2742: an inferred type that can't be named) from types it uses
  if [ -f declaration.tsconfig.json ]; then
    run_tsc "$label" -p declaration.tsconfig.json --emitDeclarationOnly false || return 2
  fi
  sort -u "$OUT/tsc-$label.all" > "$OUT/tsc-$label.txt"
}

run_tsc () {
  local label="$1" status=0
  shift
  timeout 5m node_modules/.bin/tsc "$@" --noEmit --pretty false > "$OUT/tsc-$label.raw" 2>&1 || status=$?

  # tsc exits 0 without errors and 1 or 2 with them: anything else, or a
  # non-zero exit without any errors, means it crashed, ran out of memory or
  # timed out, and its error count can't be trusted
  if [ "$status" -gt 2 ] || { [ "$status" -ne 0 ] && ! grep -q 'error TS' "$OUT/tsc-$label.raw"; }; then
    tail -n 20 "$OUT/tsc-$label.raw"
    echo "tsc $* exited with ${status} with ${label}"
    return 1
  fi

  grep 'error TS' "$OUT/tsc-$label.raw" | sed "s#${PWD}/##g" >> "$OUT/tsc-$label.all" || true
}

check base "$BASE_TGZ"
case $? in
  0) ;;
  1) skip "the base build of @voxpelli/typed-utils could not be installed" ;;
  *) skip "tsc failed without reporting errors with the base build" ;;
esac

check head "$HEAD_TGZ"
case $? in
  0) ;;
  1)
    echo "::error::${PROJECT_NAME}: the head build of @voxpelli/typed-utils could not be installed"
    echo "### :x: ${PROJECT_NAME}: the head build could not be installed" >> "$SUMMARY"
    exit 1
    ;;
  *)
    echo "::error::${PROJECT_NAME}: tsc crashed, ran out of memory or timed out with the head build of @voxpelli/typed-utils, but not with base"
    echo "### :x: ${PROJECT_NAME}: tsc failed without reporting errors with head, but not with base" >> "$SUMMARY"
    exit 1
    ;;
esac

base_count=$(wc -l < "$OUT/tsc-base.txt")
head_count=$(wc -l < "$OUT/tsc-head.txt")

# "file(line,col): error TS1234: message" -> "file(line,col): error TS1234"
error_keys () {
  sed -E 's/^(.*: )?(error TS[0-9]+):.*$/\1\2/' "$1" | sort -u
}
error_keys "$OUT/tsc-base.txt" > "$OUT/keys-base.txt"
error_keys "$OUT/tsc-head.txt" > "$OUT/keys-head.txt"
comm -13 "$OUT/keys-base.txt" "$OUT/keys-head.txt" > "$OUT/keys-new.txt"
new_count=$(wc -l < "$OUT/keys-new.txt")

echo "tsc errors: ${base_count} with base, ${head_count} with head, ${new_count} at new locations"

failed=false
if [ "$head_count" -gt "$base_count" ] || [ "$new_count" -gt 0 ]; then
  failed=true
fi

if [ "$head_count" -gt "$base_count" ]; then
  status=":x: ${PROJECT_NAME}: $((head_count - base_count)) more \`tsc\` error(s) with head"
elif [ "$new_count" -gt 0 ]; then
  status=":x: ${PROJECT_NAME}: ${new_count} \`tsc\` error(s) at new locations with head"
elif [ "$base_count" -gt 0 ]; then
  status=":warning: ${PROJECT_NAME}: no added \`tsc\` errors, but ${base_count} already with base"
  echo "::warning::${PROJECT_NAME}: ${base_count} tsc error(s) already with the base build, unrelated to this change"
else
  status=":white_check_mark: ${PROJECT_NAME}: no \`tsc\` errors"
fi

{
  echo "### ${status}"
  echo
  echo "| \`tsc\` errors | base | head | at new locations |"
  echo "|---|---:|---:|---:|"
  echo "| count | ${base_count} | ${head_count} | ${new_count} |"
  if [ -s "$OUT/keys-new.txt" ]; then
    echo
    echo "<details open><summary>Errors at new locations with head</summary>"
    echo
    echo '```'
    cat "$OUT/keys-new.txt"
    echo '```'
    echo "</details>"
  fi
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

if [ "$failed" = true ]; then
  echo "Errors with head:"
  cat "$OUT/tsc-head.txt"
  if [ "$head_count" -gt "$base_count" ]; then
    echo "::error::${PROJECT_NAME}: $((head_count - base_count)) more tsc error(s) with the head build of @voxpelli/typed-utils than with base"
  fi
  if [ "$new_count" -gt 0 ]; then
    echo "::error::${PROJECT_NAME}: ${new_count} tsc error(s) at locations where the base build of @voxpelli/typed-utils had none"
  fi
  exit 1
fi
