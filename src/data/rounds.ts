import type { Lang } from '../i18n/utils';
import type { TagId } from './patterns';

/** Patterns worked in rounds (coasters, appliqués, amigurumi pieces): no
 *  .rcpattern, no grid, so they live apart from the tapestry catalog in
 *  patterns.ts. Each JSON is a copy of tapestry-studio's
 *  patterns/<slug>/<slug>.pattern.json, the file the launch kit renders the PDF,
 *  carousel and pins from, so the page and the PDF say the same thing. */

type L10n = Record<Lang, string>;

export interface RoundsStep { label: string; labelEs?: string; en: string; es: string; count?: string; countEs?: string; note?: L10n }
export interface RoundsPart { id: string; title: L10n; yarn: string; intro?: L10n; steps: RoundsStep[]; end?: L10n }
export interface RoundsSiteCopy { seoTitle: string; seoDesc: string; subtitle: string; about: string; bullets: string[] }

export interface RoundsPattern {
  slug: string;
  name: L10n;
  tags: TagId[];
  fandom?: L10n & { disclaimer: L10n };
  specs: { difficulty: number; time?: L10n; size: L10n; hook: string; terms: L10n };
  yarns: { id: string; hex: string; name: L10n; amount?: L10n }[];
  materials: Record<Lang, string[]>;
  notes: Record<Lang, string[]>;
  parts: RoundsPart[];
  assembly: Record<Lang, string[]>;
  tips: Record<Lang, string[]>;
  site: { publishedAt: string } & Record<Lang, RoundsSiteCopy>;
  // derived
  photo: string;
  pinImage: string;
  pdf: L10n;
  charts: Record<string, string>;
}

const files = import.meta.glob('./rounds/*.json', { eager: true, import: 'default' }) as Record<string, Omit<RoundsPattern, 'photo' | 'pinImage' | 'pdf' | 'charts'>>;

export const roundsPatterns: RoundsPattern[] = Object.values(files).map((p) => {
  const a = (f: string) => `/patterns/assets/${f}`;
  return {
    ...p,
    photo: a(`${p.slug}-photo.jpg`),
    pinImage: a(`${p.slug}-pin-photo.png`),
    pdf: { en: a(`${p.slug}-en.pdf`), es: a(`${p.slug}-es.pdf`) },
    charts: Object.fromEntries(p.parts.map((part) => [part.id, a(`${p.slug}-chart-${part.id}.svg`)])),
  };
});

export const STITCH_ABBR: Record<Lang, [string, string][]> = {
  en: [['MR', 'magic ring'], ['ch', 'chain'], ['sl st', 'slip stitch'], ['sc', 'single crochet'], ['hdc', 'half double crochet'], ['dc', 'double crochet'], ['tr', 'treble crochet'], ['inc', '2 stitches in the same stitch']],
  es: [['am', 'anillo mágico'], ['cad', 'cadena'], ['pd', 'punto deslizado'], ['pb', 'punto bajo'], ['mpa', 'medio punto alto'], ['pa', 'punto alto'], ['pad', 'punto alto doble'], ['aum', '2 puntos en el mismo punto']],
};
