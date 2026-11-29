#!/usr/bin/env node
// Pulls Google Search Console data and writes newsroom/data/gsc-latest.json + gsc-summary.md for the agents.
// Env: GSC_SA_JSON (service account JSON string), GSC_SITE (e.g. "sc-domain:example.com")
import fs from 'node:fs';
import { google } from 'googleapis';

const { GSC_SA_JSON, GSC_SITE } = process.env;
if (!GSC_SA_JSON || !GSC_SITE) {
  console.log('GSC_SA_JSON / GSC_SITE not set: skipping Search Console report.');
  process.exit(0);
}

const auth = new google.auth.GoogleAuth({
  credentials: JSON.parse(GSC_SA_JSON),
  scopes: ['https://www.googleapis.com/auth/webmasters.readonly'],
});
const sc = google.searchconsole({ version: 'v1', auth });

const iso = (d) => d.toISOString().slice(0, 10);
const daysAgo = (n) => new Date(Date.now() - n * 86400000);
// GSC data lags ~2–3 days
const cur = { startDate: iso(daysAgo(30)), endDate: iso(daysAgo(3)) };
const prev = { startDate: iso(daysAgo(58)), endDate: iso(daysAgo(31)) };

async function q(range, dimensions, rowLimit = 500) {
  const res = await sc.searchanalytics.query({ siteUrl: GSC_SITE, requestBody: { ...range, dimensions, rowLimit } });
  return res.data.rows ?? [];
}

const [queries, pages, pagesPrev, countries, totals] = await Promise.all([
  q(cur, ['query', 'page']),
  q(cur, ['page']),
  q(prev, ['page']),
  q(cur, ['country'], 10),
  q(cur, []),
]);

fs.mkdirSync('newsroom/data', { recursive: true });
fs.writeFileSync('newsroom/data/gsc-latest.json', JSON.stringify({ range: cur, queries, pages, pagesPrev, countries, totals }, null, 1));

const t = totals[0] ?? { clicks: 0, impressions: 0, ctr: 0, position: 0 };
const pct = (x) => (x * 100).toFixed(1) + '%';
const quickWins = queries
  .filter((r) => r.position >= 4.5 && r.position <= 20 && r.impressions >= 20 && r.ctr < 0.03)
  .sort((a, b) => b.impressions - a.impressions)
  .slice(0, 25);
const prevMap = new Map(pagesPrev.map((r) => [r.keys[0], r]));
const movers = pages
  .map((r) => ({ page: r.keys[0], clicks: r.clicks, delta: r.clicks - (prevMap.get(r.keys[0])?.clicks ?? 0) }))
  .sort((a, b) => a.delta - b.delta);
const path = (u) => u.replace(/^https?:\/\/[^/]+/, '');

let md = `# Search Console summary\n_${cur.startDate} → ${cur.endDate} (vs previous 28 days)_\n\n`;
md += `**Clicks** ${t.clicks} · **Impressions** ${t.impressions} · **CTR** ${pct(t.ctr)} · **Avg position** ${t.position.toFixed(1)}\n\n`;
md += `## Countries\n${countries.map((r) => `- ${r.keys[0]}: ${r.clicks} clicks / ${r.impressions} impr`).join('\n')}\n\n`;
md += `## Top pages\n| Page | Clicks | Impr | CTR | Pos |\n|---|---|---|---|---|\n`;
md += pages.slice(0, 20).map((r) => `| ${path(r.keys[0])} | ${r.clicks} | ${r.impressions} | ${pct(r.ctr)} | ${r.position.toFixed(1)} |`).join('\n');
md += `\n\n## Quick wins (pos 5–20, low CTR)\n| Query | Page | Impr | CTR | Pos |\n|---|---|---|---|---|\n`;
md += quickWins.map((r) => `| ${r.keys[0]} | ${path(r.keys[1])} | ${r.impressions} | ${pct(r.ctr)} | ${r.position.toFixed(1)} |`).join('\n') || '| none yet | | | | |';
md += `\n\n## Biggest decliners\n${movers.filter((m) => m.delta < 0).slice(0, 10).map((m) => `- ${path(m.page)}: ${m.delta} clicks`).join('\n') || '- none'}\n`;
md += `\n## Biggest gainers\n${movers.filter((m) => m.delta > 0).slice(-10).reverse().map((m) => `- ${path(m.page)}: +${m.delta} clicks`).join('\n') || '- none'}\n`;

fs.writeFileSync('newsroom/data/gsc-summary.md', md);
console.log(md);
