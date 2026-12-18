#!/bin/sh
set -eu

root=$(CDPATH= cd -P "$(dirname "$0")/.." && pwd)
workdir=$(pwd -P)
failed_logs=

for book in books/linear-algebra books/maths-analysis; do
  case "$workdir/" in
    "$root/$book/"*) ;;
    *)
      changes=$(git -C "$root" status --porcelain --untracked-files=normal -- \
        "$book" Makefile mk/book.mk scripts/with-book-lock.py)
      [ -n "$changes" ] || continue
      ;;
  esac

  log="$book/build/codex-stop-check.log"
  mkdir -p "$root/$book/build"
  output=$(mktemp "$root/$book/build/.codex-stop-check.XXXXXX")
  if ! make -C "$root/$book" check >"$output" 2>&1; then
    failed_logs="$failed_logs $log"
  fi
  mv -f "$output" "$root/$log"
done

if [ -n "$failed_logs" ]; then
  printf '{"systemMessage":"Book validation failed. See%s."}\n' "$failed_logs"
else
  printf '{}\n'
fi
