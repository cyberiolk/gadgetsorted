// Auto-publish switch = GitHub repository variable AUTO_PUBLISH (read by the newsroom workflow).
import { gh, json, requireJsonPost } from '../../lib/newsroom-server.js';

export async function getSettings(env) {
  const api = gh(env);
  try {
    const v = await api.call('/actions/variables/AUTO_PUBLISH');
    return json({ autoPublish: String(v.value).toLowerCase() === 'true' });
  } catch (e) {
    if (String(e.message).includes('404')) return json({ autoPublish: false });
    return json({ error: e.message.includes('403') ? 'GitHub key needs "Variables: Read and write" permission.' : e.message }, 502);
  }
}

export async function setSettings(request, env) {
  if (!requireJsonPost(request)) return json({ error: 'Bad request' }, 400);
  const body = await request.json().catch(() => ({}));
  const value = body.autoPublish ? 'true' : 'false';
  const api = gh(env);
  try {
    try {
      await api.call('/actions/variables/AUTO_PUBLISH', { method: 'PATCH', body: JSON.stringify({ name: 'AUTO_PUBLISH', value }) });
    } catch (e) {
      if (!String(e.message).includes('404')) throw e;
      await api.call('/actions/variables', { method: 'POST', body: JSON.stringify({ name: 'AUTO_PUBLISH', value }) });
    }
    return json({ ok: true, autoPublish: value === 'true' });
  } catch (e) {
    return json({ error: e.message.includes('403') ? 'GitHub key needs "Variables: Read and write" permission.' : e.message }, 502);
  }
}
