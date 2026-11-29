#!/usr/bin/env node
// Agents post a one-line spoken update to the live Newsroom feed:  npm run say -- "Found 3 strong topics…"
// (The live-feed hook picks this up; this script just echoes it into the log.)
console.log('🗣  ' + process.argv.slice(2).join(' '));
