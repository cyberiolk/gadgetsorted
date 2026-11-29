// ─────────────────────────────────────────────────────────────
//  ONE FILE TO BRAND THE WHOLE SITE.
//  Brand: GadgetSorted (gadgetsorted.com)
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: 'GadgetSorted',
  tagline: 'Honest fix guides, price comparisons and deals for Australia and the US',
  slogan: 'Get your gadget sorted.',
  // Production URL comes from SITE_URL (set in astro.config.mjs default or Cloudflare env var).
  url: (import.meta.env.SITE ?? 'https://gadgetsorted.com').replace(/\/$/, ''),
  locale: 'en',
  email: 'hello@gadgetsorted.com',
  logoText: 'GadgetSorted',
  twitter: '', // optional @handle
  // Leave false until AdSense approves the site. Then set the client ID and slots.
  adsense: {
    enabled: false,
    client: 'ca-pub-XXXXXXXXXXXXXXXX', // TODO after approval
    slots: { inArticle: '', sidebar: '', footer: '' },
  },
  // Search Console verification token (meta tag method), optional if you verify by DNS.
  googleSiteVerification: '',
  postsPerPage: 12,
};

export const AUTHORS = {
  ragu: {
    name: 'Ragu Karthigesan',
    role: 'Founder & Editor',
    bio: 'IT support engineer and owner of a Sydney computer repair business. Years of hands-on experience fixing laptops, networks and business systems. Every guide on this site is reviewed against that real-world experience before it goes live.',
    avatar: '/images/authors/ragu.jpg',
    links: { linkedin: '' },
  },
} as const;

// ── Sections (topics), shown in the nav like The Verge's sections ──
export const CATEGORIES = {
  phones: { label: 'Phones', blurb: 'iPhone, Android and tablet news, fixes, reviews and the best prices.' },
  laptops: { label: 'Laptops', blurb: 'Laptops, desktops and PC gear: buying advice, fixes and upgrades.' },
  gaming: { label: 'Gaming', blurb: 'Consoles, PC gaming gear, deals and fixes for common gaming problems.' },
  'smart-home': { label: 'Smart Home', blurb: 'Cameras, speakers, plugs, robot vacuums and home automation that works.' },
  ai: { label: 'AI', blurb: 'The AI tools and features you can actually use, explained without the hype.' },
  audio: { label: 'Audio', blurb: 'Headphones, earbuds and speakers: what to buy and how to fix them.' },
  wearables: { label: 'Wearables', blurb: 'Smartwatches, fitness trackers and smart rings.' },
  tv: { label: 'TV & Streaming', blurb: 'TVs, streaming devices and services, and how to get the best picture.' },
  internet: { label: 'Internet & Wi-Fi', blurb: 'Broadband, routers, mesh Wi-Fi and connection fixes.' },
  software: { label: 'Apps & Software', blurb: 'Windows, macOS, iOS, Android and the apps you use every day.' },
  'small-business': { label: 'Business Tech', blurb: 'POS, backups, email and IT basics for small businesses.' },
} as const;

// ── Formats (article types), like The Verge's News / Reviews / How to / Deals ──
export const POST_TYPES = {
  news: { label: 'News', plural: 'News', path: 'news' },
  review: { label: 'Review', plural: 'Reviews', path: 'reviews' },
  'fix-guide': { label: 'How To', plural: 'How To', path: 'how-to' },
  'buying-guide': { label: 'Best', plural: 'Best Picks', path: 'best' },
  comparison: { label: 'Comparison', plural: 'Comparisons', path: 'comparisons' },
  deal: { label: 'Deal', plural: 'Deals', path: 'deals' },
  explainer: { label: 'Explainer', plural: 'Explainers', path: 'explainers' },
  feature: { label: 'Feature', plural: 'Features', path: 'features' },
} as const;

// Header nav (desktop). Everything else lives in the Menu overlay.
export const NAV = [
  { href: '/phones/', label: 'Phones' },
  { href: '/laptops/', label: 'Laptops' },
  { href: '/gaming/', label: 'Gaming' },
  { href: '/smart-home/', label: 'Smart Home' },
  { href: '/ai/', label: 'AI' },
  { href: '/reviews/', label: 'Reviews' },
  { href: '/how-to/', label: 'How To' },
  { href: '/deals/', label: 'Deals' },
];

export type CategoryKey = keyof typeof CATEGORIES;
export type PostTypeKey = keyof typeof POST_TYPES;
