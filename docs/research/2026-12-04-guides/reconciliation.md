# Reconciliation — 2026-12-04

Six lenses, plus our own ground data, plus one measurement I ran to settle the pivotal
conflict.

## The pivotal conflict, and how it was settled

**Competition lens:** "cuanto cobrar por hora tejiendo" is the softest target; the Spanish
pricing SERP is wide open.
**Craft lens:** highest-intent query; 428 comments prove demand.
**Distribution lens:** "sellers don't search for selling help… ~0.3 index. Do not expect
Spanish search traffic for pricing articles."

A soft SERP and no volume are the same observation seen from two sides, so this had to be
settled with data, not argument.

### What I measured

Google autocomplete (`suggestqueries`, `hl=es gl=mx`, 2026-12-04). **Google only suggests
strings people actually type**, so a suggestion is evidence of real volume; an empty
response is evidence of its absence.

| probe | result |
|---|---|
| `cuanto cobrar por ` (generic) | office, pintar casa, impermeabilizar… **no craft at all** |
| `cuanto cobrar por tejido` | **a crochet; a mano; en chile; en colombia; en perú; a dos agujas; por hora de tejido a crochet** |
| `cuanto cobrar por un amigurumi` | **de 30 cm, 20 cm, 15 cm, 10 cm; en chile, en colombia, en argentina** |
| `precio de un amigurumi` | **de 15, 20, 25, 30, 10 cm; personalizado; promedio** |
| `cuanto cuesta un amigurumi` | **de 10-30 cm; peru; colombia** |
| `cuanto se tarda en tejer ` | **bufanda, jersey, suéter, manta, amigurumi, gorro** |
| `cuanto tarda en tejerse ` | **(nothing)** |
| `cuanto tiempo toma tejer ` | only "aprender a tejer" |
| `cuanto cobrar por una manta tejida` | **(nothing)** |
| `cuanto hilo necesito para ` | dominated by **macramé/pulseras**; crochet present (bolso, vestido, manta, bufanda) but not dominant |

### The resolution

**All three lenses are right about different things.**

- The distribution lens is right that the **generic** money question has no search volume.
  `cuanto cobrar por ` autocompletes to painters and electricians, not crocheters.
- The competition and craft lenses are right that there is an opening — but it is **not
  where a pillar page would sit.**

> **The demand is structured by OBJECT x SIZE x COUNTRY, not by topic.**
> Nobody searches "how to price my crochet work". They search
> **"cuánto cobrar por un amigurumi de 20 cm en Colombia."**

A single cornerstone titled "Cómo poner precio a tus tejidos" would target the one
phrasing with the least volume — repeating the exact failure our Search Console already
diagnosed: ranking well for queries nobody runs.

### The alignment nobody planned

The five objects in `cuanto se tarda en tejer …` are **bufanda, suéter, manta, amigurumi,
gorro**.

The five templates in the app's `templates.ts` are **scarf, sweater, blanket, amigurumi,
beanie**, each with hours for S/M/L.

Five for five. The app already holds the answer to a query set Google confirms people run,
and no competitor sources its hours at all (observed across all six top-ranking pages, in
both languages).

**Caveat to handle honestly in the writing:** the app's S/M/L are not centimetres, and
searchers ask in centimetres. Mapping size bands to cm is real work and must be done
transparently, not fudged.

### Country nuance worth noting

The countries people append are **Chile, Perú, Colombia, Argentina**. Mexico is absent —
expected, since `gl=mx` makes it implicit for a Mexican searcher. So the Mexico-numbers
angle the competition lens recommended stands, but **the searchers who name a country are
mostly not Mexican.** Plan for several currencies, not one.

## Claim matrix

| claim | lenses | strongest source | status |
|---|---|---|---|
| AI authorship is not the risk; volume without value is | search, adsense | Google spam policies, 2026-11-23: "no matter how it's created" | **accepted** |
| All AI output must be manually fact-checked incl. titles and alt text | search | gen-AI guide, updated **2026-12-01** | **accepted, becomes a hard gate** |
| Small sites' lack of reputation is explicitly neutral | search | QRG §3.3.5, 2025-09-11 ed. | **accepted** |
| Craft pricing needs Experience, not credentials | search | QRG §3.2 | **accepted** |
| The 46 generated pattern pages are the live AdSense liability | adsense, search | Publisher Policies: "Don't place ads on automatically generated content without manual review or curation" | **accepted** |
| Cut the row-by-row text from the indexable page | adsense, search | QRG §4.6.5 + "deleting content is a last resort" | **accepted, but staged — see open questions** |
| Pillar + cluster is folklore | search | absent from all Google docs; Mueller: "don't worry about it" | **accepted** |
| 8-12 guides over six months, 2/month | search | §4.6.5 names "shipping many at once" | **accepted over AdSense's 10-15 in 6-10 weeks** |
| Spanish must be written, not translated | search | "automated transformations like… translating" is a named abuse example | **accepted** |
| The whole category hand-waves hours | competition | observed in all 6 top pages, both languages | **accepted — this is the moat** |
| Spanish SERP is young and soft | competition | crochetgridlab.com registered 2026-10-07 and ranks | **accepted** |
| The question is emotional permission, not maths | craft | 428 + 301 real comments, verbatim | **accepted — changes the writing** |
| The web calculator is not a moat worth protecting | conversion | Craftybase ships one free; 3+ free crochet calculators rank; *Management Science* 2023: free raised paid demand ~8.9% | **accepted in principle, user's decision** |
| One end-of-article CTA, body styling | conversion | NextAfter (**2017, dated**) + NN/g banner blindness | **accepted, weak evidence, low stakes** |
| Pinterest is the wrong bet for this audience | craft, distribution | MX 0.84% referral share vs US 5.85%; RoW ARPU $0.23 vs $8.38 | **accepted** |
| "Fresh pin" doctrine is vendor folklore | distribution | absent from Pinterest's own guidance | **accepted** |
| Our "zero Pinterest referrals" is unverified | distribution | <10 clicks/mo sits under Cloudflare's 10-rounding; **UTMs survive referer stripping** | **accepted — check Clarity before acting** |
| Ravelry is the best traffic-per-effort channel | distribution | 22.7M visits/mo; garnstudio.com a top-3 outbound destination | **accepted** |
| No case study proves content -> installs for a craft app | craft | Ravelry app usage: Wooly 251/30d; indie "0 organic downloads" | **accepted — treat the whole bet as unproven** |
| Pricing articles will not get Spanish search traffic | distribution | Trends index 0.3 | **REJECTED as stated** — true for the generic phrasing only; autocomplete shows rich specific demand |
| "tapestry crochet" has ~zero Spanish volume | distribution | Trends | **REJECTED** — our own GSC shows 28 impressions in 3 months at pos 81.5, our largest non-brand query. Our data beats a relative index with no stated baseline. The 2026-12-03 retitle stands |
| Title Spanish pages by subject, not technique | distribution | Trends related queries | **partially accepted** — add subject alongside technique rather than replacing it |

## What I got wrong earlier today, now corrected

1. I told the user that collapsing the written pattern would trade away the traffic the
   2026-10-26 commit won. **The causal link is not established** — our own 2026-12-03 note
   records GSC impressions spread across September-December, before that commit.
2. I framed the plan as "pillar + satellites". That artifact appears in no Google
   documentation.
3. I proposed 5-6 guides; the better-reasoned figure is 8-12 at 2/month.
4. I said installs per guide would be measurable in Play Console. True but coarse: Play
   rolls low-volume utm values into "Other".

## Open questions the user owns

1. **The free web calculator.** Evidence says ship it; it collides with the wedge as
   written in POSITIONING.md. His call.
2. **Touching the 46 pattern pages.** Two lenses converge on collapsing the generated
   text. They are live and ranking 1.6-7.9. Recommend a staged test on ~5 pages with GSC
   before/after, not a sweep.
3. **Language order.** Evidence says Spanish first (English is "close to closed"). The
   site is English-default.
