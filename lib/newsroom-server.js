// Shared helpers for the private newsroom (Cloudflare Pages Functions).
const enc = new TextEncoder();
export const COOKIE = 'gs_nr';
export const SESSION_DAYS = 7;

export function b64url(buf) {
  let s = '';
  new Uint8Array(buf).forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function fromB64(s) {
  const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}
export function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

// NEWSROOM_PIN_HASH format: pbkdf2$<iterations>$<salt b64>$<hash b64>
export async function verifyPin(pin, stored) {
  const [alg, iterStr, saltB64, hashB64] = String(stored || '').split('$');
  if (alg !== 'pbkdf2') return false;
  const key = await crypto.subtle.importKey('raw', enc.encode(pin), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: fromB64(saltB64), iterations: Number(iterStr) }, key, 256);
  return timingSafeEqual(b64url(bits), hashB64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''));
}

async function hmac(secret, msg) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64url(await crypto.subtle.sign('HMAC', key, enc.encode(msg)));
}
export async function makeSession(secret) {
  const exp = Date.now() + SESSION_DAYS * 86400000;
  return `${exp}.${await hmac(secret, String(exp))}`;
}
export async function checkSession(cookieHeader, secret) {
  const m = (cookieHeader || '').match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`));
  if (!m) return false;
  const [exp, sig] = m[1].split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return timingSafeEqual(sig, await hmac(secret, exp));
}
export function sessionCookie(value, maxAge) {
  return `${COOKIE}=${value}; Path=/newsroom; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`;
}
export const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

// ── GitHub helpers ──
export function gh(env) {
  const base = `https://api.github.com/repos/${env.GITHUB_REPO}`;
  const headers = {
    Authorization: `Bearer ${env.GITHUB_TOKEN}`,
    Accept: 'application/vnd.github+json',
    'User-Agent': 'gadgetsorted-newsroom',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  const call = async (path, init = {}) => {
    const r = await fetch(path.startsWith('http') ? path : base + path, { ...init, headers: { ...headers, ...(init.headers || {}) } });
    const text = await r.text();
    if (!r.ok) throw new Error(`GitHub ${r.status}: ${text.slice(0, 300)}`);
    return text ? JSON.parse(text) : {};
  };
  return { call, base };
}
export function decodeB64Utf8(b64) {
  const bin = atob(b64.replace(/\n/g, ''));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}
export function encodeUtf8B64(str) {
  let s = '';
  enc.encode(str).forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s);
}
export async function getFile(api, path, ref) {
  const f = await api.call(`/contents/${path.split('/').map(encodeURIComponent).join('/')}?ref=${encodeURIComponent(ref)}`);
  return { sha: f.sha, text: decodeB64Utf8(f.content) };
}
export async function putFile(api, path, branch, text, sha, message) {
  return api.call(`/contents/${path.split('/').map(encodeURIComponent).join('/')}`, {
    method: 'PUT',
    body: JSON.stringify({ message, content: encodeUtf8B64(text), sha, branch }),
  });
}
export function frontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  const out = {};
  if (!m) return out;
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([A-Za-z]+):\s*(.*)$/);
    if (kv) out[kv[1]] = kv[2].replace(/^["']|["']$/g, '');
  }
  return out;
}
export const DRAFTS = 'newsroom/drafts';
export async function openDraftsPR(api, env) {
  const owner = env.GITHUB_REPO.split('/')[0];
  const prs = await api.call(`/pulls?state=open&head=${encodeURIComponent(owner + ':' + DRAFTS)}`);
  return prs[0] || null;
}
export async function prArticles(api, pr) {
  const files = await api.call(`/pulls/${pr.number}/files?per_page=100`);
  return files.filter((f) => /^src\/content\/posts\/[^/]+\.mdx?$/.test(f.filename) && f.status !== 'removed');
}
export function requireJsonPost(request) {
  return request.method === 'POST' && (request.headers.get('Content-Type') || '').includes('application/json')
    && request.headers.get('X-Newsroom') === '1';
}

export async function listDir(api, path, ref) {
  try { return await api.call(`/contents/${path}?ref=${encodeURIComponent(ref)}`); } catch { return []; }
}
export async function branchExists(api, branch) {
  try { await api.call(`/branches/${encodeURIComponent(branch)}`); return true; } catch { return false; }
}
export const WORKFLOW = 'newsroom.yml';

// ── Shared crypto + request helpers (admin) ──
export async function sha256hex(s) {
  const d = await crypto.subtle.digest('SHA-256', enc.encode(s));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
export function randomHex(bytes = 32) {
  return [...crypto.getRandomValues(new Uint8Array(bytes))].map((b) => b.toString(16).padStart(2, '0')).join('');
}
// Password hashes use the same format as the old PIN hash: pbkdf2$<iterations>$<salt>$<hash>
// (Cloudflare Workers allow at most 100,000 PBKDF2 iterations.)
export async function hashPassword(pw) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 100000 }, key, 256);
  return `pbkdf2$100000$${b64url(salt)}$${b64url(bits)}`;
}
export { verifyPin as verifyPassword };
export function getCookie(request, name) {
  const m = (request.headers.get('Cookie') || '').match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return m ? m[1] : '';
}
export const clientIp = (request) => request.headers.get('CF-Connecting-IP') || '';
export function cookie(name, value, maxAge, path = '/newsroom') {
  return `${name}=${value}; Path=${path}; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`;
}
export async function signed(secret, msg) { return hmac(secret, msg); }
export async function readJson(request) {
  if (!requireJsonPost(request)) return null;
  return request.json().catch(() => null);
}
