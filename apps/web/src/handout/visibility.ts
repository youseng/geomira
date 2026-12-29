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

/** The unchanged prefix and suffix used when mapping cursor splits. */
export function commonEdges(old: string, next: string) {
  let left = 0,
    right = 0;
  const length = Math.min(old.length, next.length);
  while (left < length && old[left] === next[left]) left++;
  while (right < length - left && old[old.length - 1 - right] === next[next.length - 1 - right])
    right++;
  return { left, right };
}

/** A single Markdown part can have a public question and a hidden or removed
 * answer on opposite sides of a diagram. Interpolation through an edit spanning
 * that split cannot tell which part of the replacement belongs to the answer. */
function crossesSplit(sections: readonly Section[], part: number, old: string, next: string) {
  const { left, right } = commonEdges(old, next);
  const end = old.length - right;
  const crossed = (at: number) => left < at && at < end;
  return sections.some((s) => {
    if (s.kind !== 'writing' || s.part !== part || !s.visible) return false;
    const from = s.from ?? 0,
      to = s.to ?? old.length;
    // New text at the start of a visible slice could extend a hidden prefix.
    return crossed(from) || crossed(to) || (from > 0 && from === left && left === end);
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
    const before = old[i] ?? '',
      after = next[j] ?? '';
    if (before !== after) {
      if (privacy[i] === 'hidden' && crossesSplit(sections, i, before, after))
        changes.set(j, 'hidden');
      continue;
    }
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
