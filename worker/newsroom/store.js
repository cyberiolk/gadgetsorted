// Admin database (Cloudflare D1, binding DB). Tables are created automatically on first use.
const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS kv (key TEXT PRIMARY KEY, value TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS sessions (id TEXT PRIMARY KEY, created INTEGER, last_seen INTEGER, expires INTEGER, ip TEXT, ua TEXT, two_factor INTEGER DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS attempts (ip TEXT, ts INTEGER)`,
  `CREATE INDEX IF NOT EXISTS attempts_ip ON attempts(ip, ts)`,
  `CREATE TABLE IF NOT EXISTS messages (id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER, name TEXT, email TEXT, subject TEXT, body TEXT, page TEXT, ip TEXT, is_read INTEGER DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS cache (key TEXT PRIMARY KEY, value TEXT, expires INTEGER)`,
];
let ready = false;
export async function db(env) {
  if (!env.DB) throw new Error('The newsroom database is not set up (D1 binding DB missing).');
  if (!ready) {
    await env.DB.batch(SCHEMA.map((s) => env.DB.prepare(s)));
    ready = true;
  }
  return env.DB;
}
export async function kvGet(env, key, fallback = null) {
  const r = await (await db(env)).prepare('SELECT value FROM kv WHERE key=?').bind(key).first();
  if (!r) return fallback;
  try { return JSON.parse(r.value); } catch { return fallback; }
}
export async function kvSet(env, key, value) {
  await (await db(env)).prepare('INSERT INTO kv (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value=excluded.value')
    .bind(key, JSON.stringify(value)).run();
}
export async function cacheGet(env, key) {
  const r = await (await db(env)).prepare('SELECT value, expires FROM cache WHERE key=?').bind(key).first();
  if (!r || r.expires < Date.now()) return null;
  try { return JSON.parse(r.value); } catch { return null; }
}
export async function cacheSet(env, key, value, seconds) {
  await (await db(env)).prepare('INSERT INTO cache (key, value, expires) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value=excluded.value, expires=excluded.expires')
    .bind(key, JSON.stringify(value), Date.now() + seconds * 1000).run();
}
