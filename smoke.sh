#!/bin/sh
set -eu
cd "$(dirname "$0")"
profile=$(mktemp -d)
trap 'rm -rf "$profile"' EXIT
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --disable-background-networking --no-first-run --disable-sync --user-data-dir="$profile" --dump-dom "file://$PWD/index.html#test" > "$profile/result"
grep '<main aria-live' "$profile/result" | grep -oE '<strong>[^<]+'
grep -q "<title>Prueba OK</title>" "$profile/result" && echo "Interacción OK" || exit 1
