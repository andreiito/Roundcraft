#!/usr/bin/env node
/**
 * The countable half of the guide standard.
 *
 *     node scripts/check-guides.mjs
 *
 * Why it exists. `src/content.config.ts` validates the frontmatter, so what is
 * missing is everything that spans frontmatter and body: whether the published
 * arithmetic matches the app's own formula, whether the answer really is in the
 * first screen, whether two guides have quietly become one guide twice.
 *
 * Same split as copyRules.mjs, for the reason recorded there: only countable
 * things are hard, because a build that fails on style gets worked around
 * rather than obeyed. Tone lives in the guide-writing skill.
 */

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { vocabularyOverlap } from '../src/data/copyRules.mjs';

const DIR = 'src/content/guides';
const WORDS = { min: 900, max: 1500 };
const OVERLAP_MAX = 0.30;        // above this, two guides are one doorway page
const FIRST_SCREEN = 400;        // characters the answer must appear within
const STALE_DAYS = 180;
const BANNED = ['descarga la app', 'desbloquea', 'unlock', 'revoluciona'];

/** Mirror of computeQuote() in roundcraft/src/features/quote/hooks.ts. */
const quote = ({ hours, rate, materials, marginPct }) =>
  (hours * rate + materials) * (1 + marginPct / 100);

function parse(file) {
  const raw = readFileSync(join(DIR, file), 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${file}: no frontmatter`);
  const [, fm, body] = m;
  const num = (k) => {
    const v = fm.match(new RegExp(`^\\s*${k}: ([\\d.]+)`, 'm'));
    return v ? Number(v[1]) : null;
  };
  return {
    file,
    body,
    worked: ['hours', 'rate', 'materials', 'marginPct', 'total']
      .reduce((o, k) => ((o[k] = num(k)), o), {}),
    sourceIds: [...fm.matchAll(/^\s*- id: (\S+)/gm)].map((x) => x[1]),
    pricesObservedOn: fm.match(/^pricesObservedOn: (\S+)/m)?.[1] ?? null,
    campaign: fm.match(/^campaign: (\S+)/m)?.[1] ?? null,
  };
}

const guides = readdirSync(DIR).filter((f) => f.endsWith('.md')).map(parse);
const errors = [];
const warnings = [];

for (const g of guides) {
  const words = g.body.split(/\s+/).filter(Boolean).length;
  const E = (msg) => errors.push(`${g.file}: ${msg}`);
  const W = (msg) => warnings.push(`${g.file}: ${msg}`);

  if (words < WORDS.min || words > WORDS.max) E(`${words} words, want ${WORDS.min}-${WORDS.max}`);
  if (g.body.includes('—')) E('em dash present (BRAND.md bans it)');
  if (!g.campaign) E('no campaign, so installs cannot be attributed');

  // The answer in the first screen, made countable.
  const head = g.body.slice(0, FIRST_SCREEN);
  if (!/[$€]\s?[\d.,]+/.test(head)) E(`no figure in the first ${FIRST_SCREEN} characters`);

  for (const b of BANNED) {
    if (g.body.toLowerCase().includes(b)) E(`banned phrase: "${b}"`);
  }

  // Exactly one app link, and nothing after it. The CTA lives in GuidePage, so
  // a link inside the body means a second one.
  const bodyLinks = [...g.body.matchAll(/play\.google\.com/g)].length;
  if (bodyLinks > 0) E('app link inside the body; the CTA belongs to GuidePage');

  // The arithmetic the reader is asked to trust.
  if (g.worked.total != null) {
    const want = quote(g.worked);
    if (Math.abs(want - g.worked.total) > 0.01) {
      E(`worked total ${g.worked.total} but computeQuote gives ${want.toFixed(2)}`);
    }
    if (!g.body.includes(String(g.worked.total))) {
      E(`worked total ${g.worked.total} never appears in the body`);
    }
  }

  if (!g.sourceIds.length) E('no sources; every figure must cite one');

  if (g.pricesObservedOn) {
    const age = (Date.now() - Date.parse(g.pricesObservedOn)) / 86400000;
    if (age > STALE_DAYS) W(`prices observed ${Math.round(age)} days ago, recheck`);
  }
}

// Doorway check: two country guides that share a body are one page twice.
for (let i = 0; i < guides.length; i++) {
  for (let j = i + 1; j < guides.length; j++) {
    const o = vocabularyOverlap(guides[i].body, guides[j].body);
    if (o > OVERLAP_MAX) {
      errors.push(`${guides[i].file} / ${guides[j].file}: ${Math.round(o * 100)}% shared vocabulary (max ${OVERLAP_MAX * 100}%)`);
    }
  }
}

for (const w of warnings) console.warn(`  warn  ${w}`);
for (const e of errors) console.error(`  FAIL  ${e}`);
console.log(`\n  ${guides.length} guide(s), ${errors.length} error(s), ${warnings.length} warning(s)`);
process.exit(errors.length ? 1 : 0);
