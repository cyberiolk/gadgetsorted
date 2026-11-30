// Start a meeting (GitHub workflow_dispatch) and report live run status + steps.
import { gh, json, requireJsonPost, WORKFLOW } from '../../lib/newsroom-server.js';

const PLAYBOOKS = new Set(['morning-meeting', 'evening-meeting', 'weekly-review', 'launch-batch']);

export async function start(request, env) {
  if (!requireJsonPost(request)) return json({ error: 'Bad request' }, 400);
  const body = await request.json().catch(() => ({}));
  const playbook = PLAYBOOKS.has(body.playbook) ? body.playbook : 'morning-meeting';
  const extra = String(body.extra || '').slice(0, 500);
  const api = gh(env);
  try {
    const runs = await api.call(`/actions/workflows/${WORKFLOW}/runs?per_page=5`);
    if (runs.workflow_runs?.some((r) => r.status === 'in_progress' || r.status === 'queued')) {
      return json({ error: 'A meeting is already running.' }, 409);
    }
    await api.call(`/actions/workflows/${WORKFLOW}/dispatches`, {
      method: 'POST',
      body: JSON.stringify({ ref: 'main', inputs: extra ? { playbook, extra } : { playbook } }),
    });
    return json({ ok: true, message: 'Meeting starting…' });
  } catch (e) {
    return json({ error: e.message.includes('403') ? 'GitHub key needs "Actions: Read and write" permission.' : e.message }, 502);
  }
}

export async function status(env) {
  const api = gh(env);
  try {
    const runs = await api.call(`/actions/workflows/${WORKFLOW}/runs?per_page=1`);
    const r = runs.workflow_runs?.[0];
    if (!r) return json({ run: null });
    let steps = [];
    try {
      const jobs = await api.call(`/actions/runs/${r.id}/jobs`);
      steps = (jobs.jobs?.[0]?.steps || []).map((s) => ({ name: s.name, status: s.status, conclusion: s.conclusion, started: s.started_at, completed: s.completed_at }));
    } catch { /* ignore */ }
    return json({
      run: { id: String(r.id), status: r.status, conclusion: r.conclusion, started: r.run_started_at || r.created_at, updated: r.updated_at, url: r.html_url, event: r.event },
      steps,
    });
  } catch (e) {
    return json({ error: e.message }, 502);
  }
}

// Called by the Cloudflare cron timer. Picks the meeting for this time slot and starts it.
const CRON_PLAYBOOK = { '17 20 * * *': 'morning-meeting', '17 6 * * *': 'evening-meeting', '17 22 * * 6': 'weekly-review' };

export async function scheduled(cron, env) {
  const playbook = CRON_PLAYBOOK[cron];
  if (!playbook) return;
  try {
    await gh(env).call(`/actions/workflows/${WORKFLOW}/dispatches`, {
      method: 'POST',
      body: JSON.stringify({ ref: 'main', inputs: { playbook, auto: 'true' } }),
    });
    console.log(`Timer started ${playbook}`);
  } catch (e) {
    console.error(`Timer could not start ${playbook}: ${e.message}`);
  }
}
