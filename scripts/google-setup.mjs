#!/usr/bin/env node
// One command to connect Google to GadgetSorted:  npm run google-setup
// • finds your service account key in Downloads
// • stores it in Cloudflare (admin SEO page) and GitHub (newsroom meetings)
// • checks Search Console + Google Analytics access and finds your GA4 Property ID
// • saves the IDs to the site settings and publishes everything (./ship.sh)
// Safe to run again any time; it tells you exactly what's still missing.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import readline from 'node:readline';
import { spawnSync } from 'node:child_process';

const MEASUREMENT_ID = 'G-0W9XWYWW1D';
const GSC_SITE = 'sc-domain:gadgetsorted.com';
const ok = (s) => console.log(`  \x1b[32m✓\x1b[0m ${s}`);
const bad = (s) => console.log(`  \x1b[31m✗\x1b[0m ${s}`);
const info = (s) => console.log(`    ${s}`);
const todo = [];
const ask = (q) => new Promise((res) => { const rl = readline.createInterface({ input: process.stdin, output: process.stdout }); rl.question(q, (a) => { rl.close(); res(a.trim()); }); });

console.log('\n🔗 Connecting Google to GadgetSorted\n');

// 1. Find the key
const looksLikeKey = (f) => { try { const j = JSON.parse(fs.readFileSync(f, 'utf8')); return j.type === 'service_account' && j.private_key ? j : null; } catch { return null; } };
let keyPath = process.argv[2];
if (!keyPath) {
  const dl = path.join(os.homedir(), 'Downloads');
  const found = fs.existsSync(dl) ? fs.readdirSync(dl).filter((f) => f.endsWith('.json')).map((f) => path.join(dl, f)).filter((f) => looksLikeKey(f)?.client_email?.includes('gadgetsorted')) : [];
  found.sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs);
  keyPath = found[0];
}
const key = keyPath && looksLikeKey(keyPath);
if (!key) {
  bad('Could not find the service account key (.json) in your Downloads folder.');
  info('Run it with the file path instead:  npm run google-setup -- /path/to/key.json');
  process.exit(1);
}
ok(`Key found: ${path.basename(keyPath)} (${key.client_email})`);
const SA = key.client_email, PROJECT = key.project_id;
const ENABLE = `https://console.cloud.google.com/flows/enableapi?apiid=searchconsole.googleapis.com,analyticsdata.googleapis.com,analyticsadmin.googleapis.com&project=${PROJECT}`;

// 2. Store it in Cloudflare + GitHub
const raw = fs.readFileSync(keyPath, 'utf8');
console.log('  Saving to Cloudflare…');
const cf = spawnSync('npx', ['-y', 'wrangler@4', 'secret', 'put', 'GOOGLE_SA_JSON'], { input: JSON.stringify(JSON.parse(raw)), stdio: ['pipe', 'inherit', 'inherit'] });
if (cf.status === 0) ok('Saved to Cloudflare (secret GOOGLE_SA_JSON)');
else { bad('Could not save to Cloudflare (see the message just above).'); info('If it asks you to log in, run: npx wrangler login   then run this again.'); todo.push('Fix the Cloudflare login above and run npm run google-setup again.'); }
const g = spawnSync('gh', ['secret', 'set', 'GSC_SA_JSON'], { input: raw, encoding: 'utf8' });
if (g.status === 0) ok('Saved to GitHub (secret GSC_SA_JSON, used by the newsroom meetings)');
else info('(Skipped GitHub secret: the GitHub CLI isn\'t logged in. Not critical.)');

// 3. Talk to Google
const b64u = (b) => Buffer.from(b).toString('base64url');
async function token() {
  const now = Math.floor(Date.now() / 1000);
  const head = b64u(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = b64u(JSON.stringify({ iss: SA, scope: 'https://www.googleapis.com/auth/webmasters https://www.googleapis.com/auth/analytics.readonly', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 }));
  const sig = crypto.createSign('RSA-SHA256').update(`${head}.${claim}`).sign(key.private_key).toString('base64url');
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: `grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=${head}.${claim}.${sig}` });
  const j = await r.json();
  if (!j.access_token) throw new Error(j.error_description || j.error || 'sign-in failed');
  return j.access_token;
}
let T;
try { T = await token(); ok('Signed in to Google with the key'); }
catch (e) {
  if (/fetch failed|ENOTFOUND|ETIMEDOUT/.test(e.message)) { bad('Could not reach Google. Check your internet connection and run this again.'); process.exit(1); }
  bad(`Google rejected the key: ${e.message}`); info('The key may have been deleted in Google Cloud. Create a new key for the same service account and run this again.'); process.exit(1);
}
async function call(url, body) {
  const r = await fetch(url, { method: body ? 'POST' : 'GET', headers: { Authorization: `Bearer ${T}`, 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(j.error?.message || `HTTP ${r.status}`); e.status = r.status; throw e; }
  return j;
}
const disabled = (e) => /has not been used|is disabled|SERVICE_DISABLED|not been enabled/i.test(e.message);

// Search Console
console.log('\nSearch Console');
try {
  const sites = (await call('https://www.googleapis.com/webmasters/v3/sites')).siteEntry || [];
  const s = sites.find((x) => x.siteUrl === GSC_SITE);
  if (!s) { bad(`No access to ${GSC_SITE} yet.`); todo.push(`Search Console → Settings → Users and permissions → Add user → ${SA} → Permission: Full.`); }
  else if (s.permissionLevel === 'siteRestrictedUser') { ok('Connected (Restricted): reports will work.'); todo.push(`Optional: in Search Console → Settings → Users and permissions, change ${SA} to Full so the "Submit sitemap" button works.`); }
  else ok(`Connected (${s.permissionLevel.replace('site', '').replace('User', '')} access)`);
} catch (e) {
  if (disabled(e)) { bad('The Search Console API is switched off in Google Cloud.'); todo.push(`Turn on the Google APIs (one page, click Enable): ${ENABLE}`); }
  else { bad(`Search Console: ${e.message}`); }
}

// Google Analytics: find the property that owns G-0W9XWYWW1D
console.log('\nGoogle Analytics');
const settingsPath = 'src/data/site-settings.json';
const settings = JSON.parse(fs.readFileSync(settingsPath, 'utf8'));
let propertyId = settings.ga4PropertyId || '';
try {
  const sums = (await call('https://analyticsadmin.googleapis.com/v1beta/accountSummaries?pageSize=200')).accountSummaries || [];
  const props = sums.flatMap((a) => (a.propertySummaries || []).map((p) => ({ id: p.property.split('/')[1], name: p.displayName })));
  if (!props.length) { bad('This key can\'t see any Analytics property yet.'); todo.push(`Google Analytics → Admin (⚙️ bottom left) → Property access management → + → Add users → ${SA} → role: Viewer → Add.`); }
  for (const p of props) {
    const streams = (await call(`https://analyticsadmin.googleapis.com/v1beta/properties/${p.id}/dataStreams`).catch(() => ({}))).dataStreams || [];
    if (streams.some((s) => s.webStreamData?.measurementId === MEASUREMENT_ID)) { propertyId = p.id; ok(`Found your property: ${p.name} (ID ${p.id})`); break; }
  }
  if (props.length && !propertyId) { bad(`Can see Analytics, but not the property that owns ${MEASUREMENT_ID}.`); todo.push(`Add ${SA} as a Viewer on the GadgetSorted property (Admin → Property access management).`); }
} catch (e) {
  if (disabled(e)) { bad('The Google Analytics Admin API is switched off.'); if (!todo.some((t) => t.includes(ENABLE))) todo.push(`Turn on the Google APIs (one page, click Enable): ${ENABLE}`); }
  else bad(`Analytics: ${e.message}`);
  if (!propertyId) {
    const typed = await ask('    Type your GA4 Property ID (Admin → Property details, a number) or press Enter to skip: ');
    if (/^\d{6,12}$/.test(typed)) propertyId = typed;
  }
}
if (propertyId) {
  try {
    await call(`https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`, { dateRanges: [{ startDate: '7daysAgo', endDate: 'today' }], metrics: [{ name: 'activeUsers' }] });
    ok('Reports work (Analytics Data API)');
  } catch (e) {
    if (disabled(e)) { bad('The Google Analytics Data API is switched off.'); if (!todo.some((t) => t.includes(ENABLE))) todo.push(`Turn on the Google APIs (one page, click Enable): ${ENABLE}`); }
    else if (e.status === 403) { bad('No permission to read reports.'); todo.push(`Add ${SA} as a Viewer on the GadgetSorted property (Admin → Property access management).`); }
    else bad(`Analytics reports: ${e.message}`);
  }
}

// 4. Save settings + publish
settings.ga4Id = MEASUREMENT_ID;
settings.gscSite = GSC_SITE;
if (propertyId) settings.ga4PropertyId = propertyId;
fs.writeFileSync(settingsPath, JSON.stringify(settings, null, 2) + '\n');
ok('Site settings updated (Analytics tracking on every page)');

console.log('\nPublishing…');
const ship = spawnSync('./ship.sh', ['Connect Google Analytics + Search Console'], { stdio: 'inherit' });
if (ship.status !== 0) todo.push('Publishing failed: scroll up for the error, fix it, then run npm run google-setup again.');

// 5. Summary
console.log('');
if (todo.length) {
  console.log('\x1b[33mAlmost there. Do these, then run  npm run google-setup  again:\x1b[0m');
  [...new Set(todo)].forEach((t, i) => console.log(`  ${i + 1}. ${t}`));
} else {
  console.log('\x1b[32m🎉 All connected.\x1b[0m Open https://gadgetsorted.com/newsroom/seo/ in about 2 minutes.');
  console.log('   (New sites show little data at first: Search Console lags about 2 days.)');
}
if (todo.length === 0 || !todo.some((t) => t.includes('Cloudflare'))) {
  const del = await ask(`\nThe key is now stored safely in Cloudflare${g.status === 0 ? ' and GitHub' : ''}. Delete ${path.basename(keyPath)} from Downloads? (y/N) `);
  if (/^y/i.test(del)) { fs.rmSync(keyPath); ok('Key file deleted.'); }
}
console.log('');
