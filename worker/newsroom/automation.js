// Automation: meeting times (edited in the admin, Sydney time), pause, auto-publish, launch progress and recent runs.
// The Worker's cron runs every 15 minutes and starts any meeting that is due.
import { gh, json, readJson, getFile, WORKFLOW } from '../../lib/newsroom-server.js';
import { kvGet, kvSet } from './store.js';

const TZ = 'Australia/Sydney';
export const DEFAULTS = {
  morning: { on: true, time: '07:15', label: 'Morning meeting', playbook: 'morning-meeting' },
  evening: { on: true, time: '17:15', label: 'Evening meeting', playbook: 'evening-meeting' },
  weekly: { on: true, time: '09:15', day: 'Sun', label: 'Weekly review', playbook: 'weekly-review' },
};
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export async function getConfig(env) {
  const c = await kvGet(env, 'automation', {});
  return Object.fromEntries(Object.entries(DEFAULTS).map(([k, d]) => [k, { ...d, ...(c[k] || {}), label: d.label, playbook: d.playbook }]));
}

function sydneyNow(ms = Date.now()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-AU', { timeZone: TZ, weekday: 'short', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .formatToParts(new Date(ms)).map((x) => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, day: p.weekday.slice(0, 3), minutes: Number(p.hour) * 60 + Number(p.minute) };
}
const toMin = (t) => { const [h, m] = String(t).split(':').map(Number); return h * 60 + m; };

async function ghVar(api, name) {
  try { return String((await api.call(`/actions/variables/${name}`)).value).toLowerCase() === 'true'; } catch { return false; }
}
async function setGhVar(api, name, on) {
  const value = on ? 'true' : 'false';
  try { await api.call(`/actions/variables/${name}`, { method: 'PATCH', body: JSON.stringify({ name, value }) }); }
  catch (e) {
    if (!String(e.message).includes('404')) throw e;
    await api.call('/actions/variables', { method: 'POST', body: JSON.stringify({ name, value }) });
  }
}

/** Called by the cron every 15 minutes. */
export async function tick(env, ms = Date.now()) {
  const cfg = await getConfig(env);
  const now = sydneyNow(ms);
  const last = await kvGet(env, 'automation-last', {});
  const due = Object.entries(cfg).filter(([k, s]) => s.on && (k !== 'weekly' || s.day === now.day)
    && last[k] !== now.date && now.minutes >= toMin(s.time) && now.minutes < toMin(s.time) + 45);
  if (!due.length) return [];
  const api = gh(env);
  if (await ghVar(api, 'NEWSROOM_PAUSED')) return [];
  const started = [];
  for (const [k, s] of due.slice(0, 1)) { // one meeting per tick
    await api.call(`/actions/workflows/${WORKFLOW}/dispatches`, { method: 'POST', body: JSON.stringify({ ref: 'main', inputs: { playbook: s.playbook, auto: 'true' } }) });
    last[k] = now.date;
    started.push(s.playbook);
  }
  await kvSet(env, 'automation-last', last);
  return started;
}

export async function getAutomation(env) {
  const api = gh(env);
  const cfg = await getConfig(env);
  const [paused, autoPublish, runs, plan] = await Promise.all([
    ghVar(api, 'NEWSROOM_PAUSED'), ghVar(api, 'AUTO_PUBLISH'),
    api.call(`/actions/workflows/${WORKFLOW}/runs?per_page=12`).catch(() => ({ workflow_runs: [] })),
    getFile(api, 'newsroom/launch-plan.md', 'main').catch(() => null),
  ]);
  let launch = null;
  if (plan) {
    const rows = plan.text.split('\n').filter((l) => /^\|\s*\d+\s*\|/.test(l));
    const st = (s) => rows.filter((l) => l.split('|').some((c) => c.trim().toLowerCase().startsWith(s))).length;
    launch = { total: rows.length, done: st('done'), todo: st('todo'), skipped: st('skipped') };
  }
  return json({
    config: cfg, days: DAYS, timezone: TZ, paused, autoPublish, launch,
    lastRun: await kvGet(env, 'automation-last', {}),
    runs: (runs.workflow_runs || []).map((r) => ({ id: r.id, status: r.status, conclusion: r.conclusion, event: r.event, title: r.display_title, started: r.run_started_at || r.created_at, updated: r.updated_at, url: r.html_url })),
  });
}

export async function postAutomation(request, env) {
  const b = await readJson(request);
  if (!b) return json({ error: 'Bad request' }, 400);
  const api = gh(env);
  try {
    if ('paused' in b) { await setGhVar(api, 'NEWSROOM_PAUSED', !!b.paused); return json({ ok: true, message: b.paused ? 'Newsroom paused. No meetings will run.' : 'Newsroom resumed.' }); }
    if ('autoPublish' in b) { await setGhVar(api, 'AUTO_PUBLISH', !!b.autoPublish); return json({ ok: true, message: b.autoPublish ? 'Articles publish automatically.' : 'Articles wait for your approval.' }); }
    if (b.config) {
      const out = {};
      for (const k of Object.keys(DEFAULTS)) {
        const s = b.config[k] || {};
        const time = /^([01]\d|2[0-3]):(00|15|30|45)$/.test(s.time) ? s.time : null;
        if (!time) return json({ error: 'Times must be on the quarter hour, like 07:15.' }, 400);
        out[k] = { on: !!s.on, time, ...(k === 'weekly' ? { day: DAYS.includes(s.day) ? s.day : 'Sun' } : {}) };
      }
      await kvSet(env, 'automation', out);
      return json({ ok: true, message: 'Schedule saved.' });
    }
    return json({ error: 'Nothing to save' }, 400);
  } catch (e) {
    return json({ error: e.message.includes('403') ? 'GitHub key needs "Variables: Read and write".' : e.message }, 502);
  }
}
