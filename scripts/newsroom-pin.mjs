#!/usr/bin/env node
// Creates the encrypted values for your 8-digit Newsroom code.
//   npm run newsroom-pin
// Paste the two printed values into Cloudflare → Pages project → Settings → Variables and Secrets
// as type "Secret" (for both Production and Preview). Your actual code is never stored anywhere.
import crypto from 'node:crypto';
import readline from 'node:readline';

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.stdoutMuted = false;
rl._writeToOutput = function (s) { rl.output.write(rl.stdoutMuted ? (s.includes('\n') ? '\n' : '•') : s); };
const ask = (q) => new Promise((res) => { rl.stdoutMuted = false; rl.output.write(q); rl.stdoutMuted = true; rl.question('', (a) => res(a.trim())); });

const pin = await ask('Choose an 8-digit code: ');
const again = await ask('Type it again: ');
rl.close();
if (!/^\d{8}$/.test(pin)) { console.log('\n✗ The code must be exactly 8 digits.'); process.exit(1); }
if (pin !== again) { console.log('\n✗ The codes did not match.'); process.exit(1); }
const weak = /^(\d)\1{7}$/.test(pin) || '0123456789012345678'.includes(pin) || '9876543210987654321'.includes(pin);
if (weak) { console.log('\n✗ That code is too easy to guess. Pick something less obvious.'); process.exit(1); }

const iterations = 100000;
const salt = crypto.randomBytes(16);
const hash = crypto.pbkdf2Sync(pin, salt, iterations, 32, 'sha256');
const b64url = (b) => b.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
console.log(`\n✓ Done. Add these two SECRETS in Cloudflare (Production AND Preview):\n
NEWSROOM_PIN_HASH = pbkdf2$${iterations}$${b64url(salt)}$${b64url(hash)}
NEWSROOM_SECRET   = ${b64url(crypto.randomBytes(32))}
`);
