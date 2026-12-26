import type { Filters } from './example-index';
import { CONTEST_EXAMPLES, WALKTHROUGHS } from './examples';
import { collections } from './regional-examples';

export const initial: Filters = { q: '', collection: '', year: '', problem: '' };
export const shortlist: Filters = { ...initial, collection: 'isl' };

/** Only bundled papers can supply an example link. Opening one always previews first. */
export function exampleLink(hash: string): Filters | undefined {
  if (hash === '#shortlist') return shortlist;
  if (!hash.startsWith('#examples/')) return undefined;
  const key = hash.slice('#examples/'.length);
  if (key === 'imo' || key === 'isl' || collections.some(([code]) => code === key))
    return { ...initial, collection: key };
  if (
    key === 'lesson' ||
    key === 'lesson-core' ||
    /^lesson-igo-[eia]$/u.test(key) ||
    WALKTHROUGHS.some((e) => 'lesson-' + e.family === key)
  )
    return { ...initial, collection: key };
  const walk = WALKTHROUGHS.find((e) => e.id === key);
  if (walk)
    return {
      ...initial,
      collection:
        walk.family === 'igo' ? 'lesson-igo-' + key.slice(-2, -1) : 'lesson-' + walk.family,
      year: walk.year,
      problem: walk.number,
    };
  const item = CONTEST_EXAMPLES.find((e) => e.id === key);
  if (!item) return undefined;
  const collection = item.id.startsWith('igo-')
    ? 'igo-' + item.id.slice(-2, -1)
    : (item.id.split('-')[0] ?? '');
  return { ...initial, collection, year: item.year, problem: item.number };
}
