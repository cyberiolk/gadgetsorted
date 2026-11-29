#!/usr/bin/env bash
# Pull the latest from GitHub (e.g. articles you merged from the AI newsroom).  ./sync.sh
set -euo pipefail
cd "$(dirname "$0")"
git pull --rebase --autostash origin main
npm install --silent
echo "✅ Up to date."
