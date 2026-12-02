// functions/recent-repairs/index.ts — fills the prerendered /recent-repairs/ shell with live cases.
//
// The cases are posts that already went out on our Instagram / Facebook / YouTube / Google
// profiles; the feed lives in the CRM (Fixar) and drops posts with star counts, superlatives or
// authorization wording. The page itself is static; this function swaps the placeholder inside
// #recent-repairs-feed for server-rendered cards, so crawlers read real HTML and a new job shows up
// without a rebuild. Feed down or empty → the static placeholder stays, the page still renders.

const FEED = "https://my.samedayappliance.repair/api/public/recent-repairs?brand=sdar&limit=30";
const TTL = 3600;

interface Item { id: string; date: string; unit?: string | null; text: string; images: string[]; links: Record<string, string> }

const LINK_LABEL: Record<string, string> = { google: "On Google", youtube: "Watch on YouTube", instagram: "On Instagram", facebook: "On Facebook" };

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const safeUrl = (u: string) => (/^https:\/\//.test(u) ? esc(u) : "");

function dateLabel(iso: string): string {
  const d = new Date(iso);
  return isNaN(d.getTime()) ? "" : d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "America/Los_Angeles" });
}

function card(it: Item): string {
  const paras = it.text.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean)
    .map((p) => `<p>${esc(p).replace(/\n/g, "<br>")}</p>`).join("");
  const alt = esc(it.unit ? `${it.unit} repair` : "Appliance repair");
  const photos = it.images.map(safeUrl).filter(Boolean)
    .map((u, i) => `<img src="${u}" alt="${alt} — photo ${i + 1}" loading="lazy" decoding="async" width="600" height="600">`).join("");
  const links = Object.entries(it.links ?? {}).filter(([k, u]) => LINK_LABEL[k] && safeUrl(u))
    .map(([k, u]) => `<a href="${safeUrl(u)}" rel="noopener" target="_blank">${LINK_LABEL[k]}</a>`).join("");
  return `<article class="rr-card">`
    + `<p class="rr-card__meta"><time datetime="${esc(it.date)}">${dateLabel(it.date)}</time></p>`
    + (it.unit ? `<h2 class="rr-card__unit">${esc(it.unit)}</h2>` : "")
    + `<div class="rr-card__text">${paras}</div>`
    + (photos ? `<div class="rr-card__photos">${photos}</div>` : "")
    + (links ? `<p class="rr-card__links">${links}</p>` : "")
    + `</article>`;
}

async function feedHtml(ctx: { waitUntil: (p: Promise<unknown>) => void }): Promise<string | null> {
  const cache = (caches as unknown as { default: Cache }).default;
  const key = new Request(FEED);
  let res = await cache.match(key);
  if (!res) {
    const live = await fetch(FEED, { headers: { accept: "application/json" } }).catch(() => null);
    if (!live || !live.ok) return null;
    res = new Response(await live.text(), { headers: { "content-type": "application/json", "cache-control": `public, max-age=${TTL}` } });
    ctx.waitUntil(cache.put(key, res.clone()));
  }
  const data = (await res.json().catch(() => null)) as { items?: Item[] } | null;
  const items = (data?.items ?? []).filter((x) => x && typeof x.text === "string" && x.text.trim() && Array.isArray(x.images) && x.images.length > 0);
  return items.length ? items.map(card).join("") : null;
}

export const onRequestGet = async (context: {
  request: Request; next: () => Promise<Response>; waitUntil: (p: Promise<unknown>) => void;
}): Promise<Response> => {
  const page = await context.next();
  if (!page.ok || !(page.headers.get("content-type") ?? "").includes("text/html")) return page;
  const html = await feedHtml(context).catch(() => null);
  if (!html) return page;
  const out = new HTMLRewriter().on("#recent-repairs-feed", { element(el) { el.setInnerContent(html, { html: true }); } }).transform(page);
  const headers = new Headers(out.headers);
  headers.set("cache-control", "public, max-age=600");
  return new Response(out.body, { status: out.status, headers });
};
