// SEO & traffic: Google Search Console + Google Analytics 4 numbers for the admin. Cached for 1 hour.
import { json, readJson } from '../../lib/newsroom-server.js';
import { gapi, saInfo } from './google.js';
import { cacheGet, cacheSet } from './store.js';
import { readSite } from './site.js';

const day = (offset) => new Date(Date.now() - offset * 86400000).toISOString().slice(0, 10);
const SITE_URL = 'https://gadgetsorted.com';

async function settings(env) {
  const c = await cacheGet(env, 'site-settings');
  if (c) return c;
  const s = (await readSite(env)).settings;
  await cacheSet(env, 'site-settings', s, 300);
  return s;
}

async function gsc(env, site, days) {
  const base = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}`;
  const end = day(2), start = day(days + 1), pEnd = day(days + 2), pStart = day(days * 2 + 1);
  const q = (body) => gapi(env, `${base}/searchAnalytics/query`, body).then((r) => r.rows || []);
  const [trend, prev, queries, pages, countries, devices, sitemaps] = await Promise.all([
    q({ startDate: start, endDate: end, dimensions: ['date'], rowLimit: 500 }),
    q({ startDate: pStart, endDate: pEnd, rowLimit: 1 }),
    q({ startDate: start, endDate: end, dimensions: ['query'], rowLimit: 50 }),
    q({ startDate: start, endDate: end, dimensions: ['page'], rowLimit: 50 }),
    q({ startDate: start, endDate: end, dimensions: ['country'], rowLimit: 10 }),
    q({ startDate: start, endDate: end, dimensions: ['device'], rowLimit: 5 }),
    gapi(env, `${base}/sitemaps`).then((r) => r.sitemap || []).catch(() => []),
  ]);
  const sum = (rows) => {
    const clicks = rows.reduce((a, r) => a + r.clicks, 0), impressions = rows.reduce((a, r) => a + r.impressions, 0);
    const pos = impressions ? rows.reduce((a, r) => a + r.position * r.impressions, 0) / impressions : 0;
    return { clicks, impressions, ctr: impressions ? clicks / impressions : 0, position: pos };
  };
  const row = (r) => ({ key: r.keys[0], clicks: r.clicks, impressions: r.impressions, ctr: r.ctr, position: r.position });
  // "Quick wins": queries ranking 5–20 with impressions but few clicks.
  const opportunities = queries.filter((r) => r.position >= 5 && r.position <= 20 && r.impressions >= 10).sort((a, b) => b.impressions - a.impressions).slice(0, 10).map(row);
  return {
    range: { start, end },
    totals: sum(trend),
    previous: prev[0] ? { clicks: prev[0].clicks, impressions: prev[0].impressions, ctr: prev[0].ctr, position: prev[0].position } : null,
    trend: trend.map((r) => ({ date: r.keys[0], clicks: r.clicks, impressions: r.impressions })),
    queries: queries.map(row), pages: pages.map((r) => ({ ...row(r), key: r.keys[0].replace(SITE_URL, '') || '/' })),
    countries: countries.map(row), devices: devices.map(row), opportunities,
    sitemaps: sitemaps.map((s) => ({ path: s.path, lastSubmitted: s.lastSubmitted, lastDownloaded: s.lastDownloaded, errors: Number(s.errors || 0), warnings: Number(s.warnings || 0), submitted: s.contents?.[0]?.submitted, indexed: s.contents?.[0]?.indexed, pending: s.isPending })),
  };
}

async function ga(env, prop, days) {
  const run = (body) => gapi(env, `https://analyticsdata.googleapis.com/v1beta/properties/${prop}:runReport`, body);
  const dr = [{ startDate: `${days}daysAgo`, endDate: 'today' }];
  const M = ['activeUsers', 'sessions', 'screenPageViews', 'averageSessionDuration', 'engagementRate'];
  const [tot, trend, pages, countries, channels, rt] = await Promise.all([
    run({ dateRanges: [...dr, { startDate: `${days * 2}daysAgo`, endDate: `${days + 1}daysAgo` }], metrics: M.map((name) => ({ name })) }),
    run({ dateRanges: dr, dimensions: [{ name: 'date' }], metrics: [{ name: 'activeUsers' }, { name: 'screenPageViews' }], orderBys: [{ dimension: { dimensionName: 'date' } }] }),
    run({ dateRanges: dr, dimensions: [{ name: 'pagePath' }], metrics: [{ name: 'screenPageViews' }, { name: 'activeUsers' }], limit: 25, orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }] }),
    run({ dateRanges: dr, dimensions: [{ name: 'country' }], metrics: [{ name: 'activeUsers' }], limit: 10, orderBys: [{ metric: { metricName: 'activeUsers' }, desc: true }] }),
    run({ dateRanges: dr, dimensions: [{ name: 'sessionDefaultChannelGroup' }], metrics: [{ name: 'sessions' }], limit: 10, orderBys: [{ metric: { metricName: 'sessions' }, desc: true }] }),
    gapi(env, `https://analyticsdata.googleapis.com/v1beta/properties/${prop}:runRealtimeReport`, { metrics: [{ name: 'activeUsers' }] }).catch(() => null),
  ]);
  const num = (r, i) => Number(r?.metricValues?.[i]?.value || 0);
  const pick = (rangeIdx) => {
    const r = (tot.rows || []).find((x) => (x.dimensionValues?.[0]?.value || 'date_range_0') === `date_range_${rangeIdx}`) || (rangeIdx === 0 ? tot.rows?.[0] : null);
    return r ? Object.fromEntries(M.map((m, i) => [m, num(r, i)])) : null;
  };
  const rows = (r, f) => (r.rows || []).map(f);
  return {
    totals: pick(0), previous: pick(1),
    trend: rows(trend, (r) => ({ date: r.dimensionValues[0].value.replace(/(\d{4})(\d\d)(\d\d)/, '$1-$2-$3'), users: num(r, 0), views: num(r, 1) })),
    pages: rows(pages, (r) => ({ key: r.dimensionValues[0].value, views: num(r, 0), users: num(r, 1) })),
    countries: rows(countries, (r) => ({ key: r.dimensionValues[0].value, users: num(r, 0) })),
    channels: rows(channels, (r) => ({ key: r.dimensionValues[0].value, sessions: num(r, 0) })),
    realtime: rt ? Number(rt.rows?.[0]?.metricValues?.[0]?.value || 0) : null,
  };
}

function friendly(e, which, sa) {
  if (e.message === 'NO_SA') return 'Not connected yet: add the service account key to Cloudflare (see the setup box).';
  if (e.status === 403) return which === 'gsc'
    ? `Google says no access. In Search Console → Settings → Users and permissions, add ${sa} (Full permission lets you submit sitemaps too).`
    : `Google says no access. In Google Analytics → Admin → Property access management, add ${sa} as a Viewer. Also make sure the "Google Analytics Data API" is enabled in Google Cloud.`;
  return e.message;
}

export async function getSeo(request, env) {
  const url = new URL(request.url);
  const days = [7, 28, 90].includes(Number(url.searchParams.get('days'))) ? Number(url.searchParams.get('days')) : 28;
  const sa = saInfo(env);
  let s;
  try { s = await settings(env); } catch (e) { return json({ error: e.message }, 502); }
  const setup = { serviceAccount: sa?.client_email || null, gscSite: s.gscSite, ga4PropertyId: s.ga4PropertyId, ga4Id: s.ga4Id, googleVerification: !!s.googleVerification };
  const key = `seo:${days}:${s.gscSite}:${s.ga4PropertyId}`;
  if (!url.searchParams.get('refresh')) {
    const c = await cacheGet(env, key);
    if (c) return json({ ...c, setup, cached: true });
  }
  const out = { days, fetchedAt: Date.now(), gsc: null, ga: null, gscError: null, gaError: null };
  await Promise.all([
    s.gscSite ? gsc(env, s.gscSite, days).then((r) => (out.gsc = r)).catch((e) => (out.gscError = friendly(e, 'gsc', sa?.client_email))) : (out.gscError = 'Add your Search Console property in Site & SEO settings.'),
    s.ga4PropertyId ? ga(env, s.ga4PropertyId, days).then((r) => (out.ga = r)).catch((e) => (out.gaError = friendly(e, 'ga', sa?.client_email))) : (out.gaError = 'Add your GA4 Property ID in Site & SEO settings.'),
  ]);
  if (out.gsc || out.ga) await cacheSet(env, key, out, 3600);
  return json({ ...out, setup });
}

export async function postSeo(request, env) {
  const b = await readJson(request);
  if (!b) return json({ error: 'Bad request' }, 400);
  const s = await settings(env);
  const base = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(s.gscSite)}`;
  try {
    if (b.action === 'submit-sitemap') {
      await gapi(env, `${base}/sitemaps/${encodeURIComponent(`${SITE_URL}/sitemap-index.xml`)}`, null, 'PUT');
      return json({ ok: true, message: 'Sitemap submitted to Google.' });
    }
    if (b.action === 'inspect') {
      const path = String(b.path || '/');
      if (!path.startsWith('/')) return json({ error: 'Bad path' }, 400);
      const r = await gapi(env, 'https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', { inspectionUrl: SITE_URL + path, siteUrl: s.gscSite });
      const i = r.inspectionResult?.indexStatusResult || {};
      return json({ ok: true, verdict: i.verdict, coverage: i.coverageState, lastCrawl: i.lastCrawlTime, canonical: i.googleCanonical, robots: i.robotsTxtState, fetch: i.pageFetchState, link: r.inspectionResult?.inspectionResultLink });
    }
    return json({ error: 'Unknown action' }, 400);
  } catch (e) {
    if (e.status === 403 && b.action === 'submit-sitemap') return json({ error: `Submitting needs "Full" permission. In Search Console → Settings → Users and permissions, change ${saInfo(env)?.client_email} to Full.` }, 403);
    return json({ error: friendly(e, 'gsc', saInfo(env)?.client_email) }, 502);
  }
}
