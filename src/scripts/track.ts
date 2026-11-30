// GadgetSorted analytics events (Google Analytics 4 via gtag). Page views, scrolls, outbound links, downloads and
// site search come from GA4 enhanced measurement; these add the actions that matter for this site.
type G = (...a: unknown[]) => void;
const gtag: G = (...a) => (window as any).gtag?.(...a);
const article = document.querySelector<HTMLElement>('[data-article]');
const slug = article?.dataset.article;
const text = (el: Element | null) => (el?.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 100);

document.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  const a = t.closest<HTMLAnchorElement>('a');
  if (a) {
    const href = a.getAttribute('href') || '';
    // Retailer / affiliate links (price tables, product cards, any rel=sponsored link)
    if (a.dataset.track === 'affiliate' || /\bsponsored\b/.test(a.rel)) {
      gtag('event', 'affiliate_click', {
        retailer: a.dataset.retailer || new URL(a.href).hostname.replace(/^www\./, ''),
        product: a.dataset.product || text(a), region: a.dataset.region, price: Number(a.dataset.price) || undefined,
        link_url: a.href, article_slug: slug,
      });
      return;
    }
    if (a.closest('[data-track-list="related"]')) { gtag('event', 'select_content', { content_type: 'related_article', item_id: href, article_slug: slug }); return; }
    if (a.closest('.site-header, header nav, .mobile-strip')) { gtag('event', 'nav_click', { link_text: text(a), link_url: href, menu: 'header' }); return; }
    if (a.closest('footer')) { gtag('event', 'nav_click', { link_text: text(a), link_url: href, menu: 'footer' }); return; }
    if (a.closest('.prose') && href.startsWith('/')) { gtag('event', 'internal_link_click', { link_text: text(a), link_url: href, article_slug: slug }); return; }
    if (a.closest('figcaption')) { gtag('event', 'image_credit_click', { link_url: a.href }); return; }
    if (href.startsWith('mailto:')) { gtag('event', 'email_click', { link_url: href }); return; }
  }
  const btn = t.closest('button');
  if (btn?.matches('[data-theme-toggle]')) gtag('event', 'theme_change', { theme: document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark' });
}, { capture: true });

// FAQ and other expandable answers
document.querySelectorAll('details').forEach((d) => d.addEventListener('toggle', () => {
  if (d.open) gtag('event', 'faq_open', { question: text(d.querySelector('summary')), article_slug: slug });
}));

// Copying commands / text from an article (fix guides)
document.addEventListener('copy', () => {
  const sel = String(window.getSelection() || '').trim();
  if (sel) gtag('event', 'copy_text', { text_length: sel.length, from_code: !!window.getSelection()?.anchorNode?.parentElement?.closest('pre, code'), article_slug: slug });
});

// How far people read an article (25/50/75/100%), plus a "read" after 30s of attention
if (article) {
  const body = article.querySelector('.prose') || article;
  const sent = new Set<number>();
  const check = () => {
    const r = body.getBoundingClientRect();
    const seen = Math.min(1, Math.max(0, (innerHeight - r.top) / Math.max(1, r.height)));
    for (const m of [25, 50, 75, 100]) if (seen * 100 >= m && !sent.has(m)) { sent.add(m); gtag('event', 'article_progress', { percent: m, article_slug: slug }); }
  };
  addEventListener('scroll', check, { passive: true });
  let visible = 0;
  const timer = setInterval(() => {
    if (document.visibilityState === 'visible') visible += 5;
    if (visible >= 30) { gtag('event', 'article_read', { article_slug: slug, seconds: 30 }); clearInterval(timer); }
  }, 5000);
}

// Sharing (native share / copy link buttons, if present)
document.addEventListener('click', (e) => {
  const s = (e.target as HTMLElement).closest<HTMLElement>('[data-share]');
  if (s) gtag('event', 'share', { method: s.dataset.share, content_type: 'article', item_id: slug });
});
