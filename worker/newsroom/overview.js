// Real newsroom data straight from GitHub: newest meetings + pipeline, from the drafts branch if it exists.
import { gh, json, getFile, listDir, branchExists, DRAFTS } from '../../lib/newsroom-server.js';

export async function overview(request, env) {
  const url = new URL(request.url);
  const want = url.searchParams.get('id');
  const api = gh(env);
  try {
    const ref = (await branchExists(api, DRAFTS)) ? DRAFTS : 'main';
    const files = (await listDir(api, 'newsroom/meetings', ref))
      .filter((f) => f.name.endsWith('.json') && f.name !== 'example.json')
      .map((f) => f.name.replace(/\.json$/, ''))
      .sort().reverse();
    const pick = want && files.includes(want) ? want : files[0];
    let meeting = null;
    if (pick) {
      try { meeting = JSON.parse((await getFile(api, `newsroom/meetings/${pick}.json`, ref)).text); } catch { meeting = null; }
    }
    let backlog = '';
    try { backlog = (await getFile(api, 'newsroom/backlog.md', ref)).text; } catch { /* ignore */ }
    return json({ ref, meetings: files, meeting, backlog });
  } catch (e) {
    return json({ error: e.message }, 502);
  }
}
