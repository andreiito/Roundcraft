import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Astro 5 reads this at src/content.config.ts. The Astro 4 path
// (src/content/config.ts) is silently ignored, which looks like "collections
// don't work" rather than an error.

/** One sourced claim. Every currency figure in a guide points at one of these.
 *  The fact-check gate lives in the schema rather than in a sidecar file: a
 *  loose notes.md is the first thing dropped, and frontmatter is validated. */
const source = z.object({
  id: z.string(),
  claim: z.string(),
  url: z.string().url().optional(),
  observedOn: z.coerce.date(),
  /** How many listings were actually opened, where the claim is a price band. */
  n: z.number().int().positive().optional(),
});

/** The three demand gates, recorded so a later reader can tell whether the
 *  topic was chosen from evidence or from intuition. See the guide-writing
 *  skill, §2. */
const probe = z.object({
  query: z.string(),
  gl: z.string(),
  ranAt: z.coerce.date(),
  /** Gate A: autocomplete, verbatim. Empty means the phrasing does not exist. */
  suggestions: z.array(z.string()),
  /** Gate B: what Google itself emits. Two of three present = enough volume. */
  aiOverview: z.boolean(),
  peopleAlsoAsk: z.array(z.string()).default([]),
  alsoSearched: z.array(z.string()).default([]),
  /** Gate C: who already holds the page. */
  top5: z.array(z.string()).default([]),
});

/** The worked example's inputs. The build re-computes the total from these with
 *  the app's own formula, so the one rule a human reviewer is most likely to
 *  let slip is the one a human never has to check. */
const worked = z.object({
  currency: z.string(),
  hours: z.number().positive(),
  rate: z.number().positive(),
  materials: z.number().nonnegative(),
  marginPct: z.number().nonnegative(),
  total: z.number().positive(),
});

const guides = defineCollection({
  loader: glob({ base: './src/content/guides', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string().min(120).max(160),
    lang: z.enum(['es', 'en']),
    /** Languages this guide exists in. Drives hreflang; see Head.astro. */
    alternates: z.array(z.enum(['es', 'en'])).default(['es']),
    author: z.string(),
    datePublished: z.coerce.date(),
    dateModified: z.coerce.date(),
    /** Drives the visible "precios observados en <mes>" line and the staleness
     *  warning. Peso and ARS bands rot in a quarter. */
    pricesObservedOn: z.coerce.date().optional(),
    /** Campaign suffix for playUrl(). One per guide, so Play Console can
     *  attribute installs without GA4. */
    campaign: z.string(),
    probe,
    worked: worked.optional(),
    sources: z.array(source).default([]),
    draft: z.boolean().default(false),
  }).refine((d) => d.dateModified >= d.datePublished, {
    message: 'dateModified cannot precede datePublished',
    path: ['dateModified'],
  }),
});

export const collections = { guides };
