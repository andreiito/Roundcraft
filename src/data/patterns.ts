import { readFileSync } from 'node:fs';

import type { Lang } from '../i18n/utils';

import order from './order.json';
import tagsJson from './tags.json';
import seriesJson from './series.json';
import { hardFailures } from './copyRules.mjs';

/** Real pixel size of a preview, read out of the PNG header at build time.
 *
 *  The three templates that render a preview used to hardcode 780x1320 for all
 *  of them, which was true of exactly one pattern. The rest range from 320x600
 *  to 980x660 (landscape), so the browser reserved a box of the wrong shape and
 *  resized it once the real image decoded. Nothing today paints in that gap,
 *  because the PNGs are small enough to arrive before the render-blocking CSS,
 *  but that is load-order luck rather than a guarantee.
 *
 *  Read from the file instead of stored per pattern: a number copied into JSON
 *  by hand is a number that goes stale the first time an image is re-exported.
 *  Build-time only, so this module must never reach the client. */
/** Whether a file exists in the published assets folder. Build-time only, like
 *  previewSize: presence on disk is the registration, so a regenerated or
 *  deleted asset needs no second edit to stay truthful. */
function hasAsset(file: string): boolean {
  try {
    readFileSync(new URL(`../../public/patterns/assets/${file}`, import.meta.url));
    return true;
  } catch {
    return false;
  }
}

function pngSize(file: string, required: boolean): { w: number; h: number } | null {
  const path = new URL(`../../public/patterns/assets/${file}`, import.meta.url);
  let head: Buffer;
  try {
    head = readFileSync(path).subarray(0, 24);
  } catch {
    if (!required) return null;
    throw new Error(`Missing image: expected public/patterns/assets/${file}`);
  }
  // PNG: 8-byte signature, then the IHDR chunk, whose width and height are the
  // two big-endian uint32s at offsets 16 and 20.
  if (head.toString('binary', 1, 4) !== 'PNG' || head.toString('ascii', 12, 16) !== 'IHDR') {
    throw new Error(`${file} is not a PNG with a leading IHDR chunk`);
  }
  return { w: head.readUInt32BE(16), h: head.readUInt32BE(20) };
}

/** Tag vocabulary for the catalog filter, shared with scripts/add-pattern.mjs
 *  so a tag cannot be spelled one way in the data and another in the UI. Add a
 *  tag to tags.json before using it: the filter chips are derived from the tags
 *  actually in use, so an unused tag never shows up as a dead-end chip. */
export const TAGS: Record<string, { en: string; es: string }> = tagsJson;

export type TagId = keyof typeof tagsJson;

/** A series is a NARROWER grouping than a tag: `animals` holds a frog, an ant, a
 *  dinosaur and four cats, which is not what "more like this" means. Tags drive
 *  the catalog filter and are user-facing; a series drives recommendations and
 *  exists only to answer "show me the rest of these". Optional -- a pattern that
 *  belongs to no group still gets tag-based recommendations. */
export const SERIES: Record<string, { en: string; es: string }> = seriesJson;
export type SeriesId = keyof typeof seriesJson;

/**
 * What a pattern actually has to say for itself. One JSON file per pattern in
 * ./patterns/, written by scripts/add-pattern.mjs and then filled in by hand.
 *
 * Only the fields that need a person are here. Everything else about a pattern
 * follows from its slug and its dimensions, and repeating derivable values per
 * pattern is how they drift: a stitch count that no longer matches the chart, a
 * licence line that says something different on one page.
 */
interface PatternSource {
  slug: string;
  /** Display name. Shorter than the name inside the .rcpattern, which carries
   *  the publisher because the app uses it as the imported project's name. */
  name: string;
  width: number;
  height: number;
  colors: number;
  publishedAt: string;
  tags: TagId[];
  series?: SeriesId;
  locales: Record<Lang, { seoDesc: string; about: string; bullets: string[] }>;
}

interface PatternLocale {
  seoTitle: string;
  seoDesc: string;
  subtitle: string;
  aboutTitle: string;
  about: string;
  bullets: string[];
  importNote: string;
  license: string;
  appPitch: string;
}

export interface Pattern {
  slug: string;
  name: string;
  width: number;
  height: number;
  colors: number;
  publishedAt: string;
  preview: string;
  /** Intrinsic pixel size of `preview`, so every <img> can reserve the right
   *  shape instead of one shape for all of them. */
  previewW: number;
  previewH: number;
  /** 1200x630 for link previews. Portrait is wrong here: WhatsApp, Facebook
   *  and the summary_large_image card this site declares all crop to about
   *  1.91:1, so the pin render lost the top and bottom of the chart. Built by
   *  scripts/render-og-images.py. */
  ogImage: string;
  /** 1000x1500, the shape Pinterest wants. Separate from ogImage because the
   *  two surfaces disagree about aspect ratio, and one field serving both is
   *  how the save button ends up pinning a letterboxed image. */
  pinImage: string;
  /** The pin image with the catalog URL stamped into it, for handing to the
   *  native share sheet. Null where scripts/render-share-images.py had nothing
   *  safe to write on, in which case the share rail sends text and a link
   *  instead — which is also what it does on a browser with no file support. */
  shareImage: string | null;
  /** The gridded chart, rendered from the published .rcpattern by
   *  scripts/render-chart-images.py. Separate from `preview`, which is the same
   *  art with no rules: image search is asked for a grid ("crochet tapestry
   *  grid", "diagramas patrones tapestry crochet gratis") and flat art does not
   *  answer that. Null until the script has run for the slug. */
  chartImage: string | null;
  /** Intrinsic size of `chartImage`, so the box is reserved before it decodes.
   *  The charts run from 700x1219 to 1115x1252, so one hardcoded shape would be
   *  wrong for nearly all of them. */
  chartW: number | null;
  chartH: number | null;
  pdf: { en: string; es: string };
  rcpattern: string;
  /** Absolute URL on the andreiito.github.io host, which GitHub redirects to
   *  getroundcraft.com. The app validates this string against its import
   *  allow-list before fetching, and the version on the Play Store today only
   *  allows the github.io prefix, so pointing this at getroundcraft.com would
   *  break importing for everyone who has not updated.
   *
   *  The app source already accepts both hosts (ALLOWED_IMPORT_URL_PREFIXES in
   *  src/features/tapestry/importPattern.ts). Switch IMPORT_HOST below to
   *  https://getroundcraft.com once that release has been out long enough, and
   *  drop the redirect hop. */
  deepLinkTarget: string;
  tags: TagId[];
  series?: SeriesId;
  meta: { en: string; es: string };
  locales: Record<Lang, PatternLocale>;
}

const IMPORT_HOST = 'https://andreiito.github.io/Roundcraft';

/** Boilerplate that is the same on every pattern page, so it is written once. */
const SHARED = {
  en: {
    aboutTitle: 'About this pattern',
    importNote:
      'Import it in RoundCraft (v1.0.15+): Tools, then Tapestry, then Import. Follow the chart stitch by stitch with the built-in counter.',
    license:
      'Personal use. You may sell the finished items. Please do not redistribute the PDF. This pattern is always free on this page.',
    appPitch:
      'RoundCraft is the professional crochet app. Smart row counters, a project timer and a quote calculator to price your finished pieces, plus a tapestry mode to follow this pattern stitch by stitch.',
    seoTitle: (name: string) => `${name}: Free Tapestry Crochet Pattern | RoundCraft`,
    subtitle: (p: PatternSource) =>
      `${p.width} × ${p.height} · ${(p.width * p.height).toLocaleString('en-US')} stitches · ${p.colors} colors · by NaredCraft`,
    meta: (p: PatternSource) => `${p.width} × ${p.height} · ${p.colors} colors · tapestry crochet`,
  },
  es: {
    aboutTitle: 'Sobre este patrón',
    importNote:
      'Impórtalo en RoundCraft (v1.0.15+): Herramientas, luego Tapestry, luego Importar. Sigue el chart punto por punto con el contador integrado.',
    license:
      'Uso personal. Puedes vender las piezas terminadas. No redistribuyas el PDF. Este patrón es siempre gratuito en esta página.',
    appPitch:
      'RoundCraft es la app profesional para tejer. Contadores de vueltas inteligentes, cronómetro de proyecto y calculadora para cotizar tus piezas, con modo tapestry para seguir este patrón punto por punto.',
    seoTitle: (name: string) => `${name}: Patrón de Tapestry Crochet Gratis | RoundCraft`,
    subtitle: (p: PatternSource) =>
      `${p.width} × ${p.height} · ${(p.width * p.height).toLocaleString('es-MX')} puntos · ${p.colors} colores · por NaredCraft`,
    meta: (p: PatternSource) => `${p.width} × ${p.height} · ${p.colors} colores · tapestry crochet`,
  },
} as const;

function expand(src: PatternSource): Pattern {
  const { slug } = src;
  // A stub written by add-pattern.mjs and never filled in would publish a page
  // with a blank description, so the build stops instead.
  for (const lang of ['en', 'es'] as const) {
    const l = src.locales?.[lang];
    const missing = !l?.about?.trim() || !l?.seoDesc?.trim() || !l?.bullets?.length;
    if (missing) {
      throw new Error(
        `src/data/patterns/${slug}.json is missing ${lang} copy (seoDesc, about, bullets). ` +
        `Fill it in, or delete the file to unpublish the pattern.`,
      );
    }
    // The countable half of the copy standard, enforced where it cannot be
    // skipped. It was set catalogue-wide on 2026-08-28, lived only in that
    // commit message, and every pattern published from 2026-09-03 drifted past
    // it. The rules themselves are in copyRules.mjs, shared with
    // scripts/check-copy.mjs so the gate and the report cannot disagree.
    //
    // Only objective things fail a build. Tone is the pattern-copy skill's job.
    const broken = hardFailures(lang, src.locales[lang]);
    if (broken.length) {
      throw new Error(
        `src/data/patterns/${slug}.json breaks the copy standard:\n  ` +
        broken.join('\n  ') +
        `\nSee the pattern-copy skill, or run: node scripts/check-copy.mjs`,
      );
    }
  }
  const locales = {} as Record<Lang, PatternLocale>;
  for (const lang of ['en', 'es'] as const) {
    const shared = SHARED[lang];
    locales[lang] = {
      seoTitle: shared.seoTitle(src.name),
      seoDesc: src.locales[lang].seoDesc,
      subtitle: shared.subtitle(src),
      aboutTitle: shared.aboutTitle,
      about: src.locales[lang].about,
      bullets: src.locales[lang].bullets,
      importNote: shared.importNote,
      license: shared.license,
      appPitch: shared.appPitch,
    };
  }
  const preview = pngSize(`${slug}-tapestry-crochet-pattern.png`, true)!;
  const chart = pngSize(`${slug}-chart.png`, false);
  return {
    ...src,
    preview: `/patterns/assets/${slug}-tapestry-crochet-pattern.png`,
    previewW: preview.w,
    previewH: preview.h,
    ogImage: hasAsset(`${slug}-og.png`)
      ? `/patterns/assets/${slug}-og.png`
      : `/patterns/assets/${slug}-pin-photo.png`,
    pinImage: `/patterns/assets/${slug}-pin-photo.png`,
    shareImage: hasAsset(`${slug}-share.png`) ? `/patterns/assets/${slug}-share.png` : null,
    chartImage: chart ? `/patterns/assets/${slug}-chart.png` : null,
    chartW: chart?.w ?? null,
    chartH: chart?.h ?? null,
    pdf: { en: `/patterns/assets/${slug}-en.pdf`, es: `/patterns/assets/${slug}-es.pdf` },
    rcpattern: `/patterns/assets/${slug}.rcpattern`,
    deepLinkTarget: `${IMPORT_HOST}/patterns/assets/${slug}.rcpattern`,
    meta: { en: SHARED.en.meta(src), es: SHARED.es.meta(src) },
    locales,
  };
}

// Every JSON file in ./patterns is a published pattern. Adding one is the whole
// registration step; nothing has to be imported or listed by hand.
const sources = Object.values(
  import.meta.glob<{ default: PatternSource }>('./patterns/*.json', { eager: true }),
).map((m) => m.default);

/** Catalog order, chosen by hand in order.json rather than derived from the
 *  publish date. Publication order put whole series back to back, so the grid
 *  read as three emoji, three coffee things, three spooky things; the hand
 *  order interleaves them and the first screen carries the range instead of one
 *  theme. Shared with scripts/add-pattern.mjs, which sorts index.json by the
 *  same list, so the page and the machine-readable catalog cannot disagree.
 *
 *  A slug missing from the list lands at the end by publish date instead of
 *  disappearing, so publishing a pattern and naming its position stay separate
 *  steps. A slug in the list with no pattern is a typo and fails the build. */
const rank = new Map(order.map((slug, i) => [slug, i]));

const unknown = order.filter((slug) => !sources.some((s) => s.slug === slug));
if (unknown.length) {
  throw new Error(`src/data/order.json lists patterns that do not exist: ${unknown.join(', ')}`);
}

export const patterns: Pattern[] = sources
  .sort((a, b) => {
    const ra = rank.get(a.slug) ?? Infinity;
    const rb = rank.get(b.slug) ?? Infinity;
    if (ra !== rb) return ra - rb;
    return a.publishedAt < b.publishedAt ? -1 : a.publishedAt > b.publishedAt ? 1 : a.slug.localeCompare(b.slug);
  })
  .map(expand);

/** Tags in use across the published patterns, in TAGS declaration order, so the
 *  filter chips stay stable rather than reordering as patterns are added. */
export function activeTags(list: Pattern[]): TagId[] {
  const used = new Set(list.flatMap((p) => p.tags));
  return (Object.keys(tagsJson) as TagId[]).filter((id) => used.has(id));
}

export const getPattern = (slug: string) => patterns.find((p) => p.slug === slug);

/** Filename a download lands under. The assets on disk are named by slug, which
 *  tells a person nothing once the file is sitting in their Downloads folder
 *  next to forty other PDFs. The brand goes first so every RoundCraft pattern
 *  files together alphabetically.
 *
 *  Both PDFs of a pattern would otherwise collide and become "… (1).pdf", so
 *  the language is part of the name rather than a guess the browser makes. */
/** Alt text for a chart image, in the language of the page showing it.
 *
 *  This was hardcoded English on the Spanish pages too. Google Images is where
 *  the Spanish demand for these charts actually lands — "tapestry crochet
 *  patrones gratis" is the biggest non-brand query the site has, and it is an
 *  image query — so the one line that says what the picture is never matched
 *  what anyone typed. Keep the technique term in both: searchers write it in
 *  English word order even when the rest of the query is Spanish. */
export function chartAlt(name: string, lang: Lang): string {
  return lang === 'es'
    ? `Gráfico de tapestry crochet gratis: ${name}`
    : `Free tapestry crochet pattern chart: ${name}`;
}

/** Alt for the gridded chart. Distinct from chartAlt(): two images on one
 *  page must not describe themselves the same way, and the stitch count is the
 *  part a reader who cannot see the grid actually needs. */
export function gridAlt(name: string, width: number, height: number, lang: Lang): string {
  return lang === 'es'
    ? `Gráfico de tapestry crochet de ${name}: ${width} puntos por ${height} filas`
    : `${name} tapestry crochet chart: ${width} stitches by ${height} rows`;
}

export function downloadName(pattern: Pattern, kind: 'pdf-en' | 'pdf-es' | 'rcpattern'): string {
  const base = `RoundCraft free pattern - ${pattern.name}`;
  if (kind === 'rcpattern') return `${base}.rcpattern`;
  return `${base} (${kind === 'pdf-en' ? 'EN' : 'ES'}).pdf`;
}

/** Tags nearly every pattern carries say nothing about similarity, so they are
 *  worth nothing in the score. `tapestry` is on all of them: counting it would
 *  give every pair the same bonus, which is the same as counting nothing while
 *  looking like a signal. */
const COMMON_TAGS = new Set(
  (Object.keys(TAGS) as TagId[]).filter(
    (t) => patterns.filter((p) => p.tags.includes(t)).length > patterns.length * 0.6,
  ),
);

/** Skill tags are a real but weak signal: two beginner patterns have something
 *  in common, just far less than two cats do. */
const SKILL_TAGS = new Set<TagId>(['beginner', 'intermediate', 'advanced'] as TagId[]);

/** What to show under "you might also like", ranked. Same series outranks any
 *  number of shared tags, because a series is an explicit statement that two
 *  patterns are the same thing in different clothes.
 *
 *  Returned in two lists rather than one: the rest of a series is a different
 *  promise from a loose recommendation, and collapsing them would bury three
 *  cats among six animals. */
export function related(pattern: Pattern, limit = 6): { series: Pattern[]; alsoLike: Pattern[] } {
  const inSeries = pattern.series
    ? patterns.filter((p) => p.slug !== pattern.slug && p.series === pattern.series)
    : [];

  const seen = new Set([pattern.slug, ...inSeries.map((p) => p.slug)]);
  const scored = patterns
    .filter((p) => !seen.has(p.slug))
    .map((p) => {
      let score = 0;
      if (p.series && p.series === pattern.series) score += 100;
      for (const t of p.tags) {
        if (!pattern.tags.includes(t) || COMMON_TAGS.has(t)) continue;
        score += SKILL_TAGS.has(t) ? 2 : 10;
      }
      return { p, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  return { series: inSeries.slice(0, limit), alsoLike: scored.slice(0, limit).map((x) => x.p) };
}
