// Site & SEO settings + Ads. Stored in the repo (src/data/site-settings.json) so the static site can use them;
// saving commits to main, which triggers a rebuild (live in about 1–2 minutes).
import { gh, json, readJson, getFile, putFile } from '../../lib/newsroom-server.js';

const PATH = 'src/data/site-settings.json';
const TEXT = ['homeTitle', 'homeDescription', 'email', 'x', 'facebook', 'instagram', 'youtube', 'tiktok', 'googleVerification', 'bingVerification', 'ga4Id', 'ga4PropertyId', 'gscSite', 'adsenseClient', 'adsTxt'];

export async function readSite(env) {
  const f = await getFile(gh(env), PATH, 'main');
  return { sha: f.sha, settings: JSON.parse(f.text) };
}

export async function getSite(env) {
  try { return json(await readSite(env)); } catch (e) { return json({ error: e.message }, 502); }
}

function clean(input, base) {
  const out = { ...base };
  for (const k of TEXT) if (k in input) out[k] = String(input[k] ?? '').trim().slice(0, k === 'adsTxt' ? 4000 : 400);
  if ('adsEnabled' in input) out.adsEnabled = !!input.adsEnabled;
  if (input.adSlots) out.adSlots = Object.fromEntries(['inArticle', 'sidebar', 'footer'].map((k) => [k, String(input.adSlots[k] ?? base.adSlots?.[k] ?? '').replace(/\D/g, '').slice(0, 20)]));
  // People often paste the whole tag; keep only the code.
  out.googleVerification = out.googleVerification.replace(/.*content=["']?([^"'\s>]+).*/s, '$1');
  out.bingVerification = out.bingVerification.replace(/.*content=["']?([^"'\s>]+).*/s, '$1');
  const errors = [];
  if (out.ga4Id && !/^G-[A-Z0-9]{4,15}$/.test(out.ga4Id)) errors.push('Measurement ID looks like G-XXXXXXXXXX.');
  if (out.ga4PropertyId && !/^\d{6,12}$/.test(out.ga4PropertyId)) errors.push('GA4 Property ID is a number like 456789123 (Admin → Property details).');
  if (out.adsenseClient && !/^ca-pub-\d{10,20}$/.test(out.adsenseClient)) errors.push('AdSense publisher ID looks like ca-pub-1234567890123456.');
  if (out.adsEnabled && !out.adsenseClient) errors.push('Add your AdSense publisher ID before turning ads on.');
  if (out.gscSite && !/^(sc-domain:[a-z0-9.-]+|https?:\/\/.+\/)$/.test(out.gscSite)) errors.push('Search Console property is like sc-domain:gadgetsorted.com');
  if (out.homeTitle.length > 70) errors.push('Home page title should be 70 characters or fewer.');
  for (const k of ['x', 'facebook', 'instagram', 'youtube', 'tiktok']) if (out[k] && !/^https:\/\//.test(out[k])) errors.push(`${k} link must start with https://`);
  return { out, errors };
}

export async function saveSite(request, env) {
  const b = await readJson(request);
  if (!b || !b.settings) return json({ error: 'Bad request' }, 400);
  try {
    const api = gh(env);
    const cur = await readSite(env);
    const { out, errors } = clean(b.settings, cur.settings);
    if (errors.length) return json({ error: errors.join(' ') }, 400);
    await putFile(api, PATH, 'main', JSON.stringify(out, null, 2) + '\n', cur.sha, `Admin: update ${b.section || 'site'} settings`);
    return json({ ok: true, settings: out, message: 'Saved. The website updates in about 2 minutes.' });
  } catch (e) {
    return json({ error: e.message.includes('409') ? 'Someone else just saved. Reload and try again.' : e.message }, 502);
  }
}
