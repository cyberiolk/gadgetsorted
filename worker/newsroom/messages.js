// Contact form (public POST /api/contact) + Messages inbox in the admin.
import { json, readJson, clientIp } from '../../lib/newsroom-server.js';
import { db } from './store.js';

const s = (v, n) => String(v || '').trim().slice(0, n);

export async function contact(request, env) {
  if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  const ct = request.headers.get('Content-Type') || '';
  const b = ct.includes('application/json') ? await request.json().catch(() => null) : Object.fromEntries(await request.formData().catch(() => new FormData()));
  if (!b) return json({ error: 'Bad request' }, 400);
  if (b.website) return json({ ok: true }); // honeypot: bots fill hidden fields
  if (Number(b.t) && Date.now() - Number(b.t) < 3000) return json({ ok: true }); // submitted too fast to be human
  const name = s(b.name, 80), email = s(b.email, 120), body = s(b.message, 5000), subject = s(b.subject, 150);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || body.length < 10) return json({ error: 'Please fill in your name, a valid email and a message.' }, 400);
  const d = await db(env);
  const ip = clientIp(request);
  const r = await d.prepare('SELECT COUNT(*) AS n FROM messages WHERE ip=? AND ts>?').bind(ip, Date.now() - 3600000).first();
  if ((r?.n || 0) >= 5) return json({ error: 'Too many messages. Please try again later.' }, 429);
  await d.prepare('INSERT INTO messages (ts, name, email, subject, body, page, ip) VALUES (?, ?, ?, ?, ?, ?, ?)')
    .bind(Date.now(), name, email, subject, body, s(b.page, 200), ip).run();
  return json({ ok: true });
}

export async function listMessages(env) {
  const { results } = await (await db(env)).prepare('SELECT id, ts, name, email, subject, body, page, is_read FROM messages ORDER BY id DESC LIMIT 200').all();
  return json({ messages: results });
}
export async function unreadCount(env) {
  const r = await (await db(env)).prepare('SELECT COUNT(*) AS n FROM messages WHERE is_read=0').first();
  return r?.n || 0;
}
export async function postMessages(request, env) {
  const b = await readJson(request);
  const id = Number(b?.id);
  if (!b || !Number.isInteger(id)) return json({ error: 'Bad request' }, 400);
  const d = await db(env);
  if (b.action === 'read') await d.prepare('UPDATE messages SET is_read=? WHERE id=?').bind(b.unread ? 0 : 1, id).run();
  else if (b.action === 'delete') await d.prepare('DELETE FROM messages WHERE id=?').bind(id).run();
  else return json({ error: 'Unknown action' }, 400);
  return json({ ok: true });
}
