import { existsSync, readdirSync, readFileSync } from 'node:fs';

import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// getroundcraft.com — static marketing site + brand kit.
// build.format: 'preserve' mirrors src/pages structure: named pages become
// extensionless .html files (so app-linked /privacy-policy and /developer resolve
// with no redirect) while directory-index routes keep index.html (so the pinned
// lead-magnet URL /patterns/ keeps its trailing slash). The pattern detail page
// /patterns/abducted-cow.html stays a real .html file (matches index.json `page`
// and printed QR codes) and preserves the .rcpattern deep-link machinery.
// Do NOT add Astro `redirects` for trailing-slash pattern URLs: with
// build.format 'preserve', /patterns/foo/ and /patterns/foo both serialize to
// patterns/foo.html, so the redirect stub overwrites the real page and points at
// itself. That also destroys the .html URLs printed into QR codes. The
// trailing-slash recovery lives in src/pages/404.astro instead.
// Routes that are physically <dir>/index.html, so the server only serves them
// with a trailing slash and answers 301 without one. Mirror of DIR_INDEX in
// src/i18n/utils.ts; keep the two in step. The config cannot import from src
// because Astro loads this file before the TS pipeline exists.
const DIR_INDEX = new Set(['/', '/es/', '/patterns/', '/es/patterns/', '/studio/', '/es/studio/', '/guides/', '/es/guides/']);

/** @astrojs/sitemap strips the trailing slash off every entry, which turns the
 *  four directory-index routes into 301s. Search Console then reports them as
 *  "Page with redirect" and the hreflang annotations point at redirects too, so
 *  both the <loc> and every xhtml:link href get normalised here. */
function withCanonicalSlash(rawUrl) {
  const url = new URL(rawUrl);
  const slashed = url.pathname.endsWith('/') ? url.pathname : `${url.pathname}/`;
  if (!DIR_INDEX.has(slashed)) return rawUrl;
  url.pathname = slashed;
  return url.href;
}

/** Guides that are actually published, counted PER LANGUAGE. A guide in review
 *  is `draft: true`, so its page is never generated, and a language with none
 *  published has a /guides index with nothing on it: announcing an empty page in
 *  the sitemap invites Google to crawl it and find the noindex this site puts
 *  there, which is a contradiction rather than an instruction. Counting both
 *  languages together got that wrong the moment one of them shipped first. Read
 *  as text because this file is loaded before the TS pipeline and cannot import
 *  the content collection. */
const PUBLISHED_GUIDES = (() => {
  const by = { en: 0, es: 0 };
  const dir = new URL('./src/content/guides/', import.meta.url);
  if (!existsSync(dir)) return by;
  for (const f of readdirSync(dir).filter((n) => n.endsWith('.md'))) {
    const raw = readFileSync(new URL(f, dir), 'utf8');
    if (/^draft:\s*true\s*$/m.test(raw)) continue;
    const lang = raw.match(/^lang:\s*(\w+)/m)?.[1];
    if (lang in by) by[lang] += 1;
  }
  return by;
})();

/** Slug -> display name, read straight off the pattern JSON. This file is
 *  loaded before the TS pipeline exists, so it cannot import src/data/patterns,
 *  but the JSON it is built from is plain enough to read twice. */
const PATTERN_NAMES = Object.fromEntries(
  readdirSync(new URL('./src/data/patterns/', import.meta.url))
    .filter((f) => f.endsWith('.json'))
    .map((f) => {
      const d = JSON.parse(
        readFileSync(new URL(`./src/data/patterns/${f}`, import.meta.url), 'utf8'),
      );
      return [d.slug, { name: d.name, w: d.width, h: d.height }];
    }),
);

/** Image sitemap entries for a pattern page.
 *
 *  Search Console, 2026-12-03: Google Images carried 137 impressions and zero
 *  clicks at an average position of 66, and its queries are the generic Spanish
 *  ones web search never sees — "tapestry crochet patrones gratis" alone is the
 *  biggest non-brand query the site has. A site whose product is pictures of
 *  charts was giving image search nothing to go on, so the chart is declared
 *  here with a caption in the page's own language.
 *
 *  @astrojs/sitemap's SitemapItem type Picks a narrower set of fields, but the
 *  serialize result is passed through to SitemapStream untouched and the image
 *  namespace is on by default, so `img` is emitted. Keep the captions in step
 *  with chartAlt() in src/data/patterns.ts. */
function patternImage(rawUrl) {
  const m = new URL(rawUrl).pathname.match(/^\/(es\/)?patterns\/([a-z0-9-]+)$/);
  if (!m) return undefined;
  const [, es, slug] = m;
  const p = PATTERN_NAMES[slug];
  if (!p) return undefined;
  const { name, w, h } = p;
  const images = [{
    url: `https://getroundcraft.com/patterns/assets/${slug}-tapestry-crochet-pattern.png`,
    caption: es
      ? `Gráfico de tapestry crochet gratis: ${name}`
      : `Free tapestry crochet pattern chart: ${name}`,
    title: name,
  }];
  // The gridded render answers a different query than the flat art does —
  // "crochet tapestry grid", "diagramas patrones tapestry crochet gratis" —
  // so both are declared rather than one standing in for the other.
  if (existsSync(new URL(`./public/patterns/assets/${slug}-chart.png`, import.meta.url))) {
    images.push({
      url: `https://getroundcraft.com/patterns/assets/${slug}-chart.png`,
      caption: es
        ? `Gráfico de tapestry crochet de ${name}: ${w} puntos por ${h} filas`
        : `${name} tapestry crochet chart: ${w} stitches by ${h} rows`,
      title: name,
    });
  }
  return images;
}

export default defineConfig({
  site: 'https://getroundcraft.com',
  // inlineStylesheets 'always': the shared bundle is ~18 KB and was a
  // render-blocking request, so on a slow connection the page painted as
  // unstyled HTML and then reflowed once the CSS landed. Measured at CLS 0.2445
  // on Slow 3G, dominated by <body> losing the UA default 8px margin five
  // seconds in. Astro's 'auto' default only inlines under 4 KB.
  // The trade: ~19 KB more HTML per page and no CSS reuse across pages. Worth it
  // because nearly every visitor arrives from Ravelry on a first visit, where
  // one less round trip beats a cache that will not be reused.
  build: { format: 'preserve', inlineStylesheets: 'always' },
  // The only fenced blocks on the site are the guides' arithmetic: a labour
  // line, a materials line, a total. Shiki inlines `background-color:#24292e`
  // on every <pre>, which dropped a black terminal box into the middle of a
  // cream editorial page, and an inline style cannot be themed away. Nothing
  // here is code, so the highlighter is off and src/styles/global.css owns
  // the block in both colour schemes.
  markdown: { syntaxHighlight: false },
  i18n: {
    locales: ['en', 'es'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es' } },
      filter: (url) => {
        const m = new URL(url).pathname.match(/^\/(es\/)?guides(\/|$)/);
        return !m || PUBLISHED_GUIDES[m[1] ? 'es' : 'en'] > 0;
      },
      serialize(item) {
        item.url = withCanonicalSlash(item.url);
        if (item.links) {
          item.links = item.links.map((l) => ({ ...l, url: withCanonicalSlash(l.url) }));
        }
        const img = patternImage(item.url);
        if (img) item.img = img;
        return item;
      },
    }),
  ],
});
