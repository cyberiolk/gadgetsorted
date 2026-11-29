// Lists the articles waiting in the AI team's drafts pull request.
import { gh, json, openDraftsPR, prArticles, getFile, frontmatter, DRAFTS } from '../../lib/newsroom-server.js';

export async function pending(env) {
  if (!env.GITHUB_TOKEN || !env.GITHUB_REPO) return json({ error: 'GITHUB_TOKEN / GITHUB_REPO not set in Cloudflare' }, 503);
  try {
    const api = gh(env);
    const pr = await openDraftsPR(api, env);
    if (!pr) return json({ pr: null, articles: [] });
    const files = await prArticles(api, pr);
    const preview = (env.PREVIEW_BASE || '').replace(/\/$/, '');
    const articles = await Promise.all(files.map(async (f) => {
      const { text } = await getFile(api, f.filename, DRAFTS);
      const fm = frontmatter(text);
      const slug = f.filename.split('/').pop().replace(/\.mdx?$/, '');
      const words = text.replace(/^---[\s\S]*?---/, '').split(/\s+/).filter(Boolean).length;
      return {
        path: f.filename, slug, isNew: f.status === 'added',
        title: fm.title, description: fm.description, type: fm.type, category: fm.category,
        held: fm.draft === 'true', reviewed: !!fm.reviewedBy, words,
        previewUrl: preview && fm.category ? `${preview}/${fm.category}/${slug}/` : null,
      };
    }));
    return json({
      pr: { number: pr.number, url: pr.html_url, body: pr.body, updated: pr.updated_at },
      articles,
    });
  } catch (e) {
    return json({ error: e.message }, 502);
  }
}
