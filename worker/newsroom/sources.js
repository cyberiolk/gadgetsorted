// Sources the trend scout checks first (newsroom/sources.md in the repo).
import { gh, json, readJson, getFile, putFile } from '../../lib/newsroom-server.js';

const PATH = 'newsroom/sources.md';
const HEAD = `# Sources

_Priya (trend scout) checks these first when looking for stories. Edited from the admin (Sources). One per row._

| On | Name | URL | Type | Notes |
|---|---|---|---|---|
`;
const cell = (s, n) => String(s || '').replace(/[|\r\n]/g, ' ').trim().slice(0, n);

export function parseSources(text) {
  return text.split('\n').filter((l) => /^\|\s*(yes|no)\s*\|/i.test(l)).map((l) => {
    const c = l.split('|').slice(1, -1).map((x) => x.trim());
    return { on: c[0].toLowerCase() === 'yes', name: c[1], url: c[2], type: c[3], notes: c[4] || '' };
  });
}

export async function getSources(env) {
  try { const f = await getFile(gh(env), PATH, 'main'); return json({ sha: f.sha, sources: parseSources(f.text) }); }
  catch (e) { return e.message.includes('404') ? json({ sha: null, sources: [] }) : json({ error: e.message }, 502); }
}

export async function saveSources(request, env) {
  const b = await readJson(request);
  if (!b || !Array.isArray(b.sources)) return json({ error: 'Bad request' }, 400);
  const rows = b.sources.slice(0, 100).filter((s) => s.name && /^https?:\/\//.test(s.url))
    .map((s) => `| ${s.on ? 'yes' : 'no'} | ${cell(s.name, 60)} | ${cell(s.url, 300)} | ${cell(s.type || 'site', 20)} | ${cell(s.notes, 200)} |`);
  try {
    await putFile(gh(env), PATH, 'main', HEAD + rows.join('\n') + '\n', b.sha || undefined, 'Admin: update sources');
    const f = await getFile(gh(env), PATH, 'main');
    return json({ ok: true, sha: f.sha, message: `Saved ${rows.length} sources.` });
  } catch (e) {
    return json({ error: e.message.includes('409') ? 'Sources changed elsewhere. Reload and try again.' : e.message }, 502);
  }
}
