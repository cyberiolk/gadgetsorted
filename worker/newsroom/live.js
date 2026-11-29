// Live meeting feed. Claude Code hooks (in GitHub Actions) POST events here; the dashboard polls them.
// Storage: Cloudflare D1 (binding DB). Created by `npm run newsroom-setup`.
import { json, timingSafeEqual } from '../../lib/newsroom-server.js';

const SCHEMA = `CREATE TABLE IF NOT EXISTS events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  run_id TEXT NOT NULL, ts INTEGER NOT NULL, who TEXT, kind TEXT, text TEXT)`;
let ready = false;
async function db(env) {
  if (!env.DB) throw new Error('Live feed database not set up yet (run npm run newsroom-setup).');
  if (!ready) {
    await env.DB.prepare(SCHEMA).run();
    await env.DB.prepare('CREATE INDEX IF NOT EXISTS ev_run ON events(run_id, id)').run();
    ready = true;
  }
  return env.DB;
}
const WHO = new Set(['max', 'priya', 'daniel', 'leo', 'sam', 'grace', 'system']);

// POST from the GitHub runner (authenticated by a shared feed key, not the PIN session)
export async function ingest(request, env) {
  const key = request.headers.get('X-Feed-Key') || '';
  if (!env.NEWSROOM_FEED_KEY || !timingSafeEqual(key, env.NEWSROOM_FEED_KEY)) return json({ error: 'Forbidden' }, 403);
  const b = await request.json().catch(() => null);
  if (!b || !b.run_id) return json({ error: 'Bad event' }, 400);
  const who = WHO.has(b.who) ? b.who : 'system';
  const d = await db(env);
  await d.prepare('INSERT INTO events (run_id, ts, who, kind, text) VALUES (?, ?, ?, ?, ?)')
    .bind(String(b.run_id).slice(0, 40), Date.now(), who, String(b.kind || 'note').slice(0, 30), String(b.text || '').slice(0, 800)).run();
  // keep the table small: drop events older than 14 days
  if (Math.random() < 0.05) await d.prepare('DELETE FROM events WHERE ts < ?').bind(Date.now() - 14 * 86400000).run();
  return json({ ok: true });
}

// GET for the dashboard (PIN session required, enforced by the router)
export async function read(request, env) {
  const url = new URL(request.url);
  const run = url.searchParams.get('run');
  const after = Number(url.searchParams.get('after') || 0);
  try {
    const d = await db(env);
    const q = run
      ? d.prepare('SELECT id, run_id, ts, who, kind, text FROM events WHERE run_id = ? AND id > ? ORDER BY id LIMIT 300').bind(run, after)
      : d.prepare('SELECT id, run_id, ts, who, kind, text FROM events WHERE id > ? ORDER BY id DESC LIMIT 100').bind(after);
    const { results } = await q.all();
    return json({ events: run ? results : results.reverse() });
  } catch (e) {
    return json({ events: [], error: e.message });
  }
}
