#!/usr/bin/env node
// Editorial lint for every article. Exit 1 on errors so agents must fix them.
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const DIR = 'src/content/posts';
const BANNED = [
  "in today's fast-paced world", 'delve', 'unlock the', 'game-changer', 'game changer', 'look no further',
  "it's important to note", 'elevate your', 'seamless', 'navigate the world', 'in this article, we will',
  'in conclusion', 'ever-evolving', 'tapestry', 'whether you\'re a', 'in our testing', 'we tested',
];
const AU_US_SPELLING = { au: [/\bcolor\b/i, /\borganize\b/i, /\bcenter\b(?! ?\w*(?:Centre Com))/i], us: [/\bcolour\b/i, /\borganise\b/i, /\bcentre\b/i] };
const MIN_WORDS = { news: 250, review: 1000, 'fix-guide': 500, comparison: 600, 'buying-guide': 900, explainer: 500, deal: 200, feature: 1200 };

const errors = [];
const warns = [];
const keywords = new Map();
const today = new Date();
today.setHours(0, 0, 0, 0);

const files = fs.readdirSync(DIR).filter((f) => /\.mdx?$/.test(f));
for (const f of files) {
  const file = path.join(DIR, f);
  const raw = fs.readFileSync(file, 'utf8');
  const { data: d, content } = matter(raw);
  const err = (m) => errors.push(`${f}: ${m}`);
  const warn = (m) => warns.push(`${f}: ${m}`);
  if (d.draft) continue;

  if (!/^[a-z0-9]+(-[a-z0-9]+)*\.mdx?$/.test(f)) err('slug must be lowercase kebab-case');
  if (/TEMPLATE|example\.com|lorem ipsum|TODO/i.test(raw)) err('contains template/placeholder text (TEMPLATE, example.com, TODO)');
  if (!d.title || d.title.length > 70) err(`title missing or > 70 chars (${d.title?.length ?? 0})`);
  if (!d.description || d.description.length < 70 || d.description.length > 160) err(`description must be 70–160 chars (${d.description?.length ?? 0})`);
  if (!d.targetKeyword) warn('no targetKeyword');
  else {
    const k = d.targetKeyword.toLowerCase().trim();
    if (keywords.has(k)) err(`targetKeyword "${k}" already used by ${keywords.get(k)} (cannibalisation)`);
    keywords.set(k, f);
  }

  const words = content.replace(/```[\s\S]*?```/g, '').split(/\s+/).filter(Boolean).length;
  if (MIN_WORDS[d.type] && words < MIN_WORDS[d.type]) err(`only ${words} words; ${d.type} needs ${MIN_WORDS[d.type]}+`);

  const lower = content.toLowerCase();
  for (const b of BANNED) if (lower.includes(b)) err(`banned phrase: "${b}"`);
  if (d.region === 'au' || d.region === 'us') {
    for (const re of AU_US_SPELLING[d.region]) if (re.test(content)) warn(`spelling looks wrong for region ${d.region}: ${re}`);
  }

  if (!Array.isArray(d.sources) || d.sources.length === 0) err('no sources listed');
  const internal = (content.match(/\]\(\/[a-z0-9-]+\/[a-z0-9-]+\/\)/g) || []).length;
  if (files.length > 5 && internal < 2) warn(`only ${internal} internal links (aim for 2+)`);

  if (['comparison', 'deal', 'buying-guide'].includes(d.type)) {
    if (!d.products?.length) err('needs products with prices');
    if (!d.pricesCheckedAt) err('missing pricesCheckedAt');
    for (const p of d.products || []) {
      for (const pr of p.prices || []) {
        if (!/^https:\/\//.test(pr.url || '')) err(`${p.name}: price URL must be https`);
        if (d.region !== 'both' && pr.region !== d.region) err(`${p.name}: ${pr.region} price on a ${d.region} article`);
      }
    }
  }
  if (d.type === 'deal' && !d.dealExpires) err('deal needs dealExpires');
  if (!d.heroImage) err('no heroImage: every article needs a credited photo (see CLAUDE.md image rules)');
  if (d.heroImage) {
    if (!d.heroSource) err('heroImage needs heroSource (own | unsplash | press)');
    if (d.heroSource !== 'own' && !d.heroCredit) err('heroImage needs heroCredit');
    if (d.heroSource !== 'own' && !d.heroCreditUrl) err('heroImage needs heroCreditUrl (source page)');
    if (!d.heroAlt) err('heroImage needs heroAlt (describe the image for accessibility)');
    if (/^https?:/.test(d.heroImage) && !/images\.unsplash\.com/.test(d.heroImage)) err('external heroImage only allowed from images.unsplash.com; download press images with npm run press-image');
    if (d.heroImage.startsWith('/') && !fs.existsSync('public' + d.heroImage)) err(`heroImage file missing: public${d.heroImage}`);
  }
  if (d.type === 'fix-guide' && !d.difficulty) warn('fix guide has no difficulty');
  if (d.type === 'review') {
    if (typeof d.score !== 'number') err('review needs a score (0–10)');
    if (!d.verdict) err('review needs a verdict');
    if (!(d.goodStuff?.length && d.badStuff?.length)) err('review needs goodStuff and badStuff');
  }
  if (new Date(d.pubDate) > new Date(Date.now() + 86400000)) err('pubDate is in the future');
}

for (const w of warns) console.log(`⚠️  ${w}`);
for (const e of errors) console.log(`❌ ${e}`);
console.log(`\nChecked ${files.length} files: ${errors.length} errors, ${warns.length} warnings.`);
process.exit(errors.length ? 1 : 0);
