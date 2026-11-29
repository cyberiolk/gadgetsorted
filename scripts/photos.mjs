#!/usr/bin/env node
// Ragu's own photos → web-ready images.
// Drop photos into photos/inbox/ with descriptive names (e.g. "dell-laptop-on-repair-bench.jpg"),
// then run:  npm run photos
// Each photo is resized to 1600px wide WebP in public/images/own/, and listed in newsroom/photo-library.md
// so the AI team can find and use it. Originals are moved to photos/done/.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const INBOX = 'photos/inbox';
const DONE = 'photos/done';
const OUT = 'public/images/own';
const LIB = 'newsroom/photo-library.md';
fs.mkdirSync(DONE, { recursive: true });
fs.mkdirSync(OUT, { recursive: true });
if (!fs.existsSync(LIB)) {
  fs.writeFileSync(LIB, '# Photo library (Ragu\'s own photos)\n\nUse these first. Path → description. Set `heroSource: own` and no credit is needed.\n\n| Image path | Description | Size |\n|---|---|---|\n');
}

const files = fs.readdirSync(INBOX).filter((f) => /\.(jpe?g|png|heic|webp|tiff?)$/i.test(f));
if (!files.length) { console.log('No photos in photos/inbox/.'); process.exit(0); }

for (const f of files) {
  const base = f.replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const out = path.join(OUT, `${base}.webp`);
  try {
    const img = sharp(path.join(INBOX, f)).rotate(); // respect phone orientation
    const info = await img.resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out);
    fs.appendFileSync(LIB, `| /images/own/${base}.webp | ${base.replace(/-/g, ' ')} | ${info.width}×${info.height} |\n`);
    fs.renameSync(path.join(INBOX, f), path.join(DONE, f));
    console.log(`✓ ${f} → ${out} (${info.width}×${info.height}, ${Math.round(info.size / 1024)} KB)`);
  } catch (e) {
    console.log(`✗ ${f}: ${e.message} (HEIC from iPhone? Export as JPG first, or set iPhone Camera → Formats → Most Compatible)`);
  }
}
