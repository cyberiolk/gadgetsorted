// Sign-in: password (+ Google Authenticator code when 2FA is on). Every sign-in is a separate device session
// stored in D1 (only a hash of its token), so devices can be listed and signed out individually.
import { json, sha256hex, randomHex, getCookie, clientIp, cookie, signed, timingSafeEqual, verifyPassword, readJson } from '../../lib/newsroom-server.js';
import { db, kvGet, kvSet } from './store.js';
import { verifyTotp, hashBackup } from './totp.js';

export const SESSION = 'gs_admin';
const PENDING = 'gs_2fa';
const SESSION_DAYS = 30;
const MAX_FAILS = 8; // per IP per 15 minutes

// ── settings ──
export async function getSecurity(env) {
  return { enabled: false, secret: '', lastStep: 0, backup: [], ...(await kvGet(env, 'security', {})) };
}
export const saveSecurity = (env, s) => kvSet(env, 'security', s);
export const twoFactorBypassed = (env) => env.NEWSROOM_DISABLE_2FA === 'true';
export async function twoFactorRequired(env) {
  return !twoFactorBypassed(env) && (await getSecurity(env)).enabled;
}

/** Checks the password. Until one is set in Login & security, the original 8-digit code still works. */
export async function passwordOk(env, password) {
  const stored = (await kvGet(env, 'password', null)) || env.NEWSROOM_PIN_HASH;
  if (!stored || !password) return false;
  return verifyPassword(String(password), stored);
}

// ── rate limit ──
async function tooManyFails(env, ip) {
  const d = await db(env);
  const r = await d.prepare('SELECT COUNT(*) AS n FROM attempts WHERE ip=? AND ts>?').bind(ip, Date.now() - 15 * 60000).first();
  return (r?.n || 0) >= MAX_FAILS;
}
async function recordFail(env, ip) {
  const d = await db(env);
  await d.prepare('INSERT INTO attempts (ip, ts) VALUES (?, ?)').bind(ip, Date.now()).run();
  if (Math.random() < 0.1) await d.prepare('DELETE FROM attempts WHERE ts<?').bind(Date.now() - 86400000).run();
  await new Promise((r) => setTimeout(r, 1200));
}
const clearFails = async (env, ip) => (await db(env)).prepare('DELETE FROM attempts WHERE ip=?').bind(ip).run();

// ── sessions ──
async function startSession(env, request, twoFactor) {
  const token = randomHex(32);
  const now = Date.now();
  await (await db(env)).prepare('INSERT INTO sessions (id, created, last_seen, expires, ip, ua, two_factor) VALUES (?, ?, ?, ?, ?, ?, ?)')
    .bind(await sha256hex(token), now, now, now + SESSION_DAYS * 86400000, clientIp(request), (request.headers.get('User-Agent') || '').slice(0, 300), twoFactor ? 1 : 0).run();
  return cookie(SESSION, token, SESSION_DAYS * 86400);
}
export async function currentSessionId(request) {
  const t = getCookie(request, SESSION);
  return /^[a-f0-9]{64}$/.test(t) ? sha256hex(t) : '';
}
/** Returns the session row if signed in, else null. */
export async function getSession(request, env) {
  const id = await currentSessionId(request);
  if (!id) return null;
  const d = await db(env);
  const s = await d.prepare('SELECT * FROM sessions WHERE id=? AND expires>?').bind(id, Date.now()).first();
  if (!s) return null;
  // Once 2FA is turned on, sessions that only used the password stop working.
  if (!s.two_factor && (await twoFactorRequired(env))) return null;
  if (Date.now() - s.last_seen > 5 * 60000) await d.prepare('UPDATE sessions SET last_seen=? WHERE id=?').bind(Date.now(), id).run();
  return s;
}

// ── 2FA pending step (5 minutes after a correct password) ──
async function pendingCookie(env) {
  const exp = Date.now() + 5 * 60000;
  return cookie(PENDING, `${exp}.${await signed(env.NEWSROOM_SECRET, 'gs-2fa:' + exp)}`, 300);
}
async function hasPending(request, env) {
  const [e, sig] = getCookie(request, PENDING).split('.');
  return !!sig && Number(e) > Date.now() && timingSafeEqual(sig, await signed(env.NEWSROOM_SECRET, 'gs-2fa:' + e));
}

/** Authenticator code or a one-time backup code. Each works once. */
export async function checkSecondFactor(env, input, s = null) {
  s = s || (await getSecurity(env));
  if (!s.enabled || !s.secret) return null;
  const step = await verifyTotp(s.secret, input, s.lastStep);
  if (step) { await saveSecurity(env, { ...s, lastStep: step }); return 'totp'; }
  const clean = String(input || '').replace(/[^a-z0-9]/gi, '');
  if (clean.length === 8) {
    const h = await hashBackup(clean);
    if (s.backup.includes(h)) { await saveSecurity(env, { ...s, backup: s.backup.filter((x) => x !== h) }); return 'backup'; }
  }
  return null;
}

// ── endpoints ──
export async function login(request, env) {
  if (!env.NEWSROOM_SECRET) return json({ error: 'Newsroom not configured (NEWSROOM_SECRET missing).' }, 503);
  const body = await readJson(request);
  if (!body) return json({ error: 'Bad request' }, 400);
  const ip = clientIp(request);
  if (await tooManyFails(env, ip)) return json({ error: 'Too many attempts. Wait 15 minutes and try again.' }, 429);
  const password = String(body.password ?? body.pin ?? '');
  if (!(await passwordOk(env, password))) {
    await recordFail(env, ip);
    return json({ error: 'Incorrect password' }, 401);
  }
  await clearFails(env, ip);
  if (await twoFactorRequired(env)) {
    const res = json({ ok: true, need2fa: true });
    res.headers.append('Set-Cookie', await pendingCookie(env));
    return res;
  }
  const res = json({ ok: true });
  res.headers.append('Set-Cookie', await startSession(env, request, false));
  return res;
}

export async function verify2fa(request, env) {
  const body = await readJson(request);
  if (!body) return json({ error: 'Bad request' }, 400);
  const ip = clientIp(request);
  if (await tooManyFails(env, ip)) return json({ error: 'Too many attempts. Wait 15 minutes and try again.' }, 429);
  if (!(await hasPending(request, env))) return json({ error: 'Your sign-in timed out. Enter your password again.', restart: true }, 401);
  const kind = await checkSecondFactor(env, body.code);
  if (!kind) { await recordFail(env, ip); return json({ error: 'That code didn\'t work. Check the time on your phone and try the newest code.' }, 401); }
  await clearFails(env, ip);
  const res = json({ ok: true, usedBackup: kind === 'backup' });
  res.headers.append('Set-Cookie', await startSession(env, request, true));
  res.headers.append('Set-Cookie', cookie(PENDING, 'x', 0));
  return res;
}

export async function logout(request, env) {
  const id = await currentSessionId(request);
  if (id && env.DB) await (await db(env)).prepare('DELETE FROM sessions WHERE id=?').bind(id).run();
  const url = new URL(request.url);
  const h = new Headers({ Location: `${url.origin}/newsroom/login/` });
  h.append('Set-Cookie', cookie(SESSION, 'x', 0));
  h.append('Set-Cookie', cookie('gs_nr', 'x', 0)); // old PIN cookie
  return new Response(null, { status: 302, headers: h });
}
