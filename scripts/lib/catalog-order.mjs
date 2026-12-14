// The catalog order, computed from src/data/order-rules.json.
//
// Why rules and not a hand list: the hand list in order.json stopped being
// maintained after 45 patterns, and every pattern missing from it fell to the
// end by date, so the 15 newest sat on pages 6 to 8 where nobody browses.
//
// The shape follows Baymard's finding that a popularity-only default makes a
// catalog look narrower than it is: the first page is a showcase of different
// kinds, each the strongest of its kind, and after it the themes take turns so
// every page carries something different.
//
//   vitrina    page 1. `layout` names each slot: "pin" takes the next of
//              `pins`, "season" the best in-season pattern, "new" the newest
//              pattern published within `newDays` (ties go to `newPrefer`,
//              then evidence). An empty slot falls back to the best remaining.
//   evidence   a score per slug from real traffic. Missing means 0.
//   recent     patterns younger than `days` get `boost` added to their score.
//   seasons    in its `months`, a matching pattern joins the "season" bucket.
//              Out of them, offSeason "last" sends it to the end of the
//              catalog and "normal" leaves it in its usual bucket.
//   buckets    first match wins. A match is any-of: series, tags, slugs,
//              slugIncludes. An empty match catches everything.
//   rotation   the order the buckets take turns in after page 1. Within a
//              bucket, highest score first, then newest. Two patterns of the
//              same series are never placed back to back when avoidable.

const matches = (p, m = {}) => {
  const keys = Object.keys(m);
  if (!keys.length) return true;
  return (
    (m.series ?? []).includes(p.series) ||
    (m.tags ?? []).some((t) => p.tags.includes(t)) ||
    (m.slugs ?? []).includes(p.slug) ||
    (m.slugIncludes ? p.slug.includes(m.slugIncludes) : false)
  );
};

const daysBetween = (a, b) => Math.round((b - a) / 86_400_000);

export function computeOrder(patterns, rules, today = new Date()) {
  const month = today.getUTCMonth() + 1;
  const age = (p) => daysBetween(new Date(`${p.publishedAt}T00:00:00Z`), today);
  const score = (p) =>
    (rules.evidence?.[p.slug] ?? 0) + (age(p) <= (rules.recent?.days ?? 0) ? rules.recent?.boost ?? 0 : 0);
  const byScore = (a, b) =>
    score(b) - score(a) || (a.publishedAt < b.publishedAt ? 1 : a.publishedAt > b.publishedAt ? -1 : a.slug.localeCompare(b.slug));

  const seasonOf = (p) => (rules.seasons ?? []).find((s) => matches(p, s.match));
  const inSeason = (p) => seasonOf(p)?.months.includes(month) ?? false;
  const sentLast = (p) => {
    const s = seasonOf(p);
    return s && !s.months.includes(month) && s.offSeason === 'last';
  };

  const bySlug = new Map(patterns.map((p) => [p.slug, p]));
  const missingPins = (rules.vitrina?.pins ?? []).filter((s) => !bySlug.has(s));
  if (missingPins.length) throw new Error(`order-rules.json pins patterns that do not exist: ${missingPins.join(', ')}`);

  const used = new Set();
  const take = (p) => { used.add(p.slug); return p; };
  const free = () => patterns.filter((p) => !used.has(p.slug) && !sentLast(p));

  // Page 1.
  const pins = [...(rules.vitrina?.pins ?? [])];
  const prefer = rules.vitrina?.newPrefer ?? [];
  const page1 = [];
  for (const slot of rules.vitrina?.layout ?? []) {
    let pick;
    if (slot === 'pin') {
      while (pins.length && !pick) {
        const p = bySlug.get(pins.shift());
        if (!used.has(p.slug)) pick = p;
      }
    } else if (slot === 'season') {
      pick = free().filter(inSeason).sort(byScore)[0];
    } else if (slot === 'new') {
      const fresh = free().filter((p) => age(p) <= (rules.vitrina?.newDays ?? 0));
      const newest = fresh.reduce((m, p) => (p.publishedAt > m ? p.publishedAt : m), '');
      pick = fresh
        .filter((p) => p.publishedAt === newest)
        .sort((a, b) => {
          const ia = prefer.indexOf(a.slug), ib = prefer.indexOf(b.slug);
          return (ia < 0 ? Infinity : ia) - (ib < 0 ? Infinity : ib) || byScore(a, b);
        })[0];
    }
    pick ??= free().sort(byScore)[0];
    if (pick) page1.push(take(pick));
  }

  // The rest, themes taking turns.
  const bucketOf = (p) => (inSeason(p) ? 'season' : (rules.buckets ?? []).find((b) => matches(p, b.match))?.name ?? 'graphic');
  const queues = new Map();
  for (const p of free()) {
    const b = bucketOf(p);
    if (!queues.has(b)) queues.set(b, []);
    queues.get(b).push(p);
  }
  for (const q of queues.values()) q.sort(byScore);

  const rotation = [...(rules.rotation ?? [])];
  for (const b of queues.keys()) if (!rotation.includes(b)) rotation.push(b);

  const out = [...page1];
  while (rotation.some((b) => queues.get(b)?.length)) {
    for (const b of rotation) {
      const q = queues.get(b);
      if (!q?.length) continue;
      const prev = out[out.length - 1];
      const i = q.findIndex((p) => !p.series || p.series !== prev?.series);
      out.push(take(q.splice(i < 0 ? 0 : i, 1)[0]));
    }
  }

  out.push(...patterns.filter((p) => !used.has(p.slug)).sort(byScore));
  return out.map((p) => p.slug);
}
