// src/data/press.ts
//
// "As featured in" — articles in which Roman Abysov / Same Day Appliance Repair is
// actually named. Rendered by src/components/AsFeatured.astro.
//
// RULES (owner, 19.10.2026)
//   - Only articles that are LIVE and name us. Verify the page before adding.
//   - Outlet name as text (wordmark), never the outlet's logo file: we have no
//     permission to use their trademarks as images.
//   - `role` is copied from how the article credits us — do not upgrade it.
//   - No quotes from the article here (their copyright) — the link carries the reader.
//   - No Review / AggregateRating schema for this block.
//   - EDITORIAL ONLY. Paid / branded / affiliate placements never go here, even
//     when they name us: "As featured in" would then claim coverage we bought.
//     Not listed for that reason (checked 11.12.2026): Times of San Diego
//     (branded content, "commissioned and paid for by Same Day Appliance Repair"),
//     Newport Beach Independent ("Affiliate Content"). Not listed until checked:
//     Larchmont Buzz ("Fridge Quit? Same Day Appliance Repair Comes Today" reads as
//     an advertorial) and re-thinkingthefuture.com — both answered 403 to a fetch.

export interface PressMention {
  outlet: string;
  title: string;
  url: string;
  /** Publication date, YYYY-MM-DD. */
  date: string;
  /** How the article credits us, verbatim. */
  role: string;
}

export const PRESS: PressMention[] = [
  {
    outlet: 'Martha Stewart',
    title: 'Can You Wash Knives in Dishwashers?',
    url: 'https://www.marthastewart.com/can-you-wash-knives-in-dishwasher-12171753',
    date: '2026-10-17',
    role: 'Roman Abysov, owner of Same Day Appliance Repair in Los Angeles'
  },
  {
    outlet: 'Chowhound',
    title: '10 Benefits Of Using A Gas Grill Over Charcoal',
    url: 'https://www.chowhound.com/2263678/gas-grill-benefits-vs-charcoal/',
    date: '2026-09-24',
    role: 'Roman Abysov, owner of Same Day Appliance Repair in Los Angeles'
  },
  {
    // MoneyLion article (moneylion.com/trending/money/ways-to-lower-your-monthly-utility-costs),
    // syndicated on AOL the same day. One entry, not two: it is one article.
    outlet: 'AOL',
    title: '7 Ways To Lower Your Monthly Utility Costs Without Major Home Upgrades in 2027',
    url: 'https://www.aol.com/articles/7-ways-lower-monthly-utility-200022000.html',
    date: '2026-11-26',
    role: 'Roman Abysov, owner of Same Day Appliance Repair'
  }
];

/** Newest first. */
export function pressMentions(): PressMention[] {
  return [...PRESS].sort((a, b) => b.date.localeCompare(a.date));
}
