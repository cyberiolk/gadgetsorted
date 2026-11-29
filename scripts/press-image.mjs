#!/usr/bin/env node
// Download an image from an OFFICIAL manufacturer newsroom / press kit and make it web-ready.
//   npm run press-image -- <image-url> <slug> "<Credit, e.g. Apple>" <press-page-url>
// Only allowed hosts below. Retailers, news sites, blogs and social media are refused on purpose.
import fs from 'node:fs';
import sharp from 'sharp';

const ALLOWED = [
  'apple.com', 'samsung.com', 'news.samsung.com', 'blog.google', 'store.google.com', 'microsoft.com', 'news.microsoft.com',
  'sony.com', 'sony.net', 'lg.com', 'dell.com', 'hp.com', 'lenovo.com', 'asus.com', 'acer.com', 'motorola.com', 'oneplus.com',
  'xiaomi.com', 'mi.com', 'nintendo.com', 'playstation.com', 'xbox.com', 'garmin.com', 'fitbit.com', 'logitech.com',
  'bose.com', 'jbl.com', 'sonos.com', 'tp-link.com', 'netgear.com', 'eero.com', 'amazon.com', 'aboutamazon.com',
  'ring.com', 'arlo.com', 'eufy.com', 'anker.com', 'canon.com', 'nikon.com', 'gopro.com', 'dji.com', 'meta.com', 'nvidia.com', 'amd.com', 'intel.com',
];
const [url, slug, credit, pressPage] = process.argv.slice(2);
if (!url || !slug || !credit || !pressPage) {
  console.log('Usage: npm run press-image -- <image-url> <slug> "<Credit>" <press-page-url>');
  process.exit(1);
}
const host = (u) => new URL(u).hostname.replace(/^www\./, '');
const ok = (h) => ALLOWED.some((a) => h === a || h.endsWith('.' + a));
const pageHost = host(pressPage);
if (!ok(pageHost)) { console.log(`Refused: ${pageHost} is not an official manufacturer site on the allow-list.`); process.exit(1); }

const r = await fetch(url);
if (!r.ok) { console.log(`Download failed: ${r.status}`); process.exit(1); }
const buf = Buffer.from(await r.arrayBuffer());
fs.mkdirSync('public/images/press', { recursive: true });
const out = `public/images/press/${slug}.webp`;
const info = await sharp(buf).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 82 }).toFile(out);
console.log(`Saved ${out} (${info.width}×${info.height})\n\nheroImage: "/images/press/${slug}.webp"
heroSource: press
heroCredit: "${credit.replace(/"/g, "'")}"
heroCreditUrl: "${pressPage}"`);
