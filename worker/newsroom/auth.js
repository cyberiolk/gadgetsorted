import { verifyPin, makeSession, sessionCookie, json, SESSION_DAYS } from '../../lib/newsroom-server.js';

export async function login(request, env) {
  if (!env.NEWSROOM_PIN_HASH || !env.NEWSROOM_SECRET) return json({ error: 'Newsroom not configured' }, 503);
  let pin = '';
  try { pin = String((await request.json()).pin || ''); } catch { /* ignore */ }
  const ok = /^\d{8}$/.test(pin) && (await verifyPin(pin, env.NEWSROOM_PIN_HASH));
  if (!ok) {
    await new Promise((r) => setTimeout(r, 1500)); // slow down guessing
    return json({ error: 'Incorrect code' }, 401);
  }
  const res = json({ ok: true });
  res.headers.append('Set-Cookie', sessionCookie(await makeSession(env.NEWSROOM_SECRET), SESSION_DAYS * 86400));
  return res;
}

export function logout(request) {
  const url = new URL(request.url);
  return new Response(null, { status: 302, headers: { Location: `${url.origin}/newsroom/login/`, 'Set-Cookie': sessionCookie('x', 0) } });
}
