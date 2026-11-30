// GadgetSorted Worker.
// Static site files are served straight from ./dist by Cloudflare. This script only runs for /newsroom/* and /api/*
// (see run_worker_first in wrangler.jsonc): the private admin (password + Google Authenticator) and the contact form.
import { json } from '../lib/newsroom-server.js';
import { login, verify2fa, logout, getSession } from './newsroom/auth.js';
import { getSecurityInfo, postSecurity } from './newsroom/security.js';
import { pending } from './newsroom/pending.js';
import { approve } from './newsroom/approve.js';
import { ingest, read } from './newsroom/live.js';
import { start, status } from './newsroom/run.js';
import { overview } from './newsroom/overview.js';
import { getSite, saveSite } from './newsroom/site.js';
import { getSeo, postSeo } from './newsroom/seo.js';
import { getArticle, postArticle } from './newsroom/articles.js';
import { commission } from './newsroom/commission.js';
import { getAutomation, postAutomation, tick } from './newsroom/automation.js';
import { getSources, saveSources } from './newsroom/sources.js';
import { contact, listMessages, postMessages } from './newsroom/messages.js';

const OPEN_PAGES = new Set(['/newsroom/login/', '/newsroom/login']);

// Signed-in API routes: [GET handler, POST handler]
const API = {
  '/newsroom/api/pending': [(r, e) => pending(e)],
  '/newsroom/api/approve': [null, approve],
  '/newsroom/api/live': [read],
  '/newsroom/api/run': [(r, e) => status(e), start],
  '/newsroom/api/overview': [overview],
  '/newsroom/api/security': [getSecurityInfo, postSecurity],
  '/newsroom/api/site': [(r, e) => getSite(e), saveSite],
  '/newsroom/api/seo': [getSeo, postSeo],
  '/newsroom/api/article': [getArticle, postArticle],
  '/newsroom/api/commission': [null, commission],
  '/newsroom/api/automation': [(r, e) => getAutomation(e), postAutomation],
  '/newsroom/api/sources': [(r, e) => getSources(e), saveSources],
  '/newsroom/api/messages': [(r, e) => listMessages(e), postMessages],
  // kept for older dashboard code: auto-publish switch
  '/newsroom/api/settings': [async (r, e) => { const a = await (await getAutomation(e)).json(); return json({ autoPublish: a.autoPublish }); },
    (r, e) => postAutomation(new Request(r.url, { method: 'POST', headers: r.headers, body: r.body }), e)],
};

export default {
  // Cloudflare cron (every 15 minutes) → start any meeting that is due (times are set in Admin → Automation).
  async scheduled(controller, env, ctx) {
    ctx.waitUntil(tick(env).then((s) => s.length && console.log('Started', s.join(', '))).catch((e) => console.error('Timer:', e.message)));
  },

  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/{2,}/g, '/');
    try {
      if (path === '/api/contact') return await contact(request, env);
      if (!path.toLowerCase().startsWith('/newsroom')) return env.ASSETS.fetch(request);

      // Public part: sign-in page + sign-in endpoints + the runner's live feed
      if (path === '/newsroom/api/login') return request.method === 'POST' ? await login(request, env) : json({ error: 'Method not allowed' }, 405);
      if (path === '/newsroom/api/login/2fa') return request.method === 'POST' ? await verify2fa(request, env) : json({ error: 'Method not allowed' }, 405);
      if (path === '/newsroom/api/logout') return await logout(request, env);
      if (path === '/newsroom/api/live' && request.method === 'POST') return await ingest(request, env);
      if (OPEN_PAGES.has(path)) return privateHeaders(await env.ASSETS.fetch(request));

      if (!env.NEWSROOM_SECRET || !env.DB) {
        return new Response('Newsroom is locked: NEWSROOM_SECRET or the D1 database is not set up in Cloudflare.', { status: 503, headers: { 'X-Robots-Tag': 'noindex' } });
      }
      if (!(await getSession(request, env))) {
        if (path.startsWith('/newsroom/api/')) return json({ error: 'Not signed in' }, 401);
        return Response.redirect(`${url.origin}/newsroom/login/?next=${encodeURIComponent(path + url.search)}`, 302);
      }

      const route = API[path];
      if (route) {
        const h = request.method === 'POST' ? route[1] : request.method === 'GET' ? route[0] : null;
        return h ? await h(request, env) : json({ error: 'Method not allowed' }, 405);
      }
      if (path.startsWith('/newsroom/api/')) return json({ error: 'Not found' }, 404);
      return privateHeaders(await env.ASSETS.fetch(request));
    } catch (e) {
      console.error(e);
      return json({ error: e.message || 'Server error' }, 500);
    }
  },
};

function privateHeaders(res) {
  const r = new Response(res.body, res);
  r.headers.set('Cache-Control', 'private, no-store');
  r.headers.set('X-Robots-Tag', 'noindex, nofollow');
  r.headers.set('X-Frame-Options', 'DENY');
  r.headers.set('Referrer-Policy', 'same-origin');
  return r;
}
