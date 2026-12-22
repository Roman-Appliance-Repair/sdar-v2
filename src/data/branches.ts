// src/data/branches.ts
//
// SINGLE SOURCE OF TRUTH for all 10 service locations.
//
// CRITICAL RULE — DO NOT VIOLATE:
//   Only `physical_pin` type may render a public street address — and since
//   2026-09-23 NO branch carries one: West Hollywood runs as a service-area
//   business too (GBP address hidden after the "Business Profile doesn't
//   exist" suspension; the site must match the GBP). WeHo keeps city + ZIP only.
//   `service_area` type MUST NEVER expose street address publicly anywhere
//   (homepage, footer, branch page, schema, hero, anywhere).
//   Violations risk GBP suspension under Google SAB guidelines.
//
// See: wiki/decisions/branch-types-and-public-nap-rules.md

export type LocationType = 'physical_pin' | 'service_area';

export type GBPStatus =
  | 'verified_pin'   // GBP verified with public street address (storefront)
  | 'verified_sab'   // GBP verified as Service Area Business (no public address)
  | 'unverified'     // GBP not yet verified
  | 'pending';       // No GBP yet, no real phone yet

export type PhoneStatus =
  | 'active'   // Real working number
  | 'pending'; // Placeholder 555 — must be replaced before deploy

export interface BranchGeo {
  /** City center latitude — used for SVG map pins and serviceArea.geoMidpoint */
  cityCenterLat: number;
  /** City center longitude — same use */
  cityCenterLng: number;
  /** Service radius in miles for GeoCircle schema */
  serviceRadius: number;
}

export interface BranchAddress {
  /** Public street line. Currently unset on every branch (SAB-only site since 2026-09-23). */
  street?: string;
  city: string;
  state: 'CA';
  zip: string;
  /** Real geo coordinates of the actual address. ONLY used for physical_pin type. */
  lat?: number;
  lng?: number;
}

export interface Branch {
  /** URL slug for /branches/[slug] */
  slug: string;
  /** Short city name — used for legacy short-label displays (Footer city tag, etc.). */
  name: string;
  /** Full descriptive name for schema and titles */
  fullName: string;
  /** EXACT name as registered in Google Business Profile listing, with ", CA Location"
   *  suffix per Roman's canonical GMB table (2026-05-07).
   *  Used as the `name` field in LocalBusiness JSON-LD schema AND as the canonical
   *  legal label in BranchNAP `<h3>` rendering. CRITICAL for NAP consistency —
   *  must match GBP word-for-word. */
  gbpName: string;
  /** City label rendered in BranchNAP "Our [City] Location" heading.
   *  Always Title Case (e.g. 'West Hollywood'). */
  displayCity: string;
  /** True for all 7 service-area branches; false only for WeHo (physical_pin).
   *  Redundant with `type === 'service_area'` but explicit для component reads. */
  isServiceArea: boolean;
  /** Determines public address visibility. CRITICAL FIELD. */
  type: LocationType;
  /** GBP verification status */
  gbpStatus: GBPStatus;
  /** GBP CID URL for schema hasMap (only if verified) */
  gbpUrl?: string;
  /** Date GBP was verified, ISO format. For schema reference. */
  gbpVerifiedDate?: string;
  /** Aggregate rating from GBP (only for verified GBPs with reviews) */
  aggregateRating?: {
    ratingValue: number;
    reviewCount: number;
  };
  /** Local DID phone for this territory */
  phone: string;
  phoneStatus: PhoneStatus;
  /** Per-branch contact email. Used in schema and contact pages. */
  email: string;
  /** ONLY populate for type === 'physical_pin'. NEVER for service_area. */
  address?: BranchAddress;
  /** Internal-only address (IRS, business records). NEVER rendered publicly. */
  internalAddress?: BranchAddress;
  /** Geo data — used for SVG map pins and serviceArea schema */
  geo: BranchGeo;
  hours: {
    days: string;
    open: string;
    close: string;
  };
  /** County this branch primarily services */
  primaryCounty: 'los-angeles' | 'orange' | 'ventura' | 'san-bernardino' | 'riverside' | 'santa-barbara' | 'san-diego';
  /** All cities served by this branch (city slugs) */
  citiesServed: string[];
  /** Curated 3-4 neighborhood/city names to display on brand pages.
   *  Different from citiesServed (slugs): these are pre-formatted display strings
   *  for "areas served" subline in BrandBranchesGrid cards. Curated to avoid
   *  overlap with adjacent branches (e.g. WeHo doesn't display Beverly Hills
   *  since BH has its own branch). */
  displayAreas: string[];
  /** Neighborhoods the branch drives to, for the "we come to you" NAP line and
   *  the branch's JSON-LD areaServed. Set only where a branch has no public
   *  street address but still renders its own NAP block (West Hollywood). */
  serviceNeighborhoods?: string[];
  /** Branch-level sameAs URLs for LocalBusiness JSON-LD (per-branch entity
   *  cross-link signals). Verified GBPs use the maps.google place_id form
   *  (canonical). Branch-specific socials go here; org-wide socials (FB, YT)
   *  live on the Organization @graph node. WeHo additionally carries FB at
   *  branch level since the FB profile is anchored to the WeHo physical pin. */
  sameAs?: string[];
}

export const BRANCHES: Branch[] = [
  // ─────────────────────────────────────────────────
  // 1. WEST HOLLYWOOD — primary branch (type kept as physical_pin for
  //    HEADQUARTERS lookup; no public street address since 2026-09-23)
  // ─────────────────────────────────────────────────
  {
    slug: 'west-hollywood',
    name: 'West Hollywood',
    fullName: 'Same Day Appliance Repair — West Hollywood',
    gbpName: 'Same Day Appliance Repair',
    displayCity: 'West Hollywood',
    isServiceArea: false,
    type: 'physical_pin',
    gbpStatus: 'verified_pin',
    gbpUrl: 'https://share.google/MZH7ZdnIWHiAp8Zm3',
    gbpVerifiedDate: 'TODO_ROMAN_CONFIRM',
    phone: '(323) 870-4790',
    phoneStatus: 'active',
    email: 'support@samedayappliance.repair',
    // 2026-12-01 (owner): the GBP shows the street address publicly again
    // (8746 Rangely Ave, checked on Google Maps 01.12.2026), so the site matches it.
    // Was city + ZIP only from 2026-09-23 while the profile was blocked.
    address: {
      street: '8746 Rangely Ave',
      city: 'West Hollywood',
      state: 'CA',
      zip: '90048'
    },
    geo: {
      cityCenterLat: 34.0900,
      cityCenterLng: -118.3617,
      serviceRadius: 10
    },
    hours: { days: 'Mon-Sat', open: '08:00', close: '18:00' },
    primaryCounty: 'los-angeles',
    citiesServed: [
      'west-hollywood',
      'hollywood',
      'mid-wilshire',
      'fairfax',
      'hancock-park'
    ],
    displayAreas: ['West Hollywood', 'Hollywood', 'Hancock Park', 'Mid-Wilshire', 'Fairfax'],
    serviceNeighborhoods: ['West Hollywood', 'Hollywood', 'Fairfax', 'Hancock Park', 'Mid-City', 'Mid-Wilshire', 'Beverly Grove'],
    sameAs: [
      'https://www.google.com/maps/place/?q=place_id:0x80c2bf2c71272bf7:0xe64cb214ae1a8e7b',
      'https://www.facebook.com/profile.php?id=61577069941613',
      'https://www.youtube.com/@SameDayAppliance.Repair'
    ]
  },

  // ─────────────────────────────────────────────────
  // 8. BEVERLY HILLS — Service Area (unverified GBP)
  // (Numbered "8" historically — added 2026-04-26 evening per Roman.
  //  Placed between WeHo and LA in array since it shares LA County and
  //  is geographically adjacent to WeHo.)
  // ─────────────────────────────────────────────────
  {
    slug: 'beverly-hills',
    name: 'Beverly Hills',
    fullName: 'Same Day Appliance Repair — Beverly Hills',
    gbpName: 'Same Day Appliance Repair Beverly Hills',
    displayCity: 'Beverly Hills',
    isServiceArea: true,
    type: 'service_area',
    gbpStatus: 'unverified',
    phone: '(424) 248-1199',
    phoneStatus: 'active',
    email: 'beverlyhills@samedayappliance.repair',
    internalAddress: {
      street: '9465 Wilshire Blvd Ste 300',
      city: 'Beverly Hills',
      state: 'CA',
      zip: '90212'
    },
    geo: {
      cityCenterLat: 34.0736,
      cityCenterLng: -118.4004,
      serviceRadius: 8
    },
    hours: { days: 'Mon-Sat', open: '08:00', close: '18:00' },
    primaryCounty: 'los-angeles',
    citiesServed: [
      'beverly-hills'
    ],
    displayAreas: ['Beverly Hills', 'Beverly Glen', 'Trousdale Estates'],
    sameAs: [
      'https://www.youtube.com/@SameDayAppliance.Repair'
    ]
  },

  // ─────────────────────────────────────────────────
  // 2. LOS ANGELES — Service Area Business
  // ─────────────────────────────────────────────────
  {
    slug: 'los-angeles',
    name: 'Los Angeles',
    fullName: 'Same Day Appliance Repair',
    gbpName: 'Same Day Appliance Repair',
    displayCity: 'Los Angeles',
    isServiceArea: true,
    type: 'service_area',
    gbpStatus: 'verified_sab',
    gbpUrl: 'https://share.google/dBFQdBNMTF9W7og21',
    phone: '(424) 325-0520',
    phoneStatus: 'active',
    email: 'info@samedayappliance.repair',
    // address: undefined — SAB rule, NO public address
    internalAddress: {
      street: '11352 Elderwood St',
      city: 'Los Angeles',
      state: 'CA',
      zip: '90049'
    },
    geo: {
      cityCenterLat: 34.0522,
      cityCenterLng: -118.2437,
      serviceRadius: 25
    },
    hours: { days: 'Mon-Sat', open: '08:00', close: '18:00' },
    primaryCounty: 'los-angeles',
    citiesServed: [
      'los-angeles',
      'brentwood',
      'bel-air',
      'pacific-palisades',
      'santa-monica',
      'westwood',
      'century-city',
      'cheviot-hills',
      'west-los-angeles',
      'beverly-glen',
      'marina-del-rey',
      'playa-del-rey',
      'culver-city',
      'venice',
      'mar-vista',
      'agoura-hills',
      'burbank',
      'calabasas',
      'eagle-rock',
      'el-segundo',
      'encino',
      'glassell-park',
      'long-beach',
      'malibu',
      'manhattan-beach',
      'monrovia',
      'north-hollywood',
      'redondo-beach',
      'sherman-oaks',
      'studio-city',
      'tarzana',
      'toluca-lake',
      'torrance',
      'woodland-hills',
      'koreatown',
      'lakewood',
      'norwalk',
      'santa-clarita'
    ],
    displayAreas: ['Brentwood', 'Bel Air', 'Pacific Palisades', 'Santa Monica', 'Westwood', 'Century City', 'Culver City', 'Westside', 'Long Beach'],
    sameAs: [
      'https://www.google.com/maps/place/?q=place_id:0x6818dad7e2e70159:0x1127e79bbdbbfb24',
      'https://www.youtube.com/@SameDayAppliance.Repair'
    ]
  },

  // ─────────────────────────────────────────────────
  // 3. PASADENA — Service Area (unverified GBP)
  // ─────────────────────────────────────────────────
  {
    slug: 'pasadena',
    name: 'Pasadena',
    fullName: 'Same Day Appliance Repair — Pasadena',
    gbpName: 'Same Day Appliance Repair Pasadena',
    displayCity: 'Pasadena',
    isServiceArea: true,
    type: 'service_area',
    gbpStatus: 'unverified',
    phone: '(626) 376-4458',
    phoneStatus: 'active',
    email: 'pasadena-info@samedayappliance.repair',
    internalAddress: {
      street: '1205 Columbia Pl',
      city: 'Pasadena',
      state: 'CA',
      zip: '91105'
    },
    geo: {
      cityCenterLat: 34.1478,
      cityCenterLng: -118.1445,
      serviceRadius: 20
    },
    hours: { days: 'Mon-Sat', open: '08:00', close: '18:00' },
    primaryCounty: 'los-angeles',
    citiesServed: [
      'pasadena',
      'la-canada-flintridge',
      'south-pasadena',
      'glendale',
      'arcadia',
      'sierra-madre',
      'los-feliz',
      'alhambra',
      'san-marino',
      'san-gabriel',
      'monterey-park',
      'highland-park',
      'silver-lake',
      'atwater-village',
      'altadena',
      'temple-city',
      'pico-rivera',
      'whittier'
    ],
    displayAreas: ['Pasadena', 'Arcadia', 'South Pasadena', 'San Marino', 'Glendale', 'Burbank'],
    sameAs: [
      'https://www.youtube.com/@SameDayAppliance.Repair'
    ]
  },

  // ─────────────────────────────────────────────────
  // 4. THOUSAND OAKS — Service Area Business
  // ─────────────────────────────────────────────────
  {
    slug: 'thousand-oaks',
    name: 'Thousand Oaks',
    fullName: 'Same Day Appliance Repair — Thousand Oaks',
    gbpName: 'Same Day Appliance Repair Thousand Oaks',
    displayCity: 'Thousand Oaks',
    isServiceArea: true,
    type: 'service_area',
    gbpStatus: 'verified_sab',
    gbpUrl: 'https://share.google/DXrnBNy1purtECJTu',
    phone: '(424) 208-0228',
    phoneStatus: 'active',
    email: 'thousandoaks@samedayappliance.repair',
    internalAddress: {
      street: '1669 Tiburon Ct',
      city: 'Thousand Oaks',
      state: 'CA',
      zip: '91362'
    },
    geo: {
      cityCenterLat: 34.1706,
      cityCenterLng: -118.8376,
      serviceRadius: 25
    },
    hours: { days: 'Mon-Sat', open: '08:00', close: '18:00' },
    primaryCounty: 'ventura',
    citiesServed: [
      'thousand-oaks',
      'westlake-village',
      'agoura-hills',
      'camarillo',
      'moorpark',
      'newbury-park',
      'oak-park',
      'ojai',
      'oxnard',
      'simi-valley',
      'ventura'
    ],
    displayAreas: ['Thousand Oaks', 'Westlake Village', 'Newbury Park', 'Conejo Valley', 'Ventura'],
    sameAs: [
      'https://www.google.com/maps/place/?q=place_id:0x6af10f7fed7e00a9:0x947bbaeffac04b15',
      'https://www.youtube.com/@SameDayAppliance.Repair'
    ]
  },

  // ─────────────────────────────────────────────────
  // 5. IRVINE — Service Area (unverified GBP)
  // ─────────────────────────────────────────────────
  {
    slug: 'irvine',
    name: 'Irvine',
    fullName: 'Same Day Appliance Repair — Irvine',
    gbpName: 'Same Day Appliance Repair Irvine',
    displayCity: 'Irvine',
    isServiceArea: true,
    type: 'service_area',
    gbpStatus: 'unverified',
    phone: '(213) 401-9019',
    phoneStatus: 'active',
    email: 'irvine@samedayappliance.repair',
    internalAddress: {
      street: '53 Bellwind',
      city: 'Irvine',
      state: 'CA',
      zip: '92603'
    },
    geo: {
      cityCenterLat: 33.6846,
      cityCenterLng: -117.8265,
      serviceRadius: 25
    },
    hours: { days: 'Mon-Sat', open: '08:00', close: '18:00' },
    primaryCounty: 'orange',
    citiesServed: [
      'irvine',
      'newport-beach',
      'laguna-beach',
      'huntington-beach',
      'costa-mesa',
      'dana-point',
      'anaheim',
      'fullerton',
      'laguna-niguel',
      'mission-viejo',
      'san-clemente',
      'santa-ana',
      'tustin',
      'villa-park',
      'yorba-linda',
      'garden-grove',
      'cypress'
    ],
    displayAreas: ['Irvine', 'Newport Beach', 'Costa Mesa', 'Tustin', 'Orange County'],
    sameAs: [
      'https://www.youtube.com/@SameDayAppliance.Repair'
    ]
  },

  // ─────────────────────────────────────────────────
  // 6. RANCHO CUCAMONGA — Service Territory
  // Phone is a temporary placeholder (555 pattern); active on city pages
  // until Roman swaps in the real DID. T13-FIX flipped pending → active so
  // SB county cities show this number rather than fall back to MAIN_PHONE.
  // ─────────────────────────────────────────────────
  {
    slug: 'rancho-cucamonga',
    name: 'Rancho Cucamonga',
    fullName: 'Same Day Appliance Repair — Rancho Cucamonga',
    gbpName: 'Same Day Appliance Repair Rancho Cucamonga',
    displayCity: 'Rancho Cucamonga',
    isServiceArea: true,
    type: 'service_area',
    gbpStatus: 'pending',
    phone: '(909) 457-1030',
    phoneStatus: 'active',
    email: 'ranchocucamonga@samedayappliance.repair',
    internalAddress: {
      street: '9220 Haven Ave',
      city: 'Rancho Cucamonga',
      state: 'CA',
      zip: '91730'
    },
    geo: {
      cityCenterLat: 34.1064,
      cityCenterLng: -117.5931,
      serviceRadius: 25
    },
    hours: { days: 'Mon-Sat', open: '08:00', close: '18:00' },
    primaryCounty: 'san-bernardino',
    citiesServed: [
      'rancho-cucamonga',
      'chino-hills',
      'fontana',
      'loma-linda',
      'ontario',
      'redlands',
      'san-bernardino',
      'upland',
      'rialto'
    ],
    displayAreas: ['Rancho Cucamonga', 'Upland', 'Ontario', 'Fontana'],
    sameAs: [
      'https://www.youtube.com/@SameDayAppliance.Repair'
    ]
  },

  // ─────────────────────────────────────────────────
  // 7. RIVERSIDE — Service Territory (Riverside County)
  // Renamed from Temecula 2026-05-08 (Phase 1 schema-nap-fix-phase1):
  //   The (951) 577-3877 DID is registered to Riverside, not Temecula —
  //   branch identity now matches the registered service territory.
  //   Riverside city is a more central anchor for the Riverside County
  //   coverage that includes Corona, Moreno Valley, Norco, Eastvale,
  //   Temecula, Murrieta, Menifee, Lake Elsinore, Hemet.
  //   citiesServed retains all served slugs to preserve branch lookups
  //   for existing city pages; displayAreas narrowed to the new branch's
  //   primary anchor cities.
  // ─────────────────────────────────────────────────
  {
    slug: 'riverside',
    name: 'Riverside',
    fullName: 'Same Day Appliance Repair — Riverside',
    gbpName: 'Same Day Appliance Repair Riverside',
    displayCity: 'Riverside',
    isServiceArea: true,
    type: 'service_area',
    gbpStatus: 'pending',
    phone: '(951) 577-3877',
    phoneStatus: 'active',
    email: 'riverside@samedayappliance.repair',
    internalAddress: {
      street: '3610 Central Ave Ste 400',
      city: 'Riverside',
      state: 'CA',
      zip: '92506'
    },
    geo: {
      cityCenterLat: 33.9486,
      cityCenterLng: -117.3942,
      serviceRadius: 30
    },
    hours: { days: 'Mon-Sat', open: '08:00', close: '18:00' },
    primaryCounty: 'riverside',
    citiesServed: [
      'riverside',
      'corona',
      'moreno-valley',
      'norco',
      'eastvale',
      'temecula',
      'murrieta',
      'menifee',
      'lake-elsinore',
      'hemet'
    ],
    displayAreas: ['Riverside', 'Corona', 'Moreno Valley', 'Norco', 'Eastvale'],
    sameAs: [
      'https://www.youtube.com/@SameDayAppliance.Repair'
    ]
  },

  // ─────────────────────────────────────────────────
  // 9. SANTA BARBARA — Service Territory (Santa Barbara County)
  // Added 2026-08-06 (feat/santa-barbara Stage A — 9th branch, 6th county).
  //   Covers the South Coast corridor: Santa Barbara city anchor plus the
  //   Montecito / Hope Ranch estate belt, Goleta, Summerland, Carpinteria.
  //   SAB — NO public street address (WeHo stays the only physical_pin).
  //   City pillar pages for these slugs are Stage B — all six slugs sit in
  //   CITIES_WITHOUT_PAGES below until the .astro pages ship.
  // ─────────────────────────────────────────────────
  {
    slug: 'santa-barbara',
    name: 'Santa Barbara',
    fullName: 'Same Day Appliance Repair — Santa Barbara',
    gbpName: 'Same Day Appliance Repair Santa Barbara',
    displayCity: 'Santa Barbara',
    isServiceArea: true,
    type: 'service_area',
    gbpStatus: 'pending',
    phone: '(805) 500-0855',
    phoneStatus: 'active',
    email: 'santabarbara@samedayappliance.repair',
    geo: {
      cityCenterLat: 34.4208,
      cityCenterLng: -119.6982,
      serviceRadius: 20
    },
    hours: { days: 'Mon-Sat', open: '08:00', close: '18:00' },
    primaryCounty: 'santa-barbara',
    citiesServed: [
      'santa-barbara',
      'montecito',
      'goleta',
      'carpinteria',
      'summerland',
      'hope-ranch'
    ],
    displayAreas: ['Santa Barbara', 'Montecito', 'Goleta', 'Carpinteria'],
    sameAs: [
      'https://www.youtube.com/@SameDayAppliance.Repair'
    ]
  },

  // ─────────────────────────────────────────────────
  // 10. SAN DIEGO — Service Territory (San Diego County)
  // Added 2026-08-07 (feat/san-diego Stage A — 10th branch, 7th county).
  //   WAVE 1 footprint = North County Coastal + La Jolla only (recon
  //   wiki/briefings/san-diego-recon-2026-08-06.md: KD 0-13 openings).
  //   City of San Diego proper = Wave 2, announced 2026-09-17 (921xx routed
  //   in service-zone.ts). South Bay / East County (919xx) not claimed yet.
  //   SAB — NO public street address. No assigned technician name yet —
  //   content must use generic "our San Diego technicians" framing
  //   (factual-accuracy §10 has no SD row on purpose).
  //   All six city slugs sit in CITIES_WITHOUT_PAGES until pillars ship.
  // ─────────────────────────────────────────────────
  {
    slug: 'san-diego',
    name: 'San Diego',
    fullName: 'Same Day Appliance Repair — San Diego',
    gbpName: 'Same Day Appliance Repair San Diego',
    displayCity: 'San Diego',
    isServiceArea: true,
    type: 'service_area',
    gbpStatus: 'pending',
    phone: '(858) 667-7237',
    phoneStatus: 'active',
    email: 'sandiego@samedayappliance.repair',
    geo: {
      // Kearny Mesa, the city's geographic centre (2026-09-17). A 28-mile circle
      // keeps the Wave 1 coast (Carlsbad 26.8 mi) and reaches San Ysidro (18.8 mi).
      cityCenterLat: 32.8153,
      cityCenterLng: -117.1350,
      serviceRadius: 28
    },
    hours: { days: 'Mon-Sat', open: '08:00', close: '18:00' },
    primaryCounty: 'san-diego',
    citiesServed: [
      'la-jolla',
      'carlsbad',
      'del-mar',
      'rancho-santa-fe',
      'encinitas',
      'solana-beach'
    ],
    displayAreas: ['La Jolla', 'Carlsbad', 'Del Mar', 'Rancho Santa Fe'],
    sameAs: [
      'https://www.youtube.com/@SameDayAppliance.Repair'
    ]
  }
];

// ─────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────

/** Main HQ phone — TopBar, Hero CTA, Layout default */
export const MAIN_PHONE = '(424) 325-0520';

/** Main HQ phone in tel:-link format (e.g. for `<a href={`tel:${MAIN_PHONE_TEL}`}>`).
 *  Derived from MAIN_PHONE — keep these in lockstep. Used by brand placeholders + any
 *  surface that needs a phone tel: link without re-deriving the format inline. */
export const MAIN_PHONE_TEL = '+1' + MAIN_PHONE.replace(/\D/g, '');

/** Canonical telephone spelling for JSON-LD: E.164, no separators — exactly the
 *  shape the Google Business Profile card returns (+13238704790), and the shape
 *  Google itself uses for every listing. Digits are preserved verbatim; anything
 *  that is not a recognisable US number is returned unchanged. Display strings
 *  (hero, footer, tel: links) keep MAIN_PHONE / branch.phone — this is markup only. */
export function toE164(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10) return '+1' + digits;
  if (digits.length === 11 && digits.startsWith('1')) return '+' + digits;
  return phone;
}

/** Legal entity name — used in copyright line only.
 *  NAP/SSOT 2026-05-06: legal-entity STREET ADDRESS is no longer rendered
 *  anywhere on the site (it was the PMB mailing address, not a service
 *  address — caused NAP confusion). Since 2026-09-23 there is no public street
 *  address at all: WeHo's `address` is city + ZIP only (service-area business). */
export const LEGAL_ENTITY = 'HVAC 777 LLC';

/** The single physical pin — for primary LocalBusiness schema */
export const HEADQUARTERS = BRANCHES.find(b => b.type === 'physical_pin')!;

/** All 6 service area locations — for serviceArea-only LocalBusiness schema */
export const SERVICE_AREAS = BRANCHES.filter(b => b.type === 'service_area');

/** Total unique cities across all branches — should match cities.ts count */
export const TOTAL_CITIES_SERVED = new Set(
  BRANCHES.flatMap(b => b.citiesServed)
).size;

/** Get the branch that primarily services a given city */
export function getBranchForCity(citySlug: string): Branch | undefined {
  return BRANCHES.find(b => b.citiesServed.includes(citySlug));
}

/** Check if a phone number is a placeholder 555 fake */
export function isPlaceholderPhone(phone: string): boolean {
  return /\(\d{3}\)\s?555-\d{4}/.test(phone);
}

/** Convert miles to meters for schema GeoCircle (which expects meters) */
export function milesToMeters(miles: number): number {
  return Math.round(miles * 1609.344);
}

/** Cities in citiesServed that don't yet have .astro pages.
 *  These are tracked but NOT shown as clickable links on the homepage.
 *  When .astro pages are created, remove from this set. */
export const CITIES_WITHOUT_PAGES = new Set<string>([
  // WeHo
  'mid-wilshire', 'fairfax', 'hancock-park',
  // LA
  'century-city', 'cheviot-hills', 'beverly-glen',
  'playa-del-rey', 'venice', 'mar-vista',
  // Pasadena
  'sierra-madre', 'altadena',
  // Riverside (new entries 2026-05-08; pages not yet authored)
  'norco', 'eastvale',
  // Santa Barbara: all 6 city pillars shipped (Stage B+C, 2026-08-06) — none pending.
  // San Diego Wave 1: all 6 city pillars shipped (Stage B+C, 2026-08-07) — none pending.
]);

/** Returns citiesServed for a branch, but ONLY those with .astro pages on disk.
 *  Use this when generating clickable city lists on homepage / branch pages. */
export function getServeableCitiesForBranch(branch: Branch): string[] {
  return branch.citiesServed.filter(slug => !CITIES_WITHOUT_PAGES.has(slug));
}

/** Total cities with actual .astro pages — use for "{N} cities" displays */
export const TOTAL_CITIES_WITH_PAGES =
  Array.from(new Set(BRANCHES.flatMap(b => b.citiesServed)))
       .filter(slug => !CITIES_WITHOUT_PAGES.has(slug))
       .length;
