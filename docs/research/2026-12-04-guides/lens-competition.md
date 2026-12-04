# Lens: the competition, observed 2026-12-04

Method caveat from the researcher: SERP data came from a Brave-backed US index and a
Bing-backed DuckDuckGo `es-MX` query, not literally Google Mexico. **Treat ordering as
approximate and set membership as reliable.** Word counts extracted from body text;
domain ages from `whois`.

## The finding that matters most

> **Every page in both languages multiplies hours x rate. Not one explains how to know
> your hours. None provides a time-tracking method or template.**

The entire category hand-waves the single input RoundCraft measures. That is not a
marketing angle we invented; it is a gap observed across all six top-ranking pages.

## Spanish is open, and datably so

Domains on page one and when they were registered:

| domain | registered | ranks for |
|---|---|---|
| crochetgridlab.com | **2026-10-07** (8 weeks) | "calculadora precio crochet" |
| lanarosacrochet.com | 2026-09-09 | cuanto cobrar por tejidos |
| tejelab.com | 2026-08-19 | cuanto cobrar por hora tejiendo |
| tecydo.com | 2026-06-18 | cuanto cobrar por un amigurumi |
| crochetcalc.com | 2026-02-25 | crochet pricing formula |
| artpatt.com | 2026-03-26 | how to price crochet items |
| priceprofittools.com | 2026-06-05 | crochet pricing formula |
| crochetpatterngen.com | 2026-07-20 | crochet pricing formula |

All under a year old, none with a backlink profile. **Google and Bing are currently
rewarding topical fit over authority in this niche.** An eight-week-old domain ranking is
about as clean a signal of a soft SERP as exists.

**Not one Spanish result has an author with verifiable business, accounting or costing
credentials.**

Scribd user-uploaded PDFs rank for "como poner precio a mis tejidos" and "cuanto cobrar
por un amigurumi" — a reliable tell of weak competition.

## Competitors are arithmetically broken, specifically

- **patronesgratisdetejido.com** (Feb 2022, ranks #1 ES): computes $640 of cost, then
  applies the 25% margin to **$610**, publishing $770 instead of $800. Never names a
  country or currency; tells the reader to "actualizar los valores de acuerdo a tu país"
  without saying how.
- **martabluu.com**: never answers the question. Runs an Instagram poll (n=46/57/308,
  self-selected, mixed currencies accepted unverified), then defers the calculation to
  "el viernes que viene." Seven years on, the follow-up is not what ranks.
- **crochetisimo.com** (Sep 2026, most competent ES): two consistent worked examples, but
  contradicts itself on materials — text says price by grams used, examples bill whole
  skeins. Justifies $10/hr as "tarifa ejemplo" with no benchmark. Ignores fees, taxes and
  shipping entirely.
- **hostinger.com** (ranks #1 EN, a web-hosting company; author bio is AI/agentic systems,
  zero craft or finance credentials): conflates markup and margin inside one article —
  `$85 + 20% = $102` in one example, `$70 ÷ 0.80 = $87.50` in the next. Uses $20/hr then
  $15/hr with no explanation.
- **secretyarnery.com**: best-formatted, correct arithmetic, but "Get the Pricing
  Calculator" and "Download Pricing Templates" both link to `#`. Its price table
  ($35-65 hats) contradicts its own formula ($70-100). Market ranges unsourced.
- **crochetpreneur.com**: genuinely the strongest page in either language. Separates speed
  from price ("Your speed should affect how much you earn per hour, not how much your
  customer pays"), quantifies Etsy at ~$3.94 on a $36.75 hat. But: no publish date, no tax
  treatment, calculator gated behind email.

## Existing free calculators (their JS was read)

Working, no signup: crochetcalc.com, crochets.app, ltkcuties.com, variatee.com,
artpatt.com, crochetpatterngen.com. Spanish: **tecydo** (12 currencies incl. MXN,
cost-per-gram input), **tejelab** (CLP/MXN/ARS/COP/BRL, cites Sercotec and Artesanías de
Colombia), **tejidoskalel** (COP only), infycalculator, crochetgridlab, crochetnook.

Formulas in the wild:
- tejidoskalel: `(Mat + (H x VH)) x (1 + G)`
- crochets.app: `(mat + hrs x rate + ovh) x (1 + margin) / (1 - fee)`
- ltkcuties: toggles true margin vs markup, Etsy gross-up `(min + 0.45) / 0.905`

**They are mathematically fine and they all rank.** What none does: tell you your hours;
save a project history; cover IVA, SAT/RESICO or Mercado Libre commissions; or show real
observed market prices. tecydo and tejelab both explicitly exclude taxes.

## Target difficulty

- **Softest: "cuanto cobrar por hora tejiendo."** No page targets that phrase. Results are
  generic pricing articles, a generic miniwebtool artisan calculator, and a Scribd upload.
  Also the most diagnostic query: whoever types it has already accepted that labour
  belongs in the price.
- Second softest: **"cuanto cobrar por un amigurumi"** (Scribd PDFs rank).
- Hardest: **"how to price crochet items"** (Hostinger, DR~90) and **"crochet pricing
  calculator"** (fully commoditised).

## The three defensible openings (researcher's judgement)

1. **Mexican and LatAm numbers nobody publishes.** Zero pages give the 2026 Mexican
   minimum wage as an hourly floor, how IVA/RESICO applies to a hobbyist selling 20 pieces
   a month, or Mercado Libre's actual commission by category. tejelab cites Chilean and
   Colombian government sources and **skips Mexico**; tecydo offers MXN and explicitly
   excludes taxes.
   *Our note: this connects to first-hand knowledge we already have — see memory
   `project_sat_regimen`. This is not a topic we would be researching cold.*
2. **Measured hours — the actual moat.** Every guide multiplies by hours; none sources
   them. The app's timer generates first-party data no competitor can produce.
3. **The question answered badly everywhere:** "the formula gives me $120 and nobody here
   pays $120." Etsy forums show a seller paying herself $2.50/hr; crochetpreneur admits a
   blanket price "made you gasp" and leaves the reader there. Nobody writes the honest
   LatAm version: formula price vs. what Mercado Libre listings actually clear at.

## Honest caveat, stated by the researcher

> "The English side is close to closed — Hostinger owns the head term and a dozen funded
> tool sites own the tail. **Spanish is open today and will not be in twelve months.**"

## Conflict with the conversion lens

Conversion lens says ship a free web calculator (the moat does not exist). Competition
lens says the calculator keyword is commoditised and our math would be identical to
tecydo's. **These are not actually in conflict once the jobs are separated:** a calculator
is a poor traffic play and may still be a good on-page credibility and conversion asset.
Resolve in reconciliation.
