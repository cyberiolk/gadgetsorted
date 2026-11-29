import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const price = z.object({
  region: z.enum(['au', 'us']),
  retailer: z.string(),
  price: z.number(), // in the region's currency; 0 = not available
  wasPrice: z.number().optional(),
  url: z.string().url(),
  note: z.string().optional(),
});

const product = z.object({
  name: z.string(),
  image: z.string().optional(),
  verdict: z.string().optional(), // one-line "best for…"
  pros: z.array(z.string()).default([]),
  cons: z.array(z.string()).default([]),
  specs: z.record(z.string(), z.string()).default({}),
  prices: z.array(price).default([]),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string().max(70, 'Keep titles under 70 characters for Google'),
    description: z.string().min(70).max(160, 'Meta descriptions: 70–160 characters'),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    type: z.enum(['news', 'review', 'fix-guide', 'buying-guide', 'comparison', 'deal', 'explainer', 'feature']),
    category: z.enum(['phones', 'laptops', 'gaming', 'smart-home', 'ai', 'audio', 'wearables', 'tv', 'internet', 'software', 'small-business']),
    region: z.enum(['au', 'us', 'both']).default('both'), // internal only; the site is one global blog
    tags: z.array(z.string()).default([]),
    author: z.string().default('ragu'),
    heroImage: z.string().optional(),
    heroAlt: z.string().optional(),
    // Image credit (required for anything not our own photo)
    heroSource: z.enum(['own', 'unsplash', 'press', 'generated']).optional(),
    heroCredit: z.string().optional(),      // e.g. "Jane Doe / Unsplash" or "Apple"
    heroCreditUrl: z.string().url().optional(),
    heroLicenseUrl: z.string().url().optional(),
    heroDownloadLocation: z.string().url().optional(), // Unsplash download-tracking endpoint (internal)
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
    // Fix guides
    difficulty: z.enum(['Easy', 'Medium', 'Hard']).optional(),
    timeRequired: z.string().optional(), // e.g. "15 minutes"
    toolsNeeded: z.array(z.string()).default([]),
    appliesTo: z.array(z.string()).default([]), // devices / OS versions
    // Reviews (only for products Ragu has actually used; see CLAUDE.md)
    score: z.number().min(0).max(10).optional(),
    verdict: z.string().optional(),
    goodStuff: z.array(z.string()).default([]),
    badStuff: z.array(z.string()).default([]),
    // Comparisons & deals
    products: z.array(product).default([]),
    pricesCheckedAt: z.coerce.date().optional(),
    dealExpires: z.coerce.date().optional(),
    // Trust
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    sources: z.array(z.object({ title: z.string(), url: z.string().url() })).default([]),
    reviewedBy: z.string().optional(), // set by a human after review, e.g. "ragu"
    targetKeyword: z.string().optional(),
  }),
});

export const collections = { posts };
