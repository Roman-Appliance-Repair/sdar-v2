// src/lib/recent-repairs.ts
//
// Which REAL completed jobs (src/data/recent-repairs.ts) a city hub shows.
// City stage 2, 2026-10-08.
//
//   1. The city's own jobs, newest first, at most RECENT_OWN_MAX.
//   2. No job on record for the city → up to RECENT_NEARBY_MAX jobs from the nearest
//      cities that have a page (src/lib/nearby.ts — same distance rule, never beyond
//      its 40-mile radius), one per city first, under a "nearby" heading, each card
//      labelled with the job's real city / neighborhood.
//   3. Nothing within reach → the block is not rendered at all.
// A job is never presented as coming from the page's own city unless it does.

import { RECENT_REPAIRS, type RecentRepair } from '../data/recent-repairs';
import { EXTRA_REPAIRS } from '../data/recent-repairs-extra';
import LIVE_REPAIRS from '../data/live-repairs.json';
import { CITIES } from '../data/cities';
import { cityDisplayName, getNearbyCities } from './nearby';

export const RECENT_OWN_MAX = 4;
export const RECENT_NEARBY_MAX = 3;

export type RepairMode = 'own' | 'nearby' | 'none';

export interface PlacedRepair extends RecentRepair {
  /** Slug of the city hub this job belongs to (its real city); '' when the city has no page. */
  citySlug: string;
}

// ── Live cards (2026-12-11) ─────────────────────────────────────────────────
// src/data/live-repairs.json is refreshed nightly from the posts we publish to social media
// (scripts/fetch-live-repairs.mjs). A card lands on a city hub ONLY when its job's real city is
// that hub: exact name match, or an LA neighborhood written as "... Los Angeles" → /los-angeles/.
// A city without a page is never filed under a neighbour (same rule as the static list) — such a
// card still shows on its service hub, labelled with its real city. The same job in both lists →
// the live card wins (it has the photo and the newer text).

interface LiveRepair extends RecentRepair { lat?: number; lng?: number; published?: string }

const norm = (s: string) => s.toLowerCase().replace(/,?\s*(ca|california|la)$/i, '').replace(/[^a-z]+/g, ' ').trim();
const CITY_BY_NAME = new Map<string, string>();
for (const c of CITIES) {
  CITY_BY_NAME.set(norm(c.name), c.slug);
  CITY_BY_NAME.set(norm(cityDisplayName(c)), c.slug);
}

/** City hub of a real place name, or '' when we have no page for it. Pure — tested. */
export function slugForArea(area: string): string {
  const n = norm(area || '');
  if (!n) return '';
  const hit = CITY_BY_NAME.get(n);
  if (hit) return hit;
  if (/\blos angeles$/.test(n) && CITY_BY_NAME.has('los angeles')) return CITY_BY_NAME.get('los angeles')!;
  return '';
}

// The nightly summary sometimes talks about its own source ("The post does not say whether…").
// Customers must not read that: such sentences are dropped, and a card left without a problem or
// a work line is not shown.
const SOURCE_TALK = /\b(the|this) (social )?(post|caption|video|transcript|listing) (does|did|do|says|said|describes|mentions|states|shows|only|is|was)\b/i;
const customerText = (s?: string): string =>
  (s ?? '').split(/(?<=[.!?])\s+/).filter((x) => !SOURCE_TALK.test(x)).join(' ').trim();

const LIVE: LiveRepair[] = (LIVE_REPAIRS as LiveRepair[]).map((r) => ({
  ...r,
  symptom: customerText(r.symptom),
  work: customerText(r.work),
  ...(r.finding ? { finding: customerText(r.finding) } : {}),
})).filter((r) => r.symptom && r.work && r.appliance);
const liveJobs = new Set(LIVE.map((r) => r.fixarJob));

const MERGED: Record<string, RecentRepair[]> = {};
// A job already filed by hand (e.g. "North Hills, LA" under /los-angeles/) keeps that hub.
const STATIC_SLUG = new Map<string, string>();
for (const [slug, list] of Object.entries(RECENT_REPAIRS)) {
  for (const r of list) STATIC_SLUG.set(r.fixarJob, slug);
  MERGED[slug] = list.filter((r) => !liveJobs.has(r.fixarJob));
}
const UNPLACED: RecentRepair[] = [];
for (const r of LIVE) {
  const { lat: _lat, lng: _lng, published: _p, ...card } = r;
  const slug = slugForArea(r.area) || STATIC_SLUG.get(r.fixarJob) || '';
  if (slug) (MERGED[slug] ??= []).push(card);
  else if (r.area) UNPLACED.push(card);
}

const byDateDesc = (a: RecentRepair, b: RecentRepair) =>
  b.date.localeCompare(a.date) || Number(!!b.photo) - Number(!!a.photo);

function jobsOf(slug: string): PlacedRepair[] {
  return [...(MERGED[slug] ?? [])].sort(byDateDesc).map((r) => ({ ...r, citySlug: slug }));
}

export function repairsForCity(slug: string): { mode: RepairMode; repairs: PlacedRepair[] } {
  if (!CITIES.some((c) => c.slug === slug)) throw new Error(`[recent-repairs] unknown city slug "${slug}"`);
  const own = jobsOf(slug);
  if (own.length) return { mode: 'own', repairs: own.slice(0, RECENT_OWN_MAX) };

  // Every page-city inside the nearby radius, nearest first (same ranking as the pills).
  const near = getNearbyCities(slug, CITIES.length).map((c) => jobsOf(c.slug)).filter((j) => j.length);
  const picked: PlacedRepair[] = [];
  // Round-robin: the newest job of each nearest city, then the second ones, and so on.
  for (let round = 0; picked.length < RECENT_NEARBY_MAX; round++) {
    let added = false;
    for (const jobs of near) {
      if (picked.length >= RECENT_NEARBY_MAX) break;
      if (jobs[round]) { picked.push(jobs[round]); added = true; }
    }
    if (!added) break;
  }
  return { mode: picked.length ? 'nearby' : 'none', repairs: picked };
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August',
  'September', 'October', 'November', 'December'];

/** "2026-09" → "September 2026". */
export function monthLabel(ym: string): string {
  const [y, m] = ym.split('-').map(Number);
  if (!y || !m || m < 1 || m > 12) throw new Error(`[recent-repairs] bad date "${ym}" (want YYYY-MM)`);
  return `${MONTHS[m - 1]} ${y}`;
}

// ── Service hubs (2026-12-05) ───────────────────────────────────────────────
// The same real jobs, picked by appliance type for a service hub (/services/dryer-repair/,
// /commercial/fryer-repair/…). Residential hubs show residential jobs only, commercial hubs
// commercial jobs only. Each card keeps its REAL city and links to that city's hub. No match
// → the block is not rendered; it is never padded with another appliance's jobs.

export const SERVICE_RECENT_MAX = 4;

export interface ServiceMatch {
  /** Tested against the job's `appliance` (case-insensitive). */
  include: RegExp;
  exclude?: RegExp;
  commercial: boolean;
}

/** Hub path → which jobs belong there. A hub missing here shows no block. */
export const SERVICE_MATCH: Record<string, ServiceMatch> = {
  '/services/dryer-repair/': { include: /dryer/i, commercial: false },
  '/services/washer-repair/': { include: /\bwasher/i, commercial: false },
  '/services/laundry-repair/': { include: /\bwasher|dryer/i, commercial: false },
  '/services/stackable-washer-dryer-repair/': { include: /stackable|combo|washer\/dryer|dryer and washer/i, commercial: false },
  '/services/refrigerator-repair/': { include: /refrigerator/i, commercial: false },
  '/services/built-in-refrigerator-repair/': { include: /built-in (refrigerator|freezer)/i, commercial: false },
  '/services/freezer-repair/': { include: /freezer/i, commercial: false },
  '/services/ice-maker-repair/': { include: /ice maker|ice machine/i, commercial: false },
  '/services/dishwasher-repair/': { include: /dishwasher/i, commercial: false },
  '/services/oven-repair/': { include: /oven/i, exclude: /microwave|pizza/i, commercial: false },
  '/services/wall-oven-repair/': { include: /wall oven|double oven/i, commercial: false },
  '/services/range-repair/': { include: /range/i, exclude: /hood/i, commercial: false },
  '/services/stove-repair/': { include: /range|stove/i, exclude: /hood/i, commercial: false },
  '/services/cooktop-repair/': { include: /cooktop/i, commercial: false },
  '/services/microwave-repair/': { include: /microwave/i, commercial: false },
  '/services/wine-cooler-repair/': { include: /wine cooler/i, commercial: false },
  '/services/wine-cellar-cooling-repair/': { include: /wine cellar/i, commercial: false },
  '/services/wine-cellar-repair/': { include: /wine cellar/i, commercial: false },
  '/services/trash-compactor-repair/': { include: /trash compactor/i, commercial: false },
  '/services/fireplace-repair/': { include: /fireplace/i, commercial: false },
  '/commercial/dryer-repair/': { include: /dryer/i, commercial: true },
  '/commercial/washer-repair/': { include: /\bwasher/i, commercial: true },
  '/commercial/laundry-repair/': { include: /\bwasher|dryer/i, commercial: true },
  '/commercial/dishwasher-repair/': { include: /dishwasher/i, commercial: true },
  '/commercial/oven-repair/': { include: /oven|broiler/i, exclude: /microwave/i, commercial: true },
  '/commercial/stove-repair/': { include: /range|stove/i, exclude: /hood/i, commercial: true },
  '/commercial/fryer-repair/': { include: /fryer/i, commercial: true },
  '/commercial/griddle-repair/': { include: /griddle/i, commercial: true },
  '/commercial/grill-repair/': { include: /grill|broiler/i, commercial: true },
  '/commercial/mixer-repair/': { include: /mixer/i, commercial: true },
  '/commercial/slicer-repair/': { include: /slicer/i, commercial: true },
  '/commercial/slushie-machine-repair/': { include: /frozen drink|slush/i, commercial: true },
  '/commercial/holding-cabinet-repair/': { include: /warmer|holding/i, commercial: true },
};

/** Every real job we can show: curated city list + live cards + the CRM extras (topic pages only). */
function allJobs(): PlacedRepair[] {
  const seen = new Set<string>();
  return [
    ...Object.keys(MERGED).flatMap((slug) => jobsOf(slug)),
    ...UNPLACED.map((r) => ({ ...r, citySlug: '' })),
    ...EXTRA_REPAIRS.map((r) => ({ ...r, citySlug: slugForArea(r.area) })),
  ].filter((r) => !seen.has(r.fixarJob) && !!seen.add(r.fixarJob));
}

export function repairsForService(path: string): PlacedRepair[] {
  const m = SERVICE_MATCH[path];
  if (!m) return [];
  return allJobs()
    .filter((r) => !!r.commercial === m.commercial && m.include.test(r.appliance) && !(m.exclude?.test(r.appliance)))
    // Newest month first; inside a month, a card with a real job photo first.
    .sort((a, b) => b.date.localeCompare(a.date) || Number(!!b.photo) - Number(!!a.photo))
    .slice(0, SERVICE_RECENT_MAX);
}

// ── Topic blocks (2026-12-27) ───────────────────────────────────────────────
// Brand, county, sub-service, commercial and outdoor pages. They replaced the invented
// "recent repairs" cards those pages carried. The page says what it is about; a page with
// no matching job shows no block, and the first matching job in the feed brings it back.

export interface TopicMatch {
  /** Brand names as written on the job, any case ("GE" also matches "GE Monogram"). */
  brand?: string | string[];
  include?: RegExp;
  exclude?: RegExp;
  commercial?: boolean;
  /** County slug from src/data/cities.ts. */
  county?: string;
}

export function repairsForTopic(m: TopicMatch): PlacedRepair[] {
  const brands = m.brand ? [m.brand].flat().map((b) => b.toLowerCase()) : null;
  const countyOf = (slug: string) => CITIES.find((c) => c.slug === slug)?.county;
  return allJobs()
    .filter((r) => {
      const b = (r.brand ?? '').toLowerCase();
      if (brands && !brands.some((x) => b === x || b.startsWith(`${x} `))) return false;
      if (m.commercial !== undefined && !!r.commercial !== m.commercial) return false;
      if (m.include && !m.include.test(r.appliance)) return false;
      if (m.exclude && m.exclude.test(r.appliance)) return false;
      return !m.county || countyOf(r.citySlug) === m.county;
    })
    // Finished repairs first, then newest, then the ones with a real job photo.
    .sort((a, b) => Number(b.outcome === 'repaired') - Number(a.outcome === 'repaired')
      || b.date.localeCompare(a.date) || Number(!!b.photo) - Number(!!a.photo))
    .slice(0, SERVICE_RECENT_MAX);
}
