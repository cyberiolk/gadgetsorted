#!/usr/bin/env bash
# Run a newsroom meeting on any Linux/Mac box with Claude Code installed and logged in
# (an alternative to GitHub Actions). Usage: scripts/run-meeting.sh morning-meeting|evening-meeting|weekly-review
set -euo pipefail
cd "$(dirname "$0")/.."
PLAYBOOK="${1:-morning-meeting}"
git fetch origin && git checkout -B newsroom/drafts origin/newsroom/drafts 2>/dev/null || git checkout -B newsroom/drafts origin/main
git merge --no-edit origin/main
npm ci --silent
npm run gsc || true
claude -p "Read newsroom/playbooks/${PLAYBOOK}.md and run it exactly, as Max the Editor-in-Chief. Do not run git commands." \
  --max-turns 120 \
  --allowedTools "Read,Write,Edit,Glob,Grep,WebSearch,WebFetch,Agent,Task,TodoWrite,Bash(npm run:*),Bash(date:*),Bash(ls:*)"
npm run check:content && npm run build
git add -A src/content newsroom public/images
git diff --cached --quiet || { git commit -m "Newsroom: ${PLAYBOOK} $(date +%F)"; git push -u origin newsroom/drafts; }
