# Lens: Google Search policy and ranking mechanics

## The line is purpose x volume x added value, never authorship

Spam policies, last updated **2026-11-23**:

> "Scaled content abuse is when many pages are generated for the primary purpose of
> manipulating search rankings and not helping users… **no matter how it's created**."

https://developers.google.com/search/docs/essentials/spam-policies

The 2024-03-05 announcement draws it explicitly: producing content at scale is abusive
"**if done for the purpose of manipulating search rankings** and… this applies whether
automation or humans are involved"
(https://developers.google.com/search/blog/2024/03/core-update-spam-policies).
And from 2023-02-08: "Appropriate use of AI or automation is not against our guidelines."

**So AI-assisted guides are not the risk. Volume without added value is.** One researched,
fact-checked, bylined guide a fortnight sits on the safe side of every sentence above.

## The newest operative sentence (gen-AI guide, updated 2026-12-01 — three days ago)

> "generative models don't retrieve facts, but predict a likely sequence of words…
> **It is critical to manually factcheck and review all AI-generated content for accuracy
> and trustworthiness before publishing**"

…explicitly including `<title>`, meta descriptions, structured data and **alt text**.
https://developers.google.com/search/docs/fundamentals/using-gen-ai-content

**This becomes a hard gate in the skill.** Every number, every title, every alt string
gets checked against a source before publish. Not a nicety — the policy names it.

## E-E-A-T: we need Experience, not credentials

Rater guidelines, **2025-09-11** edition, 182 pp
(https://static.googleusercontent.com/media/guidelines.raterhub.com/en//searchqualityevaluatorguidelines.pdf)

- YMYL Financial Security = "Topics that could damage a person's ability to support
  themselves and their families" (§2.3). YMYL is "a spectrum."
- The decision test: "Is the specific topic one that most people would be content with
  only casually consulting their friends about? If yes, the topic is likely not YMYL."
- §3.2: "Trust is most important"; **Experience** = "the extent to which the content
  creator has the necessary first-hand or life experience."
- **§3.3.5: "small websites may have little or no reputation information. This is not
  indicative of high or low quality."**

Craft pricing is money-*adjacent*, in the middle band: a sideline income, not solvency,
and a question crocheters routinely ask friends. **It does not demand credentials. It
demands Experience: real numbers, real hours, real sold pieces, under a named byline.**
Our lack of reputation is explicitly neutral.

## What actually moves a page into the top 10

Documented:
- Ranking "designed to work on the page level… **Site-wide signals and classifiers are
  also used**" (https://developers.google.com/search/docs/appearance/ranking-systems-guide,
  2026-12-01). Same page: site diversity generally caps a site at two listings.
- Court record (Memorandum Opinion No. 20-cv-3010, **2025-09-02**): Navboost is "a
  'memorization system' that aggregates click-and-query data," over 13 months of data.
  **You must surface before you can accrue it.**
- Google aims to surface "small or independent sites… creating useful, original content"
  (https://developers.google.com/search/blog/2024/08/august-2024-core-update)

Correlational only: Ahrefs (1M keywords, 2025-01-30) referring domains rho=0.255, internal
links 0.117 — and link correlation is **weakest at low search volume**. Backlinko (11.8M
results, 2025-04-14) found **no relationship for word count or schema**.

**Folklore, named:** word-count targets, FAQ schema as a ranking lever, publishing cadence
as a signal, a defined new-domain sandbox.

**With zero links the only real lever is query selection** — specific, low-volume,
high-intent questions where incumbents are thin. Which is exactly what the competition
lens found.

## The 46 pattern pages — and a correction I owe

QRG §4.6.5 rates Lowest where automation produces "many pages that add little-to-no
value… as compared to other pages on the web on the same topic." But §3.2 defines Effort
generously: "**Effort may go into designing page functionality or building systems that
power a webpage.**"

And Google's own removal guidance:
> "**Deleting content is a last resort**… if you're considering deleting entire sections
> of your site, that's likely a sign those sections were created for search engines first"
> https://developers.google.com/search/updates/core-updates (2026-12-01)

Lens judgement: **46 is not "scale" in the policy's sense**, and the charts are original
work we authored. The liability is the ~2,500 words of row-by-row prose — generated,
near-identical, and plainly there for word count. Cut **that text** from the indexable
page (collapse it, or move it to the PDF/app); do not noindex the pages.

**My correction.** Earlier today I told the user that collapsing the written pattern would
trade away the traffic that the 2026-10-26 commit won us. That claim is weaker than I
stated it, and our own notes already say so: on 2026-12-03 I recorded that GSC shows
impressions spread across **all of September-December**, and that 2026-11-14 was when
volume crossed Cloudflare's visibility threshold, **not** when Google arrived. The pages
were already getting impressions before the written pattern shipped. **The causal link
between the row-by-row text and our ranking is not established.**

That does not make the change safe by default — it is 46 live pages ranking at 1.6-7.9 —
but it removes my main objection. Treat as a staged, measured change, not a sweep.

Two independent lenses (AdSense, Search) converged on this recommendation without seeing
each other.

## Pillar + cluster is folklore

"Pillar page," "topic cluster" and "topical authority" appear **nowhere** in Google's
documentation. The only "topic authority" system is news-specific (2023-05). Mueller on
topical authority: "Don't worry about it" (SEJ, 2023-11-13). Google's docs warn the other
way: "Are you producing lots of content on many different topics in hopes that some of it
might perform well?" The 2024 Content Warehouse leak shows `siteFocusScore`/`siteRadius`,
weights unknown, ranking use unconfirmed.

**Topical focus is real; the pillar/cluster artifact is HubSpot-origin IA advice with no
controlled evidence. Use it as internal-linking discipline, never as a page quota.**
*(I used the pillar-and-satellites framing with the user earlier. Soften it.)*

## Lens recommendation

- **8-12 guides over six months, 2/month**, 900-1,500 words. Not 46, not 20 at once.
- One cornerstone (the pricing formula, with a working calculator — **functionality counts
  as Effort** under §3.2) plus 6-9 specific questions.
- Named byline + About page.
- **Hand-measured data is the entire moat.** Google's newest post asks for content that
  "shows experience" (https://developers.google.com/search/blog/2026/12/the-ai-search-conversation, 2026-12-01)
- Draft with AI, fact-check manually, including titles and alt text.
- Separate `/es/` URLs with hreflang, **written not auto-translated** — "automated
  transformations like… translating" is a named abuse example.
- **Judge at 4-6 months**, not 6 weeks.

**Mistakes named:** shipping 20 guides at once (the exact pattern §4.6.5 describes);
machine-translating EN->ES; chasing "how to crochet"; adding schema expecting rank;
panic-noindexing; measuring too early.

## Gap in this lens

The researcher's web-search budget ran out before verifying whether a November 2026 core
update exists. All quotes come from pages fetched directly on 2026-12-04.

## Conflict with the AdSense lens

AdSense lens: 10-15 guides, 6-10 weeks. Search lens: 8-12 over six months, 2/month, and
names "shipping 20 guides at once" as a mistake. **The Search lens is better reasoned**
(it cites the QRG section that describes the failure). Reconciliation: publish steadily at
2/month and apply to AdSense once 8-10 exist, which lands ~4-5 months out, not 6-10 weeks.
