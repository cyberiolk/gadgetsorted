#!/usr/bin/env bash
# Fill the site with its launch articles. The newsroom plans them, then writes them in batches,
# with each run starting the next automatically until the plan is done.
#   npm run launch              # 50 articles, 5 per run
#   npm run launch -- 50 4      # target, batch size
#   npm run launch:stop         # pause everything (scheduled meetings too)
#   npm run launch:resume       # unpause
set -euo pipefail
TARGET="${1:-50}"; BATCH="${2:-5}"
cd "$(dirname "$0")/.."
command -v gh >/dev/null || { echo "Install GitHub CLI first: brew install gh && gh auth login"; exit 1; }
gh variable set NEWSROOM_PAUSED --body false >/dev/null 2>&1 || true
gh workflow run newsroom.yml --ref main -f playbook=launch-batch -f batch_size="$BATCH" -f target="$TARGET"
echo "Launch started: $TARGET articles, $BATCH per run."
echo "Watch it live at https://gadgetsorted.com/newsroom  (or: gh run watch)"
echo "Pause any time with: npm run launch:stop"
