// Approve & publish everything in the drafts PR, or hold one article with a note for the team.
import { gh, json, openDraftsPR, prArticles, getFile, putFile, requireJsonPost, DRAFTS } from '../../lib/newsroom-server.js';

const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Australia/Sydney' }).format(new Date()); // YYYY-MM-DD, Sydney

function setField(text, key, value) {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return text;
  let fm = m[1];
  const re = new RegExp(`^${key}:.*$`, 'm');
  fm = re.test(fm) ? fm.replace(re, `${key}: ${value}`) : `${fm}\n${key}: ${value}`;
  return text.replace(m[0], `---\n${fm}\n---`);
}

async function addMentorNote(api, branch, line) {
  const path = 'newsroom/mentor-notes.md';
  const { text, sha } = await getFile(api, path, branch);
  const marker = text.indexOf('\n## ');
  const block = `\n## ${today()} (from the Newsroom dashboard)\n- ${line}\n`;
  const next = marker === -1 ? text + block : text.slice(0, marker) + block + text.slice(marker);
  await putFile(api, path, branch, next, sha, `Mentor note from Ragu (${today()})`);
}

export async function approve(request, env) {
  if (!requireJsonPost(request)) return json({ error: 'Bad request' }, 400);
  if (!env.GITHUB_TOKEN || !env.GITHUB_REPO) return json({ error: 'GITHUB_TOKEN / GITHUB_REPO not set' }, 503);
  const body = await request.json().catch(() => ({}));
  const api = gh(env);
  try {
    if (body.action === 'note') {
      const text = String(body.text || '').trim().slice(0, 2000);
      if (!text) return json({ error: 'Note is empty' }, 400);
      await addMentorNote(api, 'main', text.replace(/\n+/g, ' '));
      return json({ ok: true, message: 'Note saved. Max will read it at the next meeting.' });
    }

    const pr = await openDraftsPR(api, env);
    if (!pr) return json({ error: 'No drafts waiting for approval' }, 404);
    const files = await prArticles(api, pr);

    if (body.action === 'hold') {
      const f = files.find((x) => x.filename === body.path);
      if (!f) return json({ error: 'Article not found in drafts' }, 404);
      const { text, sha } = await getFile(api, f.filename, DRAFTS);
      await putFile(api, f.filename, DRAFTS, setField(text, 'draft', 'true'), sha, `Ragu held ${f.filename}`);
      const note = String(body.note || '').trim().slice(0, 1000);
      await addMentorNote(api, DRAFTS, `HELD \`${f.filename}\`: ${note || 'needs changes'}. Fix this, then set draft: false and resubmit.`);
      return json({ ok: true, message: 'Held. The team will see your note at the next meeting.' });
    }

    if (body.action === 'publish') {
      for (const f of files) {
        const { text, sha } = await getFile(api, f.filename, DRAFTS);
        if (/^draft:\s*true/m.test(text) || /^reviewedBy:/m.test(text)) continue; // skip held / already reviewed
        await putFile(api, f.filename, DRAFTS, setField(text, 'reviewedBy', 'ragu'), sha, `Approved by Ragu: ${f.filename}`);
      }
      const merged = await api.call(`/pulls/${pr.number}/merge`, {
        method: 'PUT',
        body: JSON.stringify({ merge_method: 'squash', commit_title: `Publish newsroom drafts (approved by Ragu, ${today()})` }),
      });
      if (merged.merged) {
        // Start the next meeting from a clean branch off main.
        await api.call(`/git/refs/heads/${DRAFTS}`, { method: 'DELETE' }).catch(() => {});
      }
      return json({ ok: true, message: merged.merged ? 'Published! Live in about a minute.' : 'Merge did not complete. Check GitHub.' });
    }

    return json({ error: 'Unknown action' }, 400);
  } catch (e) {
    return json({ error: e.message }, 502);
  }
}
