// Built with the site: every article plus an SEO check for the admin (served only behind the admin login).
import { getCollection } from 'astro:content';
import { slugOf, postUrl } from '../../../lib/posts';
import { POST_TYPES, CATEGORIES } from '../../../site.config';
import keywordsMd from '../../../../newsroom/keywords.md?raw';

const kwByUrl = new Map<string, string>();
for (const line of keywordsMd.split('\n')) {
  const c = line.split('|').map((x) => x.trim());
  if (c.length > 3 && c[2]?.startsWith('/')) kwByUrl.set(c[2], c[1].toLowerCase());
}

const words = (s: string) => (s.match(/[A-Za-z0-9'’-]+/g) || []).length;
const has = (hay: string, kw: string) => {
  const h = hay.toLowerCase();
  const parts = kw.split(/\s+/).filter((w) => w.length > 2);
  return parts.length > 0 && parts.filter((w) => h.includes(w)).length / parts.length >= 0.75;
};
const MIN_WORDS: Record<string, number> = { news: 250, deal: 150, 'fix-guide': 700, 'buying-guide': 900, comparison: 900, explainer: 700, feature: 1000, review: 1000 };

export async function GET() {
  const posts = (await getCollection('posts')).filter((p) => !p.id.startsWith('demo/'));
  const out = posts.map((p) => {
    const d = p.data;
    const url = postUrl(p);
    const slug = slugOf(p);
    const body = p.body || '';
    const text = body.replace(/<[^>]+>/g, ' ').replace(/import .*$/gm, '');
    const wc = words(text);
    const h2 = (body.match(/^##\s+/gm) || []).length;
    const internal = (body.match(/\]\(\/(?!\/)[^)]+\)|href="\/[^"]+"/g) || []).length;
    const external = (body.match(/\]\(https?:\/\/[^)]+\)/g) || []).length;
    const kw = kwByUrl.get(url) || '';
    const first100 = text.trim().split(/\s+/).slice(0, 110).join(' ');
    const checks: { ok: boolean; warn?: boolean; label: string }[] = [
      { ok: d.title.length >= 30 && d.title.length <= 60, warn: d.title.length <= 70, label: `Title length ${d.title.length} (aim 30–60)` },
      { ok: d.description.length >= 120 && d.description.length <= 158, warn: true, label: `Description length ${d.description.length} (aim 120–158)` },
      { ok: !!kw, warn: true, label: kw ? `Target keyword: “${kw}”` : 'No target keyword in keywords.md' },
      ...(kw ? [
        { ok: has(d.title, kw), warn: true, label: 'Keyword in title' },
        { ok: has(slug.replace(/-/g, ' '), kw), warn: true, label: 'Keyword in URL' },
        { ok: has(d.description, kw), warn: true, label: 'Keyword in description' },
        { ok: has(first100, kw), warn: true, label: 'Keyword in first 100 words' },
      ] : []),
      { ok: wc >= (MIN_WORDS[d.type] || 600), label: `${wc} words (min ${MIN_WORDS[d.type] || 600} for this format)` },
      { ok: h2 >= 3, warn: h2 >= 2, label: `${h2} H2 headings` },
      { ok: internal >= 2, warn: internal >= 1, label: `${internal} internal links (aim 2–4)` },
      { ok: external >= 1, warn: true, label: `${external} links to sources` },
      { ok: !!d.heroImage, label: d.heroImage ? 'Hero image' : 'No hero image' },
      { ok: !d.heroImage || (!!d.heroAlt && d.heroAlt.length > 10), label: 'Image alt text' },
      { ok: !d.heroImage || d.heroSource === 'own' || !!d.heroCredit, label: 'Image credit' },
    ];
    const score = Math.round((checks.reduce((a, c) => a + (c.ok ? 1 : c.warn ? 0.5 : 0), 0) / checks.length) * 100);
    return {
      slug, url, title: d.title, description: d.description, type: d.type, typeLabel: POST_TYPES[d.type]?.label || d.type,
      category: d.category, categoryLabel: CATEGORIES[d.category]?.label || d.category,
      pubDate: d.pubDate.toISOString(), updatedDate: d.updatedDate?.toISOString() || null,
      draft: d.draft, featured: d.featured, heroImage: d.heroImage || null, words: wc, keyword: kw, score, checks,
    };
  }).sort((a, b) => b.pubDate.localeCompare(a.pubDate));
  return new Response(JSON.stringify({ builtAt: new Date().toISOString(), posts: out }), { headers: { 'Content-Type': 'application/json' } });
}
