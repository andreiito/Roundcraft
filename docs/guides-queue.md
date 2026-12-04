# Guide queue

Two a month. The date is the commitment; the topic can change.

A cadence with no queue and no owner is the first thing to lapse: the sibling
`pattern-copy` skill records its own standard dying inside a week because it lived
somewhere nothing enforced it.

**Every entry is re-probed through all three gates before it is written.** See the
`guide-writing` skill, §2. A probe from a month ago is not a probe.

| slot | topic | state |
|---|---|---|
| 2026-12-04 | Cuánto cobrar por un amigurumi de 20 cm | **published** |
| 2026-12-18 | Cuánto se tarda en tejer una bufanda / manta / suéter / gorro | next |
| 2027-01-08 | Cuánto cobrar por hora de tejido a crochet | queued |
| 2027-01-22 | Cuánto cobrar por un amigurumi de 30 cm | queued |

## Not yet, and why

- **Per-country guides (Chile, Colombia, Perú, Argentina).** They need that country's
  own observed listings, local yarn prices and wage floor. Without them they are
  doorway pages, which Google names explicitly. Do not write one from a currency
  conversion.
- **English mirrors.** Only once Spanish ranks. Hostinger holds the English head term
  at DR~90 and a dozen funded tool sites hold the tail.
- **App how-tos.** They belong in `/ayuda`, not here.

## Open decisions

- **Discovery.** `/es/guides/` is in the sitemap but is linked from nowhere. The
  options are a top-level nav entry (thin while there is one guide) or links from the
  46 pattern pages, which are the only pages on the site with impressions. Decide at
  2-3 guides.
- **`ADS_PATHS`** in `src/data/analytics.ts` excludes `/guides`. Deliberate for now:
  AdSense was deprioritised on 2026-12-04 when the decision was taken to leave the
  pattern pages unchanged.

## Scorecard, due 14 days and 6 weeks after each publish

Indexed y/n · first-impression date · distinct non-brand queries · did impressions
arrive on the **probed** phrase · Clarity scroll depth · Play clicks per pageview.

Impressions and clicks reported **separately**: an AI Overview absorbs clicks while
impressions keep rising, and `cuanto cobrar por un amigurumi de 20 cm` already fires
one.

**Kill criterion at 6 weeks:** not indexed, or zero non-brand impressions, means
diagnose before writing the next.

**Baseline the section is judged against** (2026-09-02 → 2026-12-01, whole site):
40 clicks, 548 impressions, CTR 7.3%, average position 6.2, 101/112 indexed,
77/87 identified impressions brand.
