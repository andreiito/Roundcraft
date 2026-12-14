#!/usr/bin/env node
// Rewrites src/data/order.json from src/data/order-rules.json and re-sorts
// public/patterns/index.json to match, so the page and the machine-readable
// catalog cannot disagree.
//
//   node scripts/order-catalog.mjs                     write, as of today
//   node scripts/order-catalog.mjs --dry-run           print the pages, write nothing
//   node scripts/order-catalog.mjs --date 2026-10-01   order as of another day
//
// The order depends on the date (seasons, the newest pattern), so it only moves
// when this runs. publish-pattern runs it on every publish; run it by hand at
// the start of a month a season opens or closes (September, November, January,
// March).

import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { computeOrder } from './lib/catalog-order.mjs';

const SOURCES = 'src/data/patterns';
const RULES = 'src/data/order-rules.json';
const ORDER = 'src/data/order.json';
const INDEX = 'public/patterns/index.json';
const PER_PAGE = 8;

export function writeCatalogOrder({ date = new Date(), dryRun = false, quiet = false } = {}) {
  const patterns = readdirSync(SOURCES)
    .filter((f) => f.endsWith('.json'))
    .map((f) => JSON.parse(readFileSync(join(SOURCES, f), 'utf8')));
  const rules = JSON.parse(readFileSync(RULES, 'utf8'));
  const order = computeOrder(patterns, rules, date);

  if (!quiet) {
    for (let i = 0; i < order.length; i += PER_PAGE) {
      console.log(`  p${i / PER_PAGE + 1}  ${order.slice(i, i + PER_PAGE).join(', ')}`);
    }
  }
  if (dryRun) return order;

  writeFileSync(ORDER, JSON.stringify(order, null, 2) + '\n');
  const index = JSON.parse(readFileSync(INDEX, 'utf8'));
  const rank = new Map(order.map((s, i) => [s, i]));
  index.patterns.sort((a, b) => (rank.get(a.slug) ?? Infinity) - (rank.get(b.slug) ?? Infinity));
  writeFileSync(INDEX, JSON.stringify(index, null, 2) + '\n');
  return order;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const at = args.indexOf('--date');
  const date = at >= 0 ? new Date(`${args[at + 1]}T12:00:00Z`) : new Date();
  if (Number.isNaN(date.getTime())) {
    console.error('--date wants YYYY-MM-DD');
    process.exit(1);
  }
  const dryRun = args.includes('--dry-run');
  writeCatalogOrder({ date, dryRun });
  console.log(dryRun ? '\nDry run: nothing was written.' : `\nWrote ${ORDER} and re-sorted ${INDEX}.`);
}
