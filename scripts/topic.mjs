#!/usr/bin/env node
// Topic board for the live Newsroom (picked up by the live-feed hook).
//   npm run topic -- pitch "Title" "How To" "why now / evidence"
//   npm run topic -- back "Title" "reason"        (support)
//   npm run topic -- oppose "Title" "reason"      (push back)
//   npm run topic -- decide "Title" go|kill "reason"
console.log('📌 ' + process.argv.slice(2).join(' | '));
