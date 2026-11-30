// GadgetSorted Worker.
// Static site files are served straight from ./dist by Cloudflare. This script only runs for /newsroom/*
// (see run_worker_first in wrangler.jsonc), where it enforces the PIN lock and powers approvals.
import { checkSession, json } from '../lib/newsroom-server.js';
import { login, logout } from './newsroom/auth.js';
import { pending } from './newsroom/pending.js';
import { approve } from './newsroom/approve.js';
import { ingest, read } from './newsroom/live.js';
import { start, status, scheduled } from './newsroom/run.js';
import { overview } from './newsroom/overview.js';
import { getSettings, setSettings } from './newsroom/settings.js';

const OPEN = new Set(['/newsroom/login/', '/newsroom/login', '/newsroom/api/login', '/newsroom/api/logout']);

export default {
  // Cloudflare cron timer → starts the right meeting on GitHub (see "triggers" in wrangler.jsonc).
  async scheduled(controller, env, ctx) {
    ctx.waitUntil(scheduled(controller.cron, env));
  },

  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/{2,}/g, '/');

    if (!path.toLowerCase().startsWith('/newsroom')) return env.ASSETS.fetch(request);

    // Public part of the newsroom: login page + login/logout endpoints
    if (path === '/newsroom/api/login') return request.method === 'POST' ? login(request, env) : json({ error: 'Method not allowed' }, 405);
    if (path === '/newsroom/api/logout') return logout(request);
    if (path === '/newsroom/api/live' && request.method === 'POST') return ingest(request, env); // runner → feed (feed key)
    if (OPEN.has(path)) return privateHeaders(await env.ASSETS.fetch(request));

    if (!env.NEWSROOM_PIN_HASH || !env.NEWSROOM_SECRET) {
      return new Response('Newsroom is locked: NEWSROOM_PIN_HASH and NEWSROOM_SECRET are not set in Cloudflare.', { status: 503, headers: { 'X-Robots-Tag': 'noindex' } });
    }
    if (!(await checkSession(request.headers.get('Cookie'), env.NEWSROOM_SECRET))) {
      if (path.startsWith('/newsroom/api/')) return json({ error: 'Not signed in' }, 401);
      return Response.redirect(`${url.origin}/newsroom/login/?next=${encodeURIComponent(path)}`, 302);
    }

    if (path === '/newsroom/api/pending') return request.method === 'GET' ? pending(env) : json({ error: 'Method not allowed' }, 405);
    if (path === '/newsroom/api/approve') return approve(request, env);
    if (path === '/newsroom/api/live') return read(request, env);
    if (path === '/newsroom/api/run') return request.method === 'POST' ? start(request, env) : status(env);
    if (path === '/newsroom/api/overview') return overview(request, env);
    if (path === '/newsroom/api/settings') return request.method === 'POST' ? setSettings(request, env) : getSettings(env);
    if (path.startsWith('/newsroom/api/')) return json({ error: 'Not found' }, 404);

    return privateHeaders(await env.ASSETS.fetch(request));
  },
};

function privateHeaders(res) {
  const r = new Response(res.body, res);
  r.headers.set('Cache-Control', 'private, no-store');
  r.headers.set('X-Robots-Tag', 'noindex, nofollow');
  r.headers.set('X-Frame-Options', 'DENY');
  return r;
}
