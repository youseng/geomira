/**
 * A separately tested consequence requiring only one configuration belongs
 * to that configuration's fold. Its own derivation retains every actual parent,
 * including any earlier result in the same group.
 */
import type { FoundFact, StandardSource } from './types';

export function attribute(
  shown: readonly FoundFact[],
  parents: readonly string[],
): StandardSource | undefined {
  let source: StandardSource | undefined;
  const ids = new Set<string>();
  for (const key of parents) {
    const f = shown.find((x) => x.key === key);
    if (f?.identification) {
      ids.add(key);
      continue;
    }
    const s = f?.standard;
    if (!s) return undefined;
    if (source && (s.name !== source.name || s.triangle?.join(',') !== source.triangle?.join(',')))
      return undefined;
    source = s;
    for (const id of s.parents) ids.add(id);
  }
  return (
    source && {
      ...source,
      parents: [...ids],
      reason: 'This follows from the checked relations in this group and the construction.',
    }
  );
}

/**
 * Match the view and the benchmark. Each fold starts where its first member
 * occurred. A change of distinguished vertex does not start a second fold.
 */
export function displayOrder(facts: readonly FoundFact[]): FoundFact[] {
  const folds = new Map<string, FoundFact[]>();
  const regular: FoundFact[] = [];
  for (const f of facts) {
    if (f.tier !== 4) {
      regular.push(f);
      continue;
    }
    const t = f.standard?.triangle;
    const key = t
      ? [...t].sort((a, b) => a - b).join(',')
      : (f.standard?.name ?? f.tag?.name ?? 'standard');
    const fold = folds.get(key) ?? [];
    fold.push(f);
    folds.set(key, fold);
  }
  regular.sort((a, b) => (a.tier ?? 1) - (b.tier ?? 1));
  return [...regular, ...[...folds.values()].flat()];
}
