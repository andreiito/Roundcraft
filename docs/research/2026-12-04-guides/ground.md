# Ground truth, measured 2026-12-04

Our own numbers and our own code. Where a source later disagrees with this, this wins
for our context.

## Traffic

Cloudflare, 7-day window (short windows only — long ones round to tens and drop days):

| day | pv | visits |
|---|---|---|
| 2026-11-28 | 6 | 4 |
| 2026-11-29 | 4 | 3 |
| 2026-11-30 | 2 | 2 |
| 2026-12-01 | 7 | 5 |
| 2026-12-02 | 22 | 10 |
| 2026-12-03 | 9 | 5 |
| 2026-12-04 | 15 | 12 |

**65 pv / 41 visits = ~9 pv/day.** Flat against October. Bots excluded.

## Search Console, 2026-09-02 -> 2026-12-01

- Web: 40 clicks, 548 impressions, CTR 7.3%, average position **6.2**. Indexed 101/112.
- **77 of 87 identified impressions are brand** (`roundcraft`, `round craft`).
- Generic demand exists but we are invisible for it: `website for tapestry crochet` pos 54.
- **Images: 137 impressions, 0 clicks, average position 65.9**, queries almost all Spanish
  and generic. Largest non-brand query on the whole site:
  `tapestry crochet patrones gratis`, 28 impressions, **position 81.5**.

Reading: the bottleneck is **demand reaching us**, not ranking and not indexing.

## AdSense, current state in code

- `ADSENSE_CLIENT = 'ca-pub-4121950303983551'` — the account exists. The script loads
  site-wide, but only for the verification meta tag and the EEA consent message.
- Auto ads are OFF. `AD_SLOTS.patternDetail` is `''`, so `AdUnit.astro` renders nothing.
- `ADS_PATHS = /^\/(es\/)?(studio|patterns)(\/|$)/` — a new `/guides` path is NOT covered.
- `AdUnit.astro` already exists, hand-placed, and documents its own rule: never beside a
  download or "open in app" button.
- Rejected for "low value content" when pattern pages were image + ~60 words. Since
  2026-10-26 they are ~2,500 words, but **programmatically generated** row by row.

## Measurement — better than assumed

- `playUrl(campaign)` in `src/data/site.ts` stamps every Play Store link with an
  **install-referrer UTM**. Installs are therefore attributable per campaign in Play
  Console Acquisition **without GA4**. A guide can carry its own campaign name.
- Clarity live (`y4wpvztheu`): sees UTMs, heatmaps, recordings.
- GA4 empty. Cloudflare discards query strings.
- `TRACKED = ['pdf_download','rcpattern_download','open_in_app','play_store']` via
  `data-track` attributes — but these need `gtag`, which is absent, so today they land
  nowhere except Clarity's click maps.

## Content assets nobody else has

- `computeQuote()`: `(hours x rate) + materials`, margin applied on that subtotal.
- `TEMPLATES` in the app, real estimates:

  | piece | hours S/M/L | yarn |
  |---|---|---|
  | beanie | 4 / 6 / 8 | 100-200 g |
  | scarf | 6 / 10 / 14 | 200-400 g |
  | amigurumi | 4 / 8 / 14 | 80-250 g + stuffing + eyes |
  | sweater | 30 / 45 / 60 | 500-1000 g |
  | blanket | 25 / 45 / 70 | 800-2000 g |

- 46 published patterns with real stitch counts and yarn tables.
- `QuoteCard.astro` is a **static illustration** of the calculator, not a working tool.

## Site shape as a reviewer sees it

Nav: Features, Pricing, Patterns, Studio. **No About page, no Guides.**
Pages: home, 46 pattern pages, studio, pricing, brand, developer, support, 3 legal.
Editorial content: **zero**.

## Precedent to inherit, not reinvent

`src/data/copyRules.mjs` already splits copy rules in two, and says why:

> Only countable things are hard. Tone is not enforceable without false positives, and a
> build that fails on style gets worked around rather than obeyed, so tone belongs to the
> pattern-copy skill and to the soft report.

Hard rules live in `copyRules.mjs` (thrown by `expand()` in `patterns.ts`), soft ones are
reported by `scripts/check-copy.mjs`. The guides skill should follow the same split.

## Audience, from roundcraft/docs/POSITIONING.md

Women 25-55, Mexico / Spain / LatAm, selling 5-50 pieces a month, accounts kept in a phone
note or nowhere, **"no sabe cuánto cuesta su tiempo y suele cobrar barato"**. That sentence
is the editorial thesis of the whole section.
