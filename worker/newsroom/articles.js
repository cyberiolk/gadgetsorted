// Articles: open/edit an article's file, unpublish/republish, set the homepage lead story.
// Edits commit straight to main; the site rebuilds in about 2 minutes.
import { gh, json, readJson, getFile, putFile } from '../../lib/newsroom-server.js';

const pathFor = (slug) => `src/content/posts/${slug}.mdx`;
const okSlug = (s) => /^[a-z0-9][a-z0-9-]{1,120}$/.test(String(s || ''));

export function setFrontmatter(text, key, value) {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  if (!m) throw new Error('Article has no frontmatter');
  let fm = m[1];
  const re = new RegExp(`^${key}:.*$`, 'm');
  if (value === null) fm = fm.replace(new RegExp(`^${key}:.*\\n?`, 'm'), '');
  else if (re.test(fm)) fm = fm.replace(re, `${key}: ${value}`);
  else fm += `\n${key}: ${value}`;
  return text.replace(m[0], `---\n${fm.replace(/\n+$/, '')}\n---`);
}

export async function getArticle(request, env) {
  const slug = new URL(request.url).searchParams.get('slug');
  if (!okSlug(slug)) return json({ error: 'Bad slug' }, 400);
  try { return json(await getFile(gh(env), pathFor(slug), 'main')); }
  catch (e) { return json({ error: e.message.includes('404') ? 'Article not found on main.' : e.message }, 502); }
}

export async function postArticle(request, env) {
  const b = await readJson(request);
  if (!b || !okSlug(b.slug)) return json({ error: 'Bad request' }, 400);
  const api = gh(env);
  try {
    if (b.action === 'save') {
      const text = String(b.text || '').replace(/\r\n/g, '\n');
      if (!/^---\n[\s\S]*?\n---\n/.test(text) || !/^title:/m.test(text)) return json({ error: 'The file must start with the --- frontmatter block (with a title).' }, 400);
      if (text.length > 200000) return json({ error: 'Too long' }, 400);
      const r = await putFile(api, pathFor(b.slug), 'main', text, b.sha, `Admin: edit ${b.slug}`);
      return json({ ok: true, sha: r.content?.sha, message: 'Saved. Live in about 2 minutes.' });
    }
    const f = await getFile(api, pathFor(b.slug), 'main');
    if (b.action === 'draft' || b.action === 'publish') {
      const text = setFrontmatter(f.text, 'draft', b.action === 'draft' ? 'true' : null);
      await putFile(api, pathFor(b.slug), 'main', text, f.sha, `Admin: ${b.action === 'draft' ? 'unpublish' : 'publish'} ${b.slug}`);
      return json({ ok: true, message: b.action === 'draft' ? 'Unpublished. It disappears from the site in about 2 minutes.' : 'Published. Live in about 2 minutes.' });
    }
    if (b.action === 'feature') {
      for (const other of (Array.isArray(b.unfeature) ? b.unfeature : []).filter(okSlug).filter((s) => s !== b.slug).slice(0, 5)) {
        try {
          const o = await getFile(api, pathFor(other), 'main');
          await putFile(api, pathFor(other), 'main', setFrontmatter(o.text, 'featured', null), o.sha, `Admin: unfeature ${other}`);
        } catch { /* ignore */ }
      }
      const fresh = await getFile(api, pathFor(b.slug), 'main');
      await putFile(api, pathFor(b.slug), 'main', setFrontmatter(fresh.text, 'featured', 'true'), fresh.sha, `Admin: feature ${b.slug}`);
      return json({ ok: true, message: 'Set as the homepage lead story.' });
    }
    return json({ error: 'Unknown action' }, 400);
  } catch (e) {
    return json({ error: e.message.includes('409') ? 'The file changed since you opened it (the newsroom may have updated it). Reload and try again.' : e.message }, 502);
  }
}
