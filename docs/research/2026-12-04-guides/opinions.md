# Opinions — what each voice said, and what survived

Six independent research lenses, then three adversarial critics on draft v1. The critics
were given the draft and the site's facts, **not** the research, so they would read it the
way the work will.

## The lenses

| lens | its strongest contribution | status |
|---|---|---|
| **AdSense** | The literal policy line: *"Don't place ads on automatically generated content without manual review or curation."* Attempts are scarce; the review button disables after repeated rejections | accepted |
| **Search policy** | The line is purpose x volume x value, "no matter how it's created"; QRG §3.3.5 says small-site anonymity is explicitly neutral; pillar/cluster is absent from all Google docs | accepted |
| **Competition** | Every top page in both languages multiplies hours x rate and **none sources the hours**; Spanish SERP is young (a domain registered 8 weeks ago ranks); competitors' arithmetic is broken, with specifics | accepted |
| **Craft niche** | *"an emotional-permission query wearing a maths costume"*; Spanish community lives in Facebook groups and YouTube, not blogs; yarnzy.app already runs this exact plan | accepted |
| **Conversion** | The moat does not exist — Craftybase and 3+ others publish free pricing calculators; realistic rate is 0.3-0.6 installs per 100 pageviews | accepted |
| **Distribution** | Pinterest is an English-market channel (MX 0.84% vs US 5.85%); "fresh pin" doctrine is vendor folklore; our "zero referrals" is unverified because UTMs survive referer stripping and Clarity was never read | accepted |

### Rejected from the lenses

- **"Do not expect Spanish search traffic for pricing articles"** (distribution). True for
  the *generic* phrasing only. Autocomplete shows rich specific demand by size and
  country. Rejected as stated; its true half became the OBJECT x SIZE x COUNTRY model.
- **"'tapestry crochet' has ~zero Spanish volume"** (distribution). Our own Search Console
  shows 28 impressions in three months at position 81.5 — the largest non-brand query on
  the site. Our measurement beats a relative index with no stated baseline. The
  2026-12-03 retitle stands.
- **"10-15 guides in 6-10 weeks"** (AdSense). Overruled by the search lens, which names
  shipping a block at once as the §4.6.5 failure. Settled at 2/month.

## The critics

### Domain red team

| finding | status |
|---|---|
| **The moat does not exist**: `templates.ts` is twelve hand-authored round numbers from the 2026-05-20 MVP snapshot; the app is offline-first with no telemetry | **accepted — the single most important correction** |
| Country guides + object x size variants are Google's literal **doorway** example | accepted; now requires per-country primary research + a 30% overlap cap |
| The pattern-page decision must come **before** guide one; 115,000 generated words outweigh 12,000 of guides | accepted |
| Autocomplete is presence/absence, not volume; the empty-probe veto risks false negatives | accepted; probe demoted to gate A of three |
| **AI Overviews**: ~29-38% of Spanish keywords, position-1 informational CTR roughly halved. A number in the first screen feeds the Overview | accepted; every guide now needs something an Overview cannot absorb |
| Leading indicators and a 6-week kill criterion | accepted |
| GSC numbers do not prove a pillar page would fail | **accepted — my over-claim, corrected on the record** |
| Translation policy drops the qualifier *"where little value is provided"* | accepted; human-adapted English is not banned |
| gen-AI guidance was updated 2026-10-01, not 2026-12-01 | **rejected.** Fetched the page directly on 2026-12-04: "Last updated 2026-12-01 UTC", quote verbatim |

### Operator / buildability

| finding | status |
|---|---|
| The notes file is referenced three times and never defined | accepted; it is now frontmatter, schema-validated |
| **Spanish-only guides would emit `hreflang="en"` to a 404**, with `x-default` pointing at it | accepted; `alternates?: Lang[]` prop |
| `/go/app/<slug>/` cannot work: no redirect layer on GitHub Pages, the beacon races the redirect, and an href with no `referrer` breaks the existing Clarity tag | **accepted — kills a thing I had already proposed to the user** |
| Named-author rule is unsatisfiable: no About page, no person entity | accepted; §1.7 of reference.md now forces the decision first |
| Move countable rules to a `guideRules.mjs` beside `copyRules.mjs`; assert the arithmetic in the build | accepted; the human pass is now one item |
| Nothing re-verifies a stale price | accepted; `observedOn`, 180-day warning, visible month |
| Cadence drifts first; the sibling skill died in a week | accepted; QUEUE.md + pre-registered baseline |
| The hours table was hand-copied into the skill | accepted; now read from the path, with the date recorded |
| `ADS_PATHS` excludes `/guides` and nobody decided | accepted, surfaced |

### Reader experience

| finding | status |
|---|---|
| The flagship example publishes **one Mexican number** while the skill forbids exactly that, to a readership that is mostly not Mexican | accepted; three currencies in the first screen |
| The number reads as a **verdict** rather than her own arithmetic | accepted; rewritten as a worked instance with changeable inputs |
| **The buyer's anchor is missing** — commercial 20 cm plush at MX$144-419 sits inside our proposed floor, and she knows it | accepted; new movement 2 |
| Movement 4 commits the sin it accuses others of: hours with no yarn weight, no n, no spread | accepted; folded into the moat correction |
| Permission is manipulative from a vendor; make it **portable** — a sentence she can paste into WhatsApp | accepted; movement 3 rewritten |
| The CTA concedes nothing; her phone note works | accepted; the free path is conceded first and authorship disclosed in the first screen |
| ARS inflation 33.1% YoY makes any peso band wrong within a quarter | accepted; peg to madejas or wage-hours |
| Spain is in the audience but absent from the skill, while a euro figure is quoted | accepted |
| Nothing on sharing; she forwards to WhatsApp, not Google | accepted; forwardable card |
| "Tú" fails in Argentina | accepted; voseo or no second-person imperatives |

## Convergence worth noting

Two lenses that never saw each other (AdSense, Search) independently recommended
collapsing the generated row-by-row block. Two critics that never saw each other (red
team, reader) independently found that the hours moat was unsupported. Independent
agreement on the two load-bearing items is the strongest signal in this pack.

## Why a second critic round was not run

The procedure allows up to three. This round was almost entirely **convergent** — the
critics accepted the spine, the probe, the fact-check gate, the cadence and the Pinterest
exclusion, and attacked the evidence under two specific claims. Both were corrected at the
source rather than patched. A second round would most likely re-litigate settled ground.

**What would justify one:** a decision to build real timed-hours data, which would be a
new claim needing its own adversarial read.
