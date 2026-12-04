# Lens: distribution and spread

## THE CENTRAL CONFLICT

> **"Sellers don't search for selling help: 'cuanto cobrar por un tejido' ~ 0.3 index. The
> quote-calculator wedge is not SEO-discoverable in Spanish — it must be pushed, not
> found."** (Google Trends, pulled 2026-12-04)

And in its DON'T list: *"expect Spanish search traffic for pricing articles."*

This contradicts the competition lens ("cuanto cobrar por hora tejiendo is the softest
target") and the craft lens ("highest-intent query"). **It may not actually contradict
them: a SERP can be soft precisely because nothing searches it.**

If true, a pricing-led plan reproduces the exact failure our own Search Console already
diagnosed: *"el sitio rankea top-5 para consultas sin volumen."* Ranking #1 for nothing.

**This must be resolved before the draft. Flagged as the pivotal open question.**

Counterweight from the craft lens, pointing the other way: Marta Bluü's pricing posts
carry 428 and 301 comments. That is real demand — but **engagement demand, not search
demand**. The two are not interchangeable.

## Pinterest: most of what we believed is vendor folklore

- **There is no official "fresh pin" doctrine anywhere.** The 1-5/day rule is
  Tailwind/Pinboostr invention. Pinterest's own words: "Publish regularly, such as weekly
  if that cadence makes sense," and it says to "repurpose content you have already
  created" (https://community.pinterest.biz/t/pinterest-content-best-practices/, 2026-08-18)
- **Claiming a domain gives attribution + analytics only. No ranking benefit is claimed**
  (https://help.pinterest.com/en/business/article/claim-your-website)
- Creative: 2:3 / 1000x1500 confirmed correct; avoid the lower-right corner; subtle logo
- Links: "Pinners should be able to reasonably anticipate where your link will take them"
  (Community Guidelines, updated Nov 2026)

**Platform economics:** Q3 2026, 661M MAU, but **Rest-of-World ARPU $0.23 vs $8.38
US/Canada** (SEC 8-K, 2026-10-29). Creators reported 60-90% impression collapses
repeatedly Aug-Nov 2026; Pinterest published no cause and moderators say they "cannot
determine or confirm whether your account was flagged."

*Lens judgement: Pinterest is monetising search; organic reach for a new small domain is
now a lottery ticket, not a channel.*

Combined with the craft lens (MX 0.84% referral share vs US 5.85%), **two independent
lenses say Pinterest is the wrong bet for this audience.**

## Our "zero referrals" is probably not a failure

Diagnostic, most likely first:

1. **Arithmetic, not failure.** 46 pins on a new domain. A healthy 0.5-2% outbound CTR on
   low-hundreds of impressions is **under 10 clicks/month — below Cloudflare's 10-rounding.**
2. **Measurement confusion. UTMs survive referrer stripping — they are in the URL.**
   Cloudflare exposes only Country/Host/Path/Referer/Device
   (https://developers.cloudflare.com/web-analytics/data-metrics/dimensions).
   **So Clarity is the only ground truth, and until Clarity is read, "zero" is unverified.**
3. Read Pinterest's own numbers. Quadrants: impressions~0 -> distribution failure;
   impressions OK + outbound~0 -> creative/promise failure; outbound>0 + Clarity 0 ->
   tracking failure.
4. Account/domain limitation — invisible; only a support ticket resolves it.
5. Scrapers outranking originals (documented Nov 2026).
6. Pin/page mismatch.

**Action: read Clarity before changing anything about Pinterest.** We have been treating
zero as a fact without checking the one instrument that can see it.

## Article Rich Pins — cheap and live

`og:type=article` plus title/description. Pinterest states "listicles and image-heavy
pages don't count as articles"
(https://help.pinterest.com/en/business/article/rich-pins). **One hour of markup, free.**

A pattern pin sells an **object** (the photo does the work). An article pin sells an
**answer** — the text overlay must be the search query verbatim, image as backdrop.
Boards by problem/topic ("vender tejidos"), never a "free patterns" board.

Supporting: **"paso a paso" is the #1 related query for `crochet` in both Spain and
Argentina** (Trends, 2026-12-04). How-to intent dominates.

## Channels ranked by traffic per effort

| # | channel | the number that justifies it |
|---|---|---|
| 1 | **Ravelry external-link listings** | 22.7M visits/mo, +17.9% MoM, #2 Crafts US, 11.77 pages/visit. **garnstudio.com — free patterns on its own site — is a top-3 named outbound destination** (Similarweb, Oct 2026). No site-wide anti-promo rule. Caveat: ~5:1 knit:crochet, no Spanish UI |
| 2 | **Email (Kit free to 10k)** | Hobbies is the highest-opening vertical, 53.25% open / 3.30% CTR (MailerLite, vendor); automated 4.66% CTR vs 0.88% campaigns (Omnisend, 2026-05-12). At 270 pv/mo = 4-11 subs/mo |
| 3 | **Reddit** | Only growing referrer: +220% since 2019 (Press Gazette/Chartbeat, 2025-08-14). r/crochet 1.99M has a monthly pinned promo thread. **But r/crochet_espanol is 3,135 members, dormant, rule 3 bans self-promo** |
| 4 | **Spanish Facebook groups** | FB reaches 70.7% of Mexico (DataReportal 2026). Feed links are dead (98.7% of US FB views had no outside link, Meta WVCR Q1 2026) — **groups are the exception**; dominant rule archetype bans *paid* links, allows free ones |
| 5 | YouTube long-form | Only big-3 surface with a link everyone sees. **Shorts descriptions and comments are non-clickable** |
| — | Instagram | Storefront, not a pipe (0.62% of a 7-figure blog's traffic) |

**Not worth it:** TikTok (link gated at 1k followers, 100% misattributed as direct),
Shorts, Etsy funnels (prohibited), AllFreeCrochet (falling), CraftGossip (closed),
Flipboard (paid only), running our own FB group.

## Spanish language reality

- **"crochet" beats "ganchillo" 2.3:1 even in Spain**; outside Spain ganchillo is ~0.
  LatAm's unit is **"tejido a crochet"**.
- **"tapestry crochet" has essentially zero Spanish volume**; es.wikipedia has no article.
  Colombia's expression is "mochila wayuu". Lens advice: *title Spanish pages by subject
  ("rana a crochet"), not technique.*
- YouTube is the giant: ~12.5M subs across 11 Spanish crochet channels. **Tejiendo Perú
  (2.1M) frozen since the founder died Jun 2025 — audience in play.**

### Where our own data overrules this lens

The lens says "tapestry crochet" has ~zero Spanish volume. **Our Search Console says
otherwise**: `tapestry crochet patrones gratis` returned **28 impressions in three months
at position 81.5**, the largest non-brand query on the site. Low volume, but measured and
non-zero, and it is our own property's data.

Per the skill's rule 3 — our data beats a blog, and beats a relative Trends index with no
stated comparison term — **the 2026-12-03 retitle stands.** What the lens does usefully
add: *subject* belongs in Spanish titles alongside technique.

## Lens policy

**Do:** read Clarity first; one short redirect path per pin; **list all 46 patterns on
Ravelry as external-link free patterns** (highest ratio in the report); ship
`og:type=article` + >=1200px images + `max-image-preview:large`; Pinterest **weekly**, per
Pinterest's own guide; email capture on every pattern page; Spanish copy in
"tejido a crochet … paso a paso."

**Don't:** scale pin volume before measuring one referral; build TikTok or Shorts; segment
EN/ES lists under ~500 subs; submit to aggregators; translate "tapestry"; **expect Spanish
search traffic for pricing articles.**

**Mistakes:** treating vendor "fresh pin" rules as Pinterest policy; reading Cloudflare's
zeros as Pinterest's zeros; posting a blog link where r/crochet allows only a shopfront;
judging Pinterest before 90 days.
