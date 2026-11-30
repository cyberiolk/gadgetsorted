// "Add article" and "Article from link": hands Ragu's brief to the newsroom (GitHub workflow, playbook "commission").
import { gh, json, readJson, WORKFLOW } from '../../lib/newsroom-server.js';

const TYPES = new Set(['fix-guide', 'buying-guide', 'comparison', 'explainer', 'feature', 'news', 'deal', 'review', 'auto']);
const one = (s, n) => String(s || '').replace(/[\r\n]+/g, ' ').trim().slice(0, n);

export async function commission(request, env) {
  const b = await readJson(request);
  if (!b) return json({ error: 'Bad request' }, 400);
  const mode = b.mode === 'link' ? 'link' : 'topic';
  const type = TYPES.has(b.type) ? b.type : 'auto';
  const url = one(b.url, 400);
  if (mode === 'link' && !/^https?:\/\/[^\s]+\.[^\s]+/.test(url)) return json({ error: 'Paste a full link starting with https://' }, 400);
  if (mode === 'topic' && one(b.topic, 300).length < 6) return json({ error: 'Describe the article you want.' }, 400);
  const parts = [
    mode === 'link' ? `SOURCE LINK: ${url}` : `TOPIC: ${one(b.topic, 300)}`,
    b.keyword ? `KEYWORD: ${one(b.keyword, 120)}` : '',
    `FORMAT: ${type}`,
    b.category ? `SECTION: ${one(b.category, 40)}` : '',
    b.notes ? `RAGU'S NOTES: ${one(b.notes, 500)}` : '',
  ].filter(Boolean);
  const extra = parts.join(' | ').slice(0, 1000);
  const api = gh(env);
  try {
    const runs = await api.call(`/actions/workflows/${WORKFLOW}/runs?per_page=3`);
    const busy = runs.workflow_runs?.some((r) => r.status === 'in_progress' || r.status === 'queued');
    await api.call(`/actions/workflows/${WORKFLOW}/dispatches`, {
      method: 'POST', body: JSON.stringify({ ref: 'main', inputs: { playbook: 'commission', extra } }),
    });
    return json({ ok: true, message: busy ? 'Queued. The newsroom is busy, so it will start as soon as the current run finishes.' : 'Sent to the newsroom. Watch it in Live room.' });
  } catch (e) {
    return json({ error: e.message.includes('403') ? 'GitHub key needs "Actions: Read and write".' : e.message }, 502);
  }
}
