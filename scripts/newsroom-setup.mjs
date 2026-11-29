#!/usr/bin/env node
// One-command setup for the private Newsroom on Cloudflare.
//   npm run newsroom-setup
// 1. Asks for your 8-digit code (hidden) and stores only an encrypted fingerprint of it in Cloudflare.
// 2. Creates a random session secret.
// 3. Optionally stores your GitHub token for approvals.
// Uses Wrangler (Cloudflare's CLI). The first time, it opens your browser to log in to Cloudflare.
import crypto from 'node:crypto';
import readline from 'node:readline';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl._writeToOutput = function (s) { rl.output.write(rl.muted ? (s.includes('\n') ? '\n' : '•') : s); };
const ask = (q, hidden = false) => new Promise((res) => { rl.muted = false; rl.output.write(q); rl.muted = hidden; rl.question('', (a) => { rl.muted = false; res(a.trim()); }); });
const run = (args, input) => spawnSync('npx', ['-y', 'wrangler@4', ...args], { input, stdio: input ? ['pipe', 'inherit', 'inherit'] : 'inherit' });

console.log('\n🔐 GadgetSorted Newsroom setup\n');

// Cloudflare login
const who = spawnSync('npx', ['-y', 'wrangler@4', 'whoami'], { encoding: 'utf8' });
if (!/associated with the email|You are logged in/i.test((who.stdout || '') + (who.stderr || ''))) {
  console.log('Opening your browser to log in to Cloudflare…');
  const l = run(['login']);
  if (l.status !== 0) { console.log('✗ Cloudflare login failed.'); process.exit(1); }
}

// PIN (press Enter to keep your existing code when re-running)
const pin = await ask('Choose your 8-digit code (or press Enter to keep the current one): ', true);
const keepPin = pin === '';
const again = keepPin ? '' : await ask('Type it again: ', true);
if (!keepPin && !/^\d{8}$/.test(pin)) { console.log('✗ The code must be exactly 8 digits.'); process.exit(1); }
if (!keepPin && pin !== again) { console.log('✗ The codes did not match.'); process.exit(1); }
if (!keepPin && (/^(\d)\1{7}$/.test(pin) || '01234567890123456789'.includes(pin) || '98765432109876543210'.includes(pin))) {
  console.log('✗ That code is too easy to guess.'); process.exit(1);
}
const b64url = (b) => b.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const salt = crypto.randomBytes(16);
const hash = keepPin ? null : `pbkdf2$100000$${b64url(salt)}$${b64url(crypto.pbkdf2Sync(pin, salt, 100000, 32, 'sha256'))}`;
const secret = b64url(crypto.randomBytes(32));
const feedKey = b64url(crypto.randomBytes(32));

// GitHub token (optional)
console.log('\nGitHub fine-grained token for approvals + Run button.');
console.log('Permissions on gadgetsorted: Contents, Pull requests, Actions, Variables = Read and write.');
const token = await ask('GitHub token (or press Enter to skip for now): ', true);
rl.close();

// Live feed database (Cloudflare D1)
const cfg = fs.readFileSync('wrangler.jsonc', 'utf8');
if (!cfg.includes('d1_databases')) {
  console.log('\n→ Creating the live-feed database…');
  const c = spawnSync('npx', ['-y', 'wrangler@4', 'd1', 'create', 'gadgetsorted-newsroom'], { encoding: 'utf8' });
  let id = ((c.stdout || '') + (c.stderr || '')).match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)?.[0];
  if (!id) {
    const l = spawnSync('npx', ['-y', 'wrangler@4', 'd1', 'list', '--json'], { encoding: 'utf8' });
    try { id = JSON.parse(l.stdout).find((d) => d.name === 'gadgetsorted-newsroom')?.uuid; } catch {}
  }
  if (!id) { console.log('✗ Could not create the database. Output:\n' + c.stdout + c.stderr); process.exit(1); }
  fs.writeFileSync('wrangler.jsonc', cfg.replace('  "keep_vars": true,', `  "d1_databases": [{ "binding": "DB", "database_name": "gadgetsorted-newsroom", "database_id": "${id}" }],\n  "keep_vars": true,`));
  console.log('✓ Database ready (added to wrangler.jsonc)');
}

const secrets = [['NEWSROOM_SECRET', secret], ['NEWSROOM_FEED_KEY', feedKey]];
if (hash) secrets.unshift(['NEWSROOM_PIN_HASH', hash]);
if (token) secrets.push(['GITHUB_TOKEN', token]);
for (const [name, value] of secrets) {
  console.log(`\n→ Saving ${name} to Cloudflare…`);
  const r = run(['secret', 'put', name], value);
  if (r.status !== 0) { console.log(`✗ Could not save ${name}. Check the Worker name in wrangler.jsonc matches your Cloudflare Worker.`); process.exit(1); }
}
// Same feed key + auto-publish switch on GitHub
console.log('\n→ Saving the live-feed key to GitHub…');
spawnSync('gh', ['secret', 'set', 'NEWSROOM_FEED_KEY'], { input: feedKey, stdio: ['pipe', 'inherit', 'inherit'] });
const hasAuto = spawnSync('gh', ['variable', 'get', 'AUTO_PUBLISH'], { encoding: 'utf8' });
if (hasAuto.status !== 0) {
  spawnSync('gh', ['variable', 'set', 'AUTO_PUBLISH', '--body', 'true'], { stdio: 'inherit' });
  console.log('✓ Auto-publish switched ON (change it any time on the dashboard)');
}
console.log('\nNow publish so the database link goes live:  ./ship.sh "Live newsroom"');
console.log(`\n✅ Done. Open https://gadgetsorted.com/newsroom/ and enter your code.${token ? '' : '\n   (Approvals need the GitHub token: run this again later and paste it.)'}\n`);
