# Lens: AdSense approval mechanics

## The sentence that matters

Google Publisher Policies, *Google-served ads on screens without publisher-content*:

> **"Don't place ads on automatically generated content without manual review or curation."**

https://support.google.com/publisherpolicies/answer/11112688

That is not an inference about our 46 pattern pages. It describes them. The ~2,500 words
we added on 2026-10-26 make the generation **more** conspicuous, not less, because the
bulk of each page is machine-expanded from the same data file through the same template.

Related, same policy set: ads may not run on screens "with embedded or copied content from
others without additional commentary, curation"
(https://support.google.com/publisherpolicies/answer/10502938).

## What is documented vs inferred

| claim | status |
|---|---|
| Approval is per **site** (domain), not per URL | documented — https://support.google.com/adsense/answer/9061852 |
| Two stages: account approval, then site approval | documented — https://developers.google.com/adsense/platforms/direct/approvals |
| Review takes days to 2-4 weeks | documented, same page |
| Human vs automated review | **never published.** Adjacent Google products describe "a combination of manual and automated" |
| Traffic minimum | **none documented.** Not in answer/9724, 9061852, 10015918, nor the pre-application checklist |
| "Site active 6 months" | blog FAQ from **2017-05-25**, absent from current help text — likely obsolete |
| AI-specific AdSense policy | **does not exist.** Publisher Policies incorporate Search's spam rules by reference |

Google's only post naming the "low value content" rejection is from **2017-03-01** and
blames "not enough text". Dated; do not design against it.

## Scaled content abuse, inherited from Search

> "large amounts of unoriginal content that provides little to no value to users, **no
> matter how it's created**" — first example: "Using generative AI tools or other similar
> tools to generate many pages without adding value for users."

https://developers.google.com/search/docs/essentials/spam-policies

So the standard is the same for hand-written and AI-written. **"No matter how it's
created" cuts both ways**: it does not condemn our guides for being AI-assisted, and it
does not excuse the pattern pages for being deterministic rather than generative.

Search's gen-AI guidance permits AI use that meets Search Essentials and **recommends
disclosing how automation was used**
(https://developers.google.com/search/docs/fundamentals/using-gen-ai-content).

## The practitioner case that matches ours closely

A programmatic-directory operator, ~80 pages with unique-per-page text, rejected for
scaled content across **four** attempts. Found **467 identical sentences** across entries,
concluded the *pattern* tripped the classifier, noindexed weak pages, eventually abandoned
AdSense for affiliate revenue. Confirms rejections are **site-level; the account stays in
good standing**.

- https://dev.to/morinaga/what-i-learned-about-accidental-low-value-signals-after-four-adsense-rejections-1b2l (2026-07-04)
- https://dev.to/morinaga/why-im-betting-sentence-uniqueness-beats-page-count-for-programmatic-adsense-approval-6n1 (2026-07-26)
- https://dev.to/morinaga/why-im-abandoning-adsense-on-two-sites-and-betting-on-affiliate-monetization-5hlc (2026-06-10)

**Sentence uniqueness across the page set is the measurable thing.** We can count that on
our own pages. Nothing stops us measuring it before applying.

## Attempts are scarce

The site review button "is disabled when a site has been rejected several times recently,"
with a date for the next allowed request; page-level reviews are quota-capped per 30-day
window (https://support.google.com/adsense/answer/7003627).

**One attempt is already spent.** Design the next one to be the last.

## Lens recommendation (its judgement, not yet ours)

- 10-15 hand-written guides, 800-1,500 words, non-templated, own photos
- Guides in **top-level nav**, not the footer
- A real **About** page with a named human, plus Contact, Privacy, HTTPS, breadcrumbs
- Hand-edit the 8-10 best pattern pages to prove curation
- Compress the row-by-row block behind a toggle or download so it is not the page's bulk
- EN/ES must carry proper hreflang and not be thin mirrors
- 6-10 weeks before reapplying

## Open conflicts to resolve in reconciliation

1. **10-15 guides vs the 5-6 I proposed to the user.** Material difference. Needs a ruling.
2. **"Compress the row-by-row block behind a toggle"** conflicts with what made Google
   organic start ranking us in the first place. The written pattern IS why `/patterns/
   lighthouse` ranks. Trading search traffic for an AdSense approval worth $1-2/month is
   almost certainly the wrong trade. Flag hard.
3. Noindexing the catalog does not hide it from a reviewer who clicks the nav.
