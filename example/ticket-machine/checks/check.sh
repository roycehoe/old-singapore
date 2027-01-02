#!/bin/bash
# check.sh [WIDTH] : plays index.html in a headless browser and prints each check. 728 is the wide layout, 360 a phone.
# BREAK='js' runs first, to prove a check can fail. CHROME is the browser to use, if it is not found by itself.
set -euo pipefail
cd "$(dirname "$0")"
work=$(mktemp -d); trap 'rm -rf "$work"' EXIT
chrome=${CHROME:-$(ls -d ~/.cache/ms-playwright/chromium_headless_shell-*/*/chrome-headless-shell 2>/dev/null | tail -1)}
[ -n "$chrome" ] || { echo "Set CHROME to a chrome-headless-shell program"; exit 1; }
python3 - "$work/page.html" "${BREAK:-}" <<'PY'
import sys
page = open('../index.html').read()
end = page.rindex('</script>')
checks = open('checks.js').read().replace('BREAK_HERE', sys.argv[2]).replace('TEST_SHOP', open('test-shop.js').read())
open(sys.argv[1], 'w').write(page[:end] + checks + page[end:])
PY
result=$("$chrome" --headless --no-sandbox --user-data-dir="$work/profile" --window-size="${1:-728}",800 --virtual-time-budget=60000 --dump-dom "file://$work/page.html" 2>/dev/null | grep -oE "(pass|FAIL) .*")
echo "$result"
! grep -q "^FAIL" <<<"$result"
