// Time-based one-time passwords (RFC 6238): Google Authenticator, Microsoft Authenticator, Authy, 1Password…
// SHA-1, 6 digits, 30-second steps. Same scheme as the TimesTamil admin, rewritten for Workers (Web Crypto).
import { sha256hex } from '../../lib/newsroom-server.js';

const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
export function base32Encode(bytes) {
  let bits = 0, value = 0, out = '';
  for (const b of bytes) {
    value = (value << 8) | b; bits += 8;
    while (bits >= 5) { out += B32[(value >>> (bits - 5)) & 31]; bits -= 5; }
  }
  if (bits > 0) out += B32[(value << (5 - bits)) & 31];
  return out;
}
export function base32Decode(s) {
  const clean = String(s).toUpperCase().replace(/[^A-Z2-7]/g, '');
  let bits = 0, value = 0; const out = [];
  for (const ch of clean) {
    value = (value << 5) | B32.indexOf(ch); bits += 5;
    if (bits >= 8) { out.push((value >>> (bits - 8)) & 255); bits -= 8; }
  }
  return new Uint8Array(out);
}
export const newSecret = () => base32Encode(crypto.getRandomValues(new Uint8Array(20)));

export async function hotp(keyBytes, counter, digits = 6) {
  const msg = new ArrayBuffer(8);
  new DataView(msg).setBigUint64(0, BigInt(counter));
  const key = await crypto.subtle.importKey('raw', keyBytes, { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']);
  const h = new Uint8Array(await crypto.subtle.sign('HMAC', key, msg));
  const o = h[h.length - 1] & 15;
  const num = (((h[o] & 0x7f) << 24) | (h[o + 1] << 16) | (h[o + 2] << 8) | h[o + 3]) % 10 ** digits;
  return String(num).padStart(digits, '0');
}
export const stepNow = (ms = Date.now()) => Math.floor(ms / 30000);

/** Returns the matching time step (store it so the code can't be reused) or null. Allows ±30 s clock drift. */
export async function verifyTotp(secret, code, lastStep = 0, ms = Date.now()) {
  const c = String(code || '').replace(/\s/g, '');
  if (!/^\d{6}$/.test(c)) return null;
  const key = base32Decode(secret);
  const now = stepNow(ms);
  for (const step of [now, now - 1, now + 1]) {
    if (step <= lastStep) continue;
    if ((await hotp(key, step)) === c) return step;
  }
  return null;
}
export const otpauthUrl = (secret, account, issuer) =>
  `otpauth://totp/${encodeURIComponent(`${issuer}:${account}`)}?secret=${secret}&issuer=${encodeURIComponent(issuer)}&algorithm=SHA1&digits=6&period=30`;

export const hashBackup = (c) => sha256hex('gs-backup:' + String(c).toLowerCase().replace(/[^a-z0-9]/g, ''));
export function newBackupCodes(n = 10) {
  const alpha = 'abcdefghjkmnpqrstuvwxyz23456789';
  return Array.from({ length: n }, () => {
    const s = Array.from(crypto.getRandomValues(new Uint8Array(8)), (x) => alpha[x % alpha.length]).join('');
    return `${s.slice(0, 4)}-${s.slice(4)}`;
  });
}
