// Google APIs with a service account (Search Console + Analytics Data API).
// Cloudflare secret GOOGLE_SA_JSON = the service account's JSON key (falls back to GSC_SA_JSON).
import { b64url } from '../../lib/newsroom-server.js';
import { cacheGet, cacheSet } from './store.js';

const SCOPES = 'https://www.googleapis.com/auth/webmasters https://www.googleapis.com/auth/analytics.readonly';

export function saInfo(env) {
  const raw = env.GOOGLE_SA_JSON || env.GSC_SA_JSON;
  if (!raw) return null;
  try { const j = JSON.parse(raw); return j.client_email && j.private_key ? j : null; } catch { return null; }
}

async function token(env) {
  const cached = await cacheGet(env, 'google-token');
  if (cached) return cached;
  const sa = saInfo(env);
  if (!sa) throw new Error('NO_SA');
  const pem = sa.private_key.replace(/-----[^-]+-----/g, '').replace(/\s/g, '');
  const der = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey('pkcs8', der, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
  const now = Math.floor(Date.now() / 1000);
  const te = new TextEncoder();
  const head = b64url(te.encode(JSON.stringify({ alg: 'RS256', typ: 'JWT' })));
  const claim = b64url(te.encode(JSON.stringify({ iss: sa.client_email, scope: SCOPES, aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 })));
  const sig = b64url(await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, te.encode(`${head}.${claim}`)));
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=${head}.${claim}.${sig}`,
  });
  const j = await r.json();
  if (!j.access_token) throw new Error(`Google sign-in failed: ${j.error_description || j.error || r.status}`);
  await cacheSet(env, 'google-token', j.access_token, 3000);
  return j.access_token;
}

export async function gapi(env, url, body, method) {
  const r = await fetch(url, {
    method: method || (body ? 'POST' : 'GET'),
    headers: { Authorization: `Bearer ${await token(env)}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await r.text();
  if (!r.ok) {
    let msg = text.slice(0, 300);
    try { msg = JSON.parse(text).error?.message || msg; } catch { /* ignore */ }
    const e = new Error(msg); e.status = r.status; throw e;
  }
  return text ? JSON.parse(text) : {};
}
