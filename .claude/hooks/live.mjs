#!/usr/bin/env node
// Streams what the AI team is doing to the private Newsroom dashboard, live.
// Called by Claude Code hooks (see .claude/settings.json). Never blocks or fails the meeting.
// Needs env NEWSROOM_FEED_URL + NEWSROOM_FEED_KEY (set in the GitHub workflow). Without them it does nothing.
import fs from 'node:fs';

const URL_ = process.env.NEWSROOM_FEED_URL;
const KEY = process.env.NEWSROOM_FEED_KEY;
const RUN = process.env.GITHUB_RUN_ID || 'local';
const phase = process.argv[2] || 'pre';
const STATE = '/tmp/newsroom-live-agent';

const AGENTS = { 'trend-scout': 'priya', 'seo-strategist': 'daniel', 'price-analyst': 'leo', writer: 'sam', 'fact-checker': 'grace' };
const NAMES = { max: 'Max', priya: 'Priya', daniel: 'Daniel', leo: 'Leo', sam: 'Sam', grace: 'Grace' };

let raw = '';
try { raw = fs.readFileSync(0, 'utf8'); } catch {}
let h = {};
try { h = JSON.parse(raw || '{}'); } catch {}

const current = () => { try { return fs.readFileSync(STATE, 'utf8').trim() || 'max'; } catch { return 'max'; } };
const setCurrent = (w) => { try { fs.writeFileSync(STATE, w); } catch {} };
const clip = (s, n = 220) => { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
const textOf = (r) => {
  if (!r) return '';
  if (typeof r === 'string') return r;
  if (Array.isArray(r)) return r.map(textOf).join(' ');
  if (Array.isArray(r.content)) return r.content.map((c) => c.text || '').join(' ');
  return r.result || r.text || r.output || '';
};

const tool = h.tool_name || '';
const input = h.tool_input || {};
const who = AGENTS[h.agent_type] || current();
let ev = null;

if (phase === 'start') ev = { who: 'max', kind: 'start', text: 'Max opened the meeting' };
else if (phase === 'stop') ev = { who: 'max', kind: 'done', text: 'Meeting wrapped up' };
else if (tool === 'Task' || tool === 'Agent') {
  const sub = AGENTS[input.subagent_type] || 'max';
  if (phase === 'pre') {
    setCurrent(sub);
    ev = { who: 'max', kind: 'handoff', text: `${NAMES[sub] || sub}: ${clip(input.description || input.prompt, 180)}` };
  } else {
    setCurrent('max');
    const out = clip(textOf(h.tool_response), 600);
    ev = { who: sub, kind: 'report', text: out || `${NAMES[sub]} finished` };
  }
} else if (phase === 'pre') {
  if (tool === 'WebSearch') ev = { who, kind: 'search', text: clip(input.query, 160) };
  else if (tool === 'Read') {
    const f = String(input.file_path || '');
    const short = f.replace(/^.*?(src\/|newsroom\/|\.claude\/|CLAUDE\.md)/, '$1');
    // only announce the interesting reads, not every file
    ev = { who, kind: 'read', text: short };
  }
  else if (tool === 'Glob' || tool === 'Grep') ev = { who, kind: 'browse', text: clip(input.pattern || input.query || '', 120) };
  else if (tool === 'WebFetch') { let host = ''; try { host = new URL(input.url).hostname.replace(/^www\./, ''); } catch {} ev = { who, kind: 'read', text: host || 'a web page' }; }
  else if (tool === 'Write' || tool === 'Edit') {
    const f = String(input.file_path || '').replace(/^.*?(src\/|newsroom\/|public\/)/, '$1');
    const kind = f.startsWith('src/content/posts/') ? 'write' : 'notes';
    ev = { who, kind, text: f };
  } else if (tool === 'Bash' && /npm run topic\b/.test(input.command || '')) {
    const rest = String(input.command).replace(/^.*?npm run topic\s*(--)?\s*/, '');
    const action = (rest.match(/^(\w+)/) || [])[1] || 'pitch';
    const quoted = [...rest.matchAll(/"((?:[^"\\]|\\.)*)"|'([^']*)'/g)].map((m) => (m[1] ?? m[2]).replace(/\\"/g, '"'));
    const bare = rest.replace(/"(?:[^"\\]|\\.)*"|'[^']*'/g, ' ').trim().split(/\s+/).slice(1);
    const t = { action, title: quoted[0] || '' };
    if (action === 'pitch') { t.type = quoted[1] || ''; t.reason = quoted[2] || ''; }
    else if (action === 'decide') { t.verdict = (bare[0] || quoted[1] || '').toLowerCase().includes('kill') ? 'kill' : 'go'; t.reason = quoted[quoted.length - 1] !== t.title ? quoted[quoted.length - 1] : ''; }
    else t.reason = quoted[1] || '';
    if (t.title) ev = { who, kind: 'topic', text: JSON.stringify(t).slice(0, 780) };
  } else if (tool === 'Bash' && /npm run say\b/.test(input.command || '')) {
    const said = String(input.command).replace(/^.*?npm run say\s*(--)?\s*/, '').replace(/^["']|["']$/g, '');
    ev = { who, kind: 'say', text: clip(said, 400) };
  } else if (tool === 'Bash' && /npm run (check:content|build)/.test(input.command || '')) ev = { who, kind: 'check', text: clip(input.command, 80) };
  else if (tool === 'Bash' && /npm run (find-image|press-image|photos)/.test(input.command || '')) ev = { who, kind: 'image', text: clip(input.command, 100) };
}

if (ev && URL_ && KEY) {
  try {
    await fetch(URL_, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Feed-Key': KEY },
      body: JSON.stringify({ run_id: RUN, ...ev }),
      signal: AbortSignal.timeout(3000),
    });
  } catch {}
}
process.exit(0);
