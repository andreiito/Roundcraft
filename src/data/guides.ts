import { getCollection } from 'astro:content';
import type { Lang } from '../i18n/utils';

/** Published guides for one language, newest first.
 *
 *  A draft is visible in `astro dev` and never in a build, the same rule the
 *  guide routes use. Everything that LINKS to the guides reads this, so a
 *  language with nothing published links nowhere: the English index is real but
 *  empty until the English guide ships, and pointing the footer of all 116 pages
 *  at an empty noindex page is worse than having no link at all. */
export async function publishedGuides(lang: Lang) {
  const all = await getCollection(
    'guides',
    (g) => g.data.lang === lang && (!g.data.draft || import.meta.env.DEV),
  );
  return all.sort((a, b) => b.data.datePublished.getTime() - a.data.datePublished.getTime());
}
