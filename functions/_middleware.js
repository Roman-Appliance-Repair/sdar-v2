// Visit tracker (owner decision 11.12.2026).
//
// Search Console shows click bots on the range-hood pages since 01.11.2026:
// desktop, USA, 1 impression = 1 click at positions 50-90, twice a week, and
// zero sessions in GA4. This logs who actually arrives, so we can see the IPs,
// networks and browsers behind it.
//
// What is logged: HTML page requests that come from a Google search page, plus
// every request to a page with "hood" in its path. Nothing else. The page is
// always served first and the log is written after it (waitUntil), so a KV
// failure can never break the site.
//
// Where: KV SDAR_CHAT, keys "trk:<time36>:<rand>", everything in key metadata
// (so one list call reads it all), expires after 30 days.
// Read: npx wrangler kv key list --namespace-id 61d20823e9e6417a8f9669b5dccbe604 --prefix trk:

const SKIP_EXT = /\.(?:js|mjs|css|png|jpe?g|webp|avif|gif|svg|ico|woff2?|ttf|otf|xml|txt|json|map|mp4|webm|mov|pdf|webmanifest)$/i;
const HOOD = /hood/i;
const FROM_GOOGLE = /^https?:\/\/(?:www\.)?google\.[a-z.]+\//i;
// Search engine crawlers announce themselves; they are not the bots we are looking for.
const KNOWN_CRAWLER = /googlebot|google-inspectiontool|adsbot-google|bingbot|duckduckbot|yandex|baiduspider|applebot|ahrefsbot|semrushbot|mj12bot|dotbot|petalbot/i;
const TTL = 30 * 24 * 3600;

const cut = (s, n) => (s ? String(s).slice(0, n) : '');

export async function onRequest(context) {
  const res = await context.next();
  try {
    const { request, env } = context;
    if (!env.SDAR_CHAT || request.method !== 'GET') return res;
    const url = new URL(request.url);
    const path = url.pathname;
    if (path.startsWith('/api/') || path.startsWith('/_astro/') || SKIP_EXT.test(path)) return res;

    const h = request.headers;
    const ref = h.get('referer') || '';
    const fromGoogle = FROM_GOOGLE.test(ref);
    if (!fromGoogle && !HOOD.test(path)) return res;
    const ua = h.get('user-agent') || '';
    if (!fromGoogle && KNOWN_CRAWLER.test(ua)) return res;

    const cf = request.cf || {};
    const rec = {
      t: new Date().toISOString(),
      p: cut(path + url.search, 160),
      ip: h.get('cf-connecting-ip') || '',
      co: cf.country || '',
      rg: cut(cf.region, 30),
      ci: cut(cf.city, 30),
      asn: cf.asn || 0,
      org: cut(cf.asOrganization, 50),
      colo: cf.colo || '',
      ua: cut(ua, 220),
      ref: cut(ref, 120),
      al: cut(h.get('accept-language'), 40),
      chua: cut(h.get('sec-ch-ua'), 90),
      plat: cut(h.get('sec-ch-ua-platform'), 20),
      sfs: cut(h.get('sec-fetch-site'), 15),
      http: cf.httpProtocol || '',
      tls: cf.tlsVersion || '',
      st: res.status,
    };
    const key = `trk:${Date.now().toString(36)}:${Math.random().toString(36).slice(2, 8)}`;
    context.waitUntil(
      env.SDAR_CHAT.put(key, '1', { expirationTtl: TTL, metadata: rec }).catch(() => {})
    );
  } catch {
    // Logging must never affect the page.
  }
  return res;
}
