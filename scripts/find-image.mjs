#!/usr/bin/env node
// Search Unsplash for a licensed photo and print frontmatter ready to paste.
//   npm run find-image -- "router on desk"            → list 6 options
//   npm run find-image -- --pick <photo-id>           → print frontmatter for that photo + register the download (required by Unsplash)
// Needs env UNSPLASH_ACCESS_KEY (free key from https://unsplash.com/developers).
// Unsplash rules we follow: hotlink their image URL, credit photographer + Unsplash with links, trigger the download endpoint.
const KEY = process.env.UNSPLASH_ACCESS_KEY;
if (!KEY) { console.log('UNSPLASH_ACCESS_KEY not set: cannot search Unsplash. Use own photos, a press kit image, or leave heroImage empty (generated cover).'); process.exit(0); }
const UTM = 'utm_source=gadgetsorted&utm_medium=referral';
const api = async (url) => {
  const r = await fetch(url, { headers: { Authorization: `Client-ID ${KEY}`, 'Accept-Version': 'v1' } });
  if (!r.ok) throw new Error(`Unsplash API ${r.status}: ${await r.text()}`);
  return r.json();
};
const args = process.argv.slice(2);

if (args[0] === '--pick') {
  const p = await api(`https://api.unsplash.com/photos/${encodeURIComponent(args[1])}`);
  await api(p.links.download_location); // register the "download" as Unsplash requires
  const img = `${p.urls.raw}&w=1600&q=80&fm=webp&fit=crop&ar=16:9`;
  const alt = (p.alt_description || p.description || '').replace(/"/g, "'");
  console.log(`heroImage: "${img}"
heroAlt: "${alt}"
heroSource: unsplash
heroCredit: "${p.user.name.replace(/"/g, "'")} / Unsplash"
heroCreditUrl: "${p.user.links.html}?${UTM}"
heroLicenseUrl: "https://unsplash.com/license?${UTM}"
heroDownloadLocation: "${p.links.download_location}"`);
} else {
  const q = args.join(' ');
  if (!q) { console.log('Usage: npm run find-image -- "search words"'); process.exit(1); }
  const res = await api(`https://api.unsplash.com/search/photos?query=${encodeURIComponent(q)}&per_page=6&orientation=landscape&content_filter=high`);
  if (!res.results.length) console.log('No results. Try simpler words.');
  for (const p of res.results) {
    console.log(`\nID: ${p.id}\n  ${p.alt_description || p.description || '(no description)'}\n  by ${p.user.name}  ·  preview: ${p.urls.small}`);
  }
  console.log('\nPick one with:  npm run find-image -- --pick <ID>');
}
