#!/usr/bin/env node
// Lists price pages that need re-checking (older than N days) and expired deals.
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const DIR = 'src/content/posts';
const MAX_AGE = Number(process.env.PRICE_MAX_AGE_DAYS || 14);
const now = Date.now();
const stale = [];
const expired = [];

for (const f of fs.readdirSync(DIR).filter((x) => /\.mdx?$/.test(x))) {
  const { data: d } = matter(fs.readFileSync(path.join(DIR, f), 'utf8'));
  if (d.draft || !['comparison', 'deal', 'buying-guide'].includes(d.type)) continue;
  if (d.type === 'deal' && d.dealExpires && new Date(d.dealExpires).valueOf() < now) {
    expired.push(f);
    continue;
  }
  const age = d.pricesCheckedAt ? Math.floor((now - new Date(d.pricesCheckedAt).valueOf()) / 86400000) : Infinity;
  if (age > MAX_AGE) stale.push(`${f} (checked ${age === Infinity ? 'never' : age + ' days ago'})`);
}

console.log(`# Stale price pages (> ${MAX_AGE} days): ${stale.length}`);
stale.forEach((s) => console.log(`- ${s}`));
console.log(`\n# Expired deals (auto-hidden, noindexed): ${expired.length}`);
expired.forEach((s) => console.log(`- ${s}`));
