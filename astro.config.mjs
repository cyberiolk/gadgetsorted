import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// The ONE place for the production URL. Set SITE_URL in Cloudflare (or edit the fallback).
const SITE_URL = process.env.SITE_URL || 'https://gadgetsorted.com';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  integrations: [mdx(), sitemap({ filter: (page) => !page.includes('/404') && !page.includes('/newsroom') })],
  markdown: {
    shikiConfig: { theme: 'github-dark' },
  },
  build: { format: 'directory' },
});
