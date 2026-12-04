import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export function slugOf(post: Post) {
  return post.id.split('/').pop()!.replace(/\.(md|mdx)$/, '');
}

export function postUrl(post: Post) {
  return `/${post.data.category}/${slugOf(post)}/`;
}

export function isDealLive(post: Post, now = new Date()) {
  return post.data.type !== 'deal' || !post.data.dealExpires || post.data.dealExpires >= now;
}

/** Published posts, newest first. Drafts only show in `astro dev`. */
export async function getPublished() {
  const showDrafts = import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_DRAFTS === 'true';
  const all = await getCollection('posts', ({ data }) => showDrafts || !data.draft);
  return all.sort((a, b) => lastUpdated(b).valueOf() - lastUpdated(a).valueOf());
}

/** Newest published first. Same-day posts are ordered by publish time, then by last update. */
export function byNewest(a: Post, b: Post) {
  return b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || lastUpdated(b).valueOf() - lastUpdated(a).valueOf();
}

export function lastUpdated(post: Post) {
  return post.data.updatedDate ?? post.data.pubDate;
}

export function formatDate(d: Date, _region?: string) {
  return d.toLocaleDateString('en-AU', {
    timeZone: 'Australia/Sydney',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatPrice(amount: number, region: 'au' | 'us') {
  if (!amount) return 'N/A';
  return new Intl.NumberFormat(region === 'us' ? 'en-US' : 'en-AU', {
    style: 'currency',
    currency: region === 'us' ? 'USD' : 'AUD',
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}

export function readingTime(body = '') {
  const words = body.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
