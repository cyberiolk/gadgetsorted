import rss from '@astrojs/rss';
import { getPublished, postUrl } from '../lib/posts';
import { SITE } from '../site.config';

export async function GET() {
  const posts = await getPublished();
  return rss({
    title: SITE.name,
    description: SITE.tagline,
    site: SITE.url,
    items: posts.slice(0, 50).map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.pubDate,
      link: postUrl(p),
    })),
  });
}
