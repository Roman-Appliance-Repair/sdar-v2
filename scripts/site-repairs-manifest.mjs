#!/usr/bin/env node
// scripts/site-repairs-manifest.mjs — after `astro build`, write dist/site-repairs.json: every LIVE
// repair card (src/data/live-repairs.json, the ones that came from Fixar's social posts), the day it
// first went on the site, and the pages it actually landed on.
//
// Pages are read from the built HTML (`data-repair` on each card in RecentRepairs.astro and
// ServiceRecentRepairs.astro), so the list is what a visitor really sees. The marker is the short id
// of the Fixar post, never the job number. Read by Fixar's Social media tab («Website» row of
// Same Day Appliance Repair, owner 2026-12-12).
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const DIST = join(ROOT, 'dist');

async function* htmlFiles(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

const cards = JSON.parse(await readFile(join(ROOT, 'src/data/live-repairs.json'), 'utf8').catch(() => '[]'));
const pages = new Map();
for await (const file of htmlFiles(DIST)) {
  const html = await readFile(file, 'utf8');
  if (!html.includes('data-repair=')) continue;
  const rel = relative(DIST, file).split(sep).join('/');
  const path = '/' + rel.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1]?.replace(/&amp;/g, '&').replace(/&#39;/g, "'").trim() || path;
  for (const m of html.matchAll(/data-repair="([^"]+)"/g)) {
    if (!pages.has(m[1])) pages.set(m[1], []);
    if (!pages.get(m[1]).some((p) => p.path === path)) pages.get(m[1]).push({ path, title });
  }
}

const items = cards.filter((c) => c.siteId).map((c) => ({
  id: c.siteId,
  published: c.onSite || null,
  title: [c.brand, c.appliance].filter(Boolean).join(' ') + (c.model ? ` (${c.model})` : ''),
  area: c.area || null,
  outcome: c.outcome,
  pages: (pages.get(c.siteId) || []).sort((a, b) => a.path.localeCompare(b.path)),
}));
await writeFile(join(DIST, 'site-repairs.json'), JSON.stringify({ site: 'samedayappliance.repair', generated_at: new Date().toISOString(), items }, null, 2));
console.log(`[site-repairs-manifest] ${items.length} cards, ${items.filter((i) => i.pages.length).length} on pages`);
