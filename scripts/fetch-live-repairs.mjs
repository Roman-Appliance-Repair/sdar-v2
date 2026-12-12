#!/usr/bin/env node
// scripts/fetch-live-repairs.mjs
//
// Live repair cards from the posts we publish to social media (owner decision 2026-12-11:
// "what we post to Facebook / Google / YouTube also goes on the site").
//
// Source: the Fixar CRM public feed of PUBLISHED Same Day posts,
//   https://my.samedayappliance.repair/api/public/recent-repairs?brand=sdar&site=1
// With site=1 each post carries the facts of its job (city, rounded coordinates, appliance,
// brand, model) and a site card written for the website in its own words (symptom / finding /
// work) — not a copy of the Facebook caption. Posts without a card (tips, promos, posts not
// tied to one job) are skipped.
//
// Output (committed to the repo, so a build never depends on Fixar being up):
//   src/data/live-repairs.json          — the cards, newest first
//   public/images/repairs/live/<id>.jpg — the first photo of each card (Fixar already serves it
//                                          resized, as JPEG, with metadata stripped)
// Which city / service page a card lands on is decided at build time in src/lib/recent-repairs.ts.
//
// Run: node scripts/fetch-live-repairs.mjs   (nightly by .github/workflows/live-repairs.yml)
// A failed fetch leaves the existing files untouched and exits 0: the site keeps what it had.

import { mkdir, readFile, writeFile, access } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FEED = 'https://my.samedayappliance.repair/api/public/recent-repairs?brand=sdar&site=1&limit=60';
const OUT_JSON = join(ROOT, 'src/data/live-repairs.json');
const IMG_DIR = join(ROOT, 'public/images/repairs/live');
// The feed writes at most 8 new site cards per request; a few passes let a backlog catch up.
const PASSES = 4;

const titleCase = (s) => String(s || '').toLowerCase().replace(/(^|[\s\-/])([a-z])/g, (_, p, c) => p + c.toUpperCase()).trim();
// Brands as they are written, and the misspellings that come in from job records.
const BRAND_FIX = {
  lg: 'LG', ge: 'GE', whirpool: 'Whirlpool', magicchef: 'Magic Chef', 'magic chef': 'Magic Chef',
  kitchenaid: 'KitchenAid', subzero: 'Sub-Zero', 'sub zero': 'Sub-Zero', 'sub-zero': 'Sub-Zero',
  'fisher paykel': 'Fisher & Paykel', 'fisher & paykel': 'Fisher & Paykel', ilve: 'ILVE', bertazzoni: 'Bertazzoni',
  jennair: 'JennAir', 'jenn-air': 'JennAir', smeg: 'SMEG', aeg: 'AEG', ge_monogram: 'GE Monogram', monogram: 'Monogram',
};
const brandName = (b) => {
  const k = String(b || '').toLowerCase().trim();
  if (!k) return undefined;
  return BRAND_FIX[k] ?? BRAND_FIX[k.replace(/[^a-z& ]/g, '')] ?? titleCase(k);
};
// Places as they are written, and the misspellings that come in from job records.
const AREA_FIX = { 'rolen hights': 'Rowland Heights', 'rowland hights': 'Rowland Heights' };
const areaName = (c) => {
  const t = titleCase(c);
  return AREA_FIX[t.toLowerCase()] ?? t;
};
const ym = (iso) => String(iso).slice(0, 7);

async function fetchFeed() {
  let last = null;
  for (let i = 0; i < PASSES; i++) {
    const r = await fetch(FEED, { headers: { 'user-agent': 'sdar-site-build' } });
    if (!r.ok) throw new Error(`feed HTTP ${r.status}`);
    last = await r.json();
    const pending = (last.items || []).filter((x) => x.job && !x.card).length;
    if (!pending) break;
  }
  return last;
}

async function exists(p) {
  try { await access(p); return true; } catch { return false; }
}

async function main() {
  let feed;
  try {
    feed = await fetchFeed();
  } catch (err) {
    console.warn(`[live-repairs] feed unavailable, keeping existing data: ${err.message}`);
    return;
  }
  await mkdir(IMG_DIR, { recursive: true });
  const out = [];
  for (const it of feed.items || []) {
    const c = it.card;
    if (!c) continue;
    const f = it.facts || {};
    const id = String(it.id).slice(0, 8);
    let photo;
    if (it.images?.[0]) {
      const file = join(IMG_DIR, `${id}.jpg`);
      if (!(await exists(file))) {
        try {
          const r = await fetch(it.images[0], { headers: { 'user-agent': 'sdar-site-build' } });
          if (r.ok && (r.headers.get('content-type') || '').startsWith('image/')) await writeFile(file, Buffer.from(await r.arrayBuffer()));
        } catch (err) {
          console.warn(`[live-repairs] photo ${id}: ${err.message}`);
        }
      }
      if (await exists(file)) photo = `/images/repairs/live/${id}.jpg`;
    }
    const brand = brandName(f.brand);
    // One job can have several posts (photos to Google, video to YouTube): one card per job, keeping
    // the photo of one and the video of the other.
    const same = it.job ? out.find((x) => x.fixarJob === it.job) : null;
    if (same) {
      if (!same.photo && photo) same.photo = photo;
      if (!same.video && it.links?.youtube) same.video = it.links.youtube;
      continue;
    }
    out.push({
      date: ym(it.date),
      appliance: c.appliance,
      ...(brand ? { brand } : {}),
      ...(f.model ? { model: String(f.model).toUpperCase() } : {}),
      symptom: c.symptom,
      finding: c.finding,
      work: c.work,
      outcome: c.outcome,
      area: f.city ? areaName(f.city) : '',
      ...(c.commercial ? { commercial: true } : {}),
      fixarJob: it.job || `post-${id}`,
      ...(photo ? { photo } : {}),
      ...(it.links?.youtube ? { video: it.links.youtube } : {}),
      ...(typeof f.lat === 'number' && typeof f.lng === 'number' ? { lat: f.lat, lng: f.lng } : {}),
      published: it.date,
      siteId: id,
    });
  }
  const prev = await readFile(OUT_JSON, 'utf8').catch(() => '');
  // The day a card first went on the site (Los Angeles), kept by job across runs: Fixar's Social
  // media tab reads it from /site-repairs.json (scripts/site-repairs-manifest.mjs).
  const laToday = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });
  const seen = new Map((prev ? JSON.parse(prev) : []).map((x) => [x.fixarJob, x.onSite]));
  for (const x of out) x.onSite = seen.get(x.fixarJob) || laToday;
  const next = JSON.stringify(out, null, 2) + '\n';
  if (prev === next) {
    console.log(`[live-repairs] no change (${out.length} cards)`);
    return;
  }
  await writeFile(OUT_JSON, next);
  console.log(`[live-repairs] wrote ${out.length} cards`);
}

main().catch((err) => {
  console.warn(`[live-repairs] failed, keeping existing data: ${err.message}`);
});
