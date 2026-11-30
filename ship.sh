#!/usr/bin/env bash
# Publish changes from this Mac:  ./ship.sh "what changed"
# Pulls the latest (including merged AI articles), checks, builds, commits and pushes.
# Cloudflare then deploys automatically about a minute later.
set -euo pipefail
cd "$(dirname "$0")"
MSG="${1:-Update site}"
git pull --rebase --autostash origin main
npm install --silent
npm run check:content
npm run build
git add -A
git diff --cached --quiet || git commit -m "$MSG"
if [ -z "$(git log origin/main..HEAD --oneline)" ]; then echo "Nothing to publish."; exit 0; fi
git push origin main
echo "✅ Pushed. Live at https://gadgetsorted.com in about a minute."
