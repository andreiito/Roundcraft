# Lens: content -> install conversion

## The arithmetic that sets expectations

Chained from benchmarks: 100 pv x 2-4% CTA click x ~16% Play listing conversion
= **0.3-0.6 installs per 100 pageviews**. At 9 pv/day that is roughly **one install every
2-4 weeks**.

- Blog -> signup benchmarks cluster 0.5-2%, median ~1.8-2% for SaaS, counting *form fills*
  (https://resources.averi.ai/benchmarks/content-marketing-conversion-rates, 2026;
  https://firstpagesage.com/reports/cta-conversion-rates-report/, 2025-04 — vendor data)
- US Google Play store-listing -> install averaged **16.15%** in 2025
  (https://www.apptweak.com/en/aso-blog/average-app-conversion-rate-per-category)
- Honest indie counter-anecdote: free tools, 1,650 impressions, **2 clicks in 5 weeks**
  (https://www.indiehackers.com/post/i-promised-to-report-back-on-free-tools-as-my-funnel-here-s-the-honest-5-week-data-1-650-impressions-2-clicks-76f5661171, n=1)

**Consequence: judge the guides on traffic and ranking for 6 months, not on installs.**
Nothing about CTA wording changes this number. Only traffic does.

## CTA placement

- End-of-article beat mid-article 4.4% vs 2.2% (+101%, n=366,818)
  (https://www.nextafter.com/research/2017/11/how-the-placement-of-an-offer-on-article-pages-impacts-conversion/)
  **Flagged: 2017, donation offer, not an app install.** Directional only.
- Banner blindness: "users almost never look at anything that looks like an
  advertisement, whether or not it's actually an ad"; inline promos ignored when they
  "looked different from the text"
  (https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/, 2018;
  https://www.nngroup.com/articles/fancy-formatting-looks-like-an-ad/)
- Intrusive interstitials remain a page-experience failure
  (https://developers.google.com/search/docs/appearance/page-experience)

**Rule: one CTA, at the end, in body-text styling.** No popup, no sticky bar, no boxed
banner. A CTA styled like an ad is invisible by design.

## What kills trust

The tell is **not** the CTA. It is **withholding the answer**. The craft and recipe
audience is primed to detect padding — the "jump to recipe" war is exactly this fight.

> Google's own test: "would this audience find it useful if they came directly to you?"
> https://developers.google.com/search/docs/fundamentals/creating-helpful-content

Evidence that promotional prose degrades usability is real but old (Morkes & Nielsen,
n=51, **1997**) — directional. Newer: sponsored posts got significantly less dwell time
and fewer fixations despite native design (Frontiers in Psychology, 2025, n=152,
https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2025.1636910/epub).

**Rule: the number goes in the first screen. Show the full arithmetic. Then mention the app.**

## The moat does not exist

This is the finding that changes a decision.

- **Craftybase already publishes a free handmade-pricing calculator**, no signup, and then
  names its own limits ("manual material tracking, no batch costing, manual COGS at tax
  time") before offering a trial. https://craftybase.com/craft-calculator (2026-12-04)
- Free crochet pricing calculators already rank on the open web:
  https://vivcrochets.com/crochet-calculators/ ,
  https://thenicolechase.com/blog/crochet-profit-calculator
- A free version **raised paid demand ~8.9%** (difference-in-difference, App Store),
  sampling and discovery beating cannibalization — conditional on a real free/paid gap
  (Deng, Lambrecht & Liu, *Management Science* 69(9), 2023,
  https://pubsonline.informs.org/doi/fpi/10.1287/mnsc.2022.4619)
- Ahrefs' ungated free tools estimated at ~50% of its traffic; HubSpot gates equivalents
  behind email. Omni Calculator runs 3,800+ free calculators on ads alone.

**We are not protecting a differentiator. We are protecting an arithmetic formula that at
least three competitors publish for free.** The app's real differentiator is that the
hours come from a timer that actually ran, plus the materials library, the project link
and the share card. A stateless web calculator cannot do any of that.

## Play Store mechanics worth having

- **Custom store listings: up to 50, targetable by inbound URL**, and Google explicitly
  recommends embedding those URLs on relevant web pages
  (https://support.google.com/googleplay/android-developer/answer/9156429).
  One listing per guide cluster, whose first screenshot answers the article's question.
- Install Referrer API returns the referrer string plus click and install timestamps at
  first run (https://developer.android.com/google/play/installreferrer).
- **Firebase Dynamic Links shut down 2025-08-25**, no direct replacement. Deferred deep
  linking now needs Branch/AppsFlyer or nothing. Not worth building at this volume.

## Measurement — and a correction to our ground notes

`playUrl(campaign)` does give per-campaign attribution, but with a caveat I had not
recorded: **Play Console rolls low-volume utm values into "Other"**, and shows
unattributable installs as "Not attributed"
(https://support.google.com/googleplay/android-developer/answer/9859173). At 9 pv/day our
campaign values will frequently land in "Other". Directional, not exact.

Workaround for the web half, and it is a good one: **Cloudflare keeps paths even though it
discards query strings.** Route every app CTA through its own path, e.g.
`/go/app/pricing-guide/`, and path pageviews become the click counter with no GA4 and no
consent banner.

- Cloudflare: "do not log query strings… UTM parameters: Not yet", no custom events
  (https://developers.cloudflare.com/web-analytics/faq/)
- Clarity custom tags exist, 255 chars, 128 tags/page
  (https://learn.microsoft.com/en-us/clarity/custom-tags, 2025-01)

**Knowable:** clicks per guide (Cloudflare paths), installs per campaign (Play Console,
coarse), post-install behaviour per campaign (Install Referrer).
**Not knowable:** person-level web -> install join.

## Mistakes named

- Optimising CTA copy at 9 pv/day — no statistical power whatsoever
- A popup that trips Google's interstitial guidance
- Gating the free PDF for email: buying addresses with traffic we do not have
- Styling the CTA like an ad
- Building deferred deep linking post-Firebase for a handful of installs
- Assuming the in-app calculator is a moat when three free web versions already rank

## Conflicts to resolve

1. **Web calculator: ship it free, or protect the app?** The lens says ship. Evidence is
   good. But it collides with the stated wedge in POSITIONING.md. Needs a ruling.
2. Conversion lens says judge on traffic for 6 months; AdSense lens wants 10-15 pages fast.
   These are compatible but imply different pacing.
