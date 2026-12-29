import type { Filters } from './example-index';
import { CONTEST_EXAMPLES, LESSON_SERIES, WALKTHROUGH_IDS } from './examples';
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
  if (key === 'lesson' || key === 'lesson-core' || LESSON_SERIES.has(key))
    return { ...initial, collection: key };
  const walk = WALKTHROUGH_IDS.has(key);
  const id = walk ? key.slice('walk-'.length) : key;
  const item = CONTEST_EXAMPLES.find((e) => e.id === id);
  if (!item) return undefined;
  const collection = item.id.startsWith('igo-')
    ? 'igo-' + item.id.slice(-2, -1)
    : (item.id.split('-')[0] ?? '');
  return {
    ...initial,
    collection: walk ? 'lesson-' + collection : collection,
    year: item.year,
    problem: item.number,
  };
}
