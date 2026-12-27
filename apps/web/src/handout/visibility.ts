import type { PortableHandout } from '@geomira/lang/portable';

type Section = PortableHandout['sections'][number];
type Visibility = 'hidden' | 'omitted';

function restrictedParts(sections: readonly Section[], text: readonly string[]) {
  const printed = new Map<number, number>();
  for (const s of sections) {
    if (s.kind !== 'writing' || s.part === undefined) continue;
    const length = (s.to ?? text[s.part]?.length ?? 0) - (s.from ?? 0);
    printed.set(s.part, (printed.get(s.part) ?? 0) + (s.visible ? length : 0));
  }
  return text.map((value, i): Visibility | undefined => {
    const size = printed.get(i);
    if (size === undefined) return 'omitted';
    return size < value.length ? 'hidden' : undefined;
  });
}

/** Inserting a Markdown break inside a solution must keep the pieces private.
 * Joining public text to an answer is ambiguous. Keep the joined section in
 * the layout for the author to review before including it. Exact matches,
 * including moves, and genuine insertions retain the ordinary rules. */
export function protectBoundaries(
  sections: readonly Section[],
  old: readonly string[],
  next: readonly string[],
  anchors: readonly [number, number][],
  matches: ReadonlyMap<number, number>,
) {
  const privacy = restrictedParts(sections, old);
  const changes = new Map<number, Visibility>();
  if (!privacy.some(Boolean)) return changes;
  const kept = new Set<number>();
  const moved = new Set<number>();
  for (const [i, j] of matches) {
    if (old[i] !== next[j]) continue;
    kept.add(i);
    moved.add(j);
  }
  let left = 0,
    right = 0;
  for (const [i, j] of anchors) {
    const original = [];
    const changed = [];
    for (; left < i; left++) if (!kept.has(left)) original.push(privacy[left]);
    for (; right < j; right++) if (!moved.has(right)) changed.push(right);
    left = i + 1;
    right = j + 1;
    if (!original.some(Boolean) || !changed.length) continue;
    if (original.length === 1 && changed.length === 1) continue;
    const mode = original.every((v) => v === 'omitted') ? 'omitted' : 'hidden';
    for (const part of changed) changes.set(part, mode);
  }
  return changes;
}

export function reviewVisibility(sections: Section[], changes: ReadonlyMap<number, Visibility>) {
  if (!changes.size) return sections;
  return sections.flatMap((s): Section[] => {
    const mode = s.kind === 'writing' && s.part !== undefined ? changes.get(s.part) : undefined;
    if (mode === 'omitted') return [];
    return [mode === 'hidden' ? { ...s, visible: false } : s];
  });
}
