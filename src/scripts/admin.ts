// Shared helpers for the admin pages.
export async function api<T = any>(path: string, body?: unknown): Promise<T> {
  const r = await fetch('/newsroom/api/' + path, {
    method: body === undefined ? 'GET' : 'POST',
    headers: { 'X-Newsroom': '1', ...(body === undefined ? {} : { 'Content-Type': 'application/json' }) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const d = await r.json().catch(() => ({}));
  if (r.status === 401) { location.href = '/newsroom/login/?next=' + encodeURIComponent(location.pathname + location.search); throw new Error('Signed out'); }
  if (!r.ok) throw new Error(d.error || `Request failed (${r.status})`);
  return d as T;
}

let toastTimer: number | undefined;
export function toast(msg: string, bad = false) {
  let el = document.querySelector<HTMLElement>('.toast');
  if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.append(el); }
  el.textContent = msg;
  el.classList.toggle('bad', bad);
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el!.classList.remove('show'), bad ? 6000 : 3500);
}

export const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
export const num = (n: number) => (n >= 10000 ? (n / 1000).toFixed(n >= 100000 ? 0 : 1) + 'k' : Math.round(n).toLocaleString());
export const pct = (n: number) => (n * 100).toFixed(n < 0.1 ? 1 : 0) + '%';
export const dateStr = (d: string | number) => new Date(d).toLocaleDateString('en-AU', { timeZone: 'Australia/Sydney', day: 'numeric', month: 'short', year: 'numeric' });
export const timeStr = (d: string | number) => new Date(d).toLocaleString('en-AU', { timeZone: 'Australia/Sydney', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
export function ago(d: string | number) {
  const s = (Date.now() - new Date(d).valueOf()) / 1000;
  if (s < 60) return 'just now';
  if (s < 3600) return Math.floor(s / 60) + ' min ago';
  if (s < 86400) return Math.floor(s / 3600) + ' h ago';
  if (s < 86400 * 30) return Math.floor(s / 86400) + ' d ago';
  return dateStr(d);
}
export function delta(cur: number, prev: number | null | undefined, invert = false) {
  if (!prev) return { cls: '', text: '' };
  const ch = (cur - prev) / prev;
  const good = invert ? ch < 0 : ch > 0;
  return { cls: Math.abs(ch) < 0.005 ? '' : good ? 'up' : 'down', text: `${ch > 0 ? '▲' : ch < 0 ? '▼' : ''} ${Math.abs(ch * 100).toFixed(0)}% vs previous` };
}

/** Small line chart (SVG string). Series values share the y-axis unless `secondary` is set. */
export function lineChart(points: { label: string; a: number; b?: number }[], h = 180) {
  if (!points.length) return '<div class="empty">No data yet</div>';
  const w = 600, pad = { l: 34, r: 8, t: 10, b: 22 };
  const maxA = Math.max(1, ...points.map((p) => p.a)), maxB = Math.max(1, ...points.map((p) => p.b || 0));
  const x = (i: number) => pad.l + (i * (w - pad.l - pad.r)) / Math.max(1, points.length - 1);
  const yA = (v: number) => h - pad.b - (v / maxA) * (h - pad.t - pad.b);
  const yB = (v: number) => h - pad.b - (v / maxB) * (h - pad.t - pad.b);
  const la = points.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${yA(p.a).toFixed(1)}`).join('');
  const area = `${la}L${x(points.length - 1)},${h - pad.b}L${x(0)},${h - pad.b}Z`;
  const lb = points.some((p) => p.b !== undefined) ? points.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${yB(p.b || 0).toFixed(1)}`).join('') : '';
  const ticks = [0, 0.5, 1].map((f) => `<line class="ax" x1="${pad.l}" x2="${w - pad.r}" y1="${yA(maxA * f)}" y2="${yA(maxA * f)}"/><text x="${pad.l - 6}" y="${yA(maxA * f) + 4}" text-anchor="end">${num(maxA * f)}</text>`).join('');
  const step = Math.ceil(points.length / 6);
  const labels = points.map((p, i) => (i % step === 0 ? `<text x="${x(i)}" y="${h - 5}" text-anchor="middle">${esc(p.label)}</text>` : '')).join('');
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img">${ticks}<path class="a1" d="${area}"/><path class="l1" d="${la}"/>${lb ? `<path class="l2" d="${lb}"/>` : ''}${labels}</svg>`;
}

export function spark(values: number[]) {
  if (values.length < 2) return '';
  const w = 200, h = 44, max = Math.max(1, ...values);
  const pts = values.map((v, i) => `${((i * w) / (values.length - 1)).toFixed(1)},${(h - 2 - (v / max) * (h - 6)).toFixed(1)}`);
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><path class="a" d="M${pts.join('L')}L${w},${h}L0,${h}Z"/><path class="l" d="M${pts.join('L')}"/></svg>`;
}

export const shortDate = (iso: string) => new Date(iso + 'T00:00:00').toLocaleDateString('en-AU', { day: 'numeric', month: 'short' });

/** Disable a button while an async action runs. */
export async function busy<T>(btn: HTMLButtonElement | null, fn: () => Promise<T>): Promise<T | undefined> {
  const old = btn?.textContent;
  if (btn) { btn.disabled = true; btn.textContent = 'Working…'; }
  try { return await fn(); }
  catch (e) { toast((e as Error).message, true); return undefined; }
  finally { if (btn) { btn.disabled = false; btn.textContent = old!; } }
}
