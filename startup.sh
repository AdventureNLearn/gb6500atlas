#!/bin/sh
set -eu
ROOT="$(CDPATH= cd -- "$(dirname "$0")" && pwd)"
cd "$ROOT"
node scripts/preview.mjs stop || true
if curl -sf -o /dev/null --max-time 2 http://127.0.0.1:8080/; then
  exit 0
fi
if [ -n "${TMPDIR:-}" ]; then
  LOG="$TMPDIR/app-startup.log"
else
  LOG="$(mktemp)"
fi
npm run dev >>"$LOG" 2>&1 &
