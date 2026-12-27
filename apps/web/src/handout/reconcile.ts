/** Source references are indices in the Markdown parser's output. The layout
 * can hide, move, split or omit references without copying the solution. */
import type { Document } from '@geomira/kernel/document';
import type { PortableHandout } from '@geomira/lang/portable';
import { writeUpParts } from '../writeup-parts';
import { protectBoundaries, reviewVisibility } from './visibility';

type Section = PortableHandout['sections'][number];
type Writing = Extract<Section, { kind: 'writing' }>;

export function partsFor(source: string): readonly string[] {
  // The initial empty editor still offers a place to type export-only text.
  return source.trim() ? writeUpParts(source) : [source];
}

/** UTF-16 offsets can fall in the middle of a mathematical symbol or a
 * Windows newline after a rewrite. Keep both halves with the first slice. */
export function wholeBoundary(source: string, at: number): number {
  const surrogate = (source.codePointAt(at - 1) ?? 0) > 0xffff;
  const newline = source[at - 1] === '\r' && source[at] === '\n';
  return surrogate || newline ? at + 1 : at;
}

export function checkReferences(layout: PortableHandout, source: string): boolean {
  const parts = partsFor(source);
  const used = new Map<number, { start: number; end: number }[]>();
  for (const section of layout.sections) {
    if (section.kind !== 'writing' || section.part === undefined) continue;
    const value = parts[section.part];
    if (value === undefined) return false;
    const start = section.from ?? 0,
      end = section.to ?? value.length;
    if (wholeBoundary(value, start) !== start || wholeBoundary(value, end) !== end) return false;
    const ranges = used.get(section.part) ?? [];
    if (end > value.length || ranges.some((r) => r.start < end && start < r.end)) return false;
    ranges.push({ start, end });
    used.set(section.part, ranges);
  }
  return true;
}

/** Resolve layer names across reloads. In a single session stable ids survive renames. */
export function syncLayers(
  layout: PortableHandout,
  doc: Document,
  old?: Document,
): PortableHandout {
  if (old?.layers === doc.layers) return layout;
  const current = new Map(doc.layers.map((l) => [l.id, l.name]));
  const live = new Set(current.values());
  const names = new Map(old?.layers.map((l) => [l.name, current.get(l.id)]));
  const sections = layout.sections.map((s) => {
    if (s.kind !== 'diagram') return s;
    const layers = s.layers
      .map((n) => (live.has(n) ? n : (names.get(n) ?? n)))
      .filter((n) => live.has(n));
    if (layers.length === s.layers.length && layers.every((n, i) => n === s.layers[i])) return s;
    return { ...s, layers: [...new Set(layers)] };
  });
  if (sections.every((s, i) => s === layout.sections[i])) return layout;
  return { ...layout, sections };
}

/** Longest common subsequence anchors unchanged paragraphs, including repeated
 * ones. Within the gaps a replacement edits the old slot before creating more. */
function anchors(old: readonly string[], next: readonly string[]) {
  const width = next.length + 1;
  const table = new Uint16Array((old.length + 1) * width);
  function at(i: number, j: number) {
    return table[i * width + j] ?? 0;
  }
  for (let i = old.length - 1; i >= 0; i--)
    for (let j = next.length - 1; j >= 0; j--)
      table[i * width + j] =
        old[i] === next[j] ? 1 + at(i + 1, j + 1) : Math.max(at(i + 1, j), at(i, j + 1));
  const pairs: [number, number][] = [];
  let i = 0,
    j = 0;
  while (i < old.length && j < next.length) {
    if (old[i] === next[j]) pairs.push([i++, j++]);
    else if (old.length - i === next.length - j && at(i + 1, j + 1) === at(i, j)) {
      // A substitution preserves just as many anchors. Prefer the unchanged
      // copy in its existing slot when several claims have identical text.
      i++;
      j++;
    } else if (at(i + 1, j) > at(i, j + 1)) i++;
    else j++;
  }
  pairs.push([old.length, next.length]);
  return pairs;
}

/** After the in-order anchors, preserve verbatim claims that changed places.
 * Otherwise an omitted claim could return, or a private edit could disappear. */
function matchMoves(old: readonly string[], next: readonly string[], matches: Map<number, number>) {
  const used = new Set(matches.values());
  const unclaimed = new Map<string, number[]>();
  for (const [i, text] of next.entries()) {
    if (used.has(i)) continue;
    const slots = unclaimed.get(text) ?? [];
    slots.push(i);
    unclaimed.set(text, slots);
  }
  for (const [i, text] of old.entries()) {
    if (matches.has(i)) continue;
    const slot = unclaimed.get(text)?.shift();
    if (slot === undefined) continue;
    matches.set(i, slot);
    used.add(slot);
  }
  return used;
}

function links(old: readonly string[], next: readonly string[]) {
  if (old.length > 1024 || next.length > 1024)
    throw new Error('Too many source sections for the saved handout.');
  const pairs = anchors(old, next);
  const result = new Map(pairs.slice(0, -1));
  const used = matchMoves(old, next, result);
  let left = 0,
    right = 0;
  for (const [i, j] of pairs) {
    while (left < i && right < j) {
      if (result.has(left)) left++;
      else if (used.has(right)) right++;
      else result.set(left++, right++);
    }
    left = i + 1;
    right = j + 1;
  }
  return { matched: result, pairs };
}

function linked(s: Section): s is Writing & { part: number } {
  return s.kind === 'writing' && s.part !== undefined;
}

/** When whole claims followed source order, keep the same printing slots
 * around diagrams and page breaks. Preserve customized ordering and splits. */
function followOrder(previous: readonly Section[], next: Section[]) {
  let last = -1;
  for (const s of previous) {
    if (!linked(s)) continue;
    if (s.from !== undefined || s.part <= last) return;
    last = s.part;
  }
  const ordered = next.filter(linked).sort((a, b) => a.part - b.part);
  let index = 0;
  for (const [i, s] of next.entries()) if (linked(s)) next[i] = ordered[index++] ?? s;
}

/** Move an insertion point with the text. Every fragment shares the same
 * monotone offset map so adjacent slices stay exactly adjacent. */
export function moveBoundary(at: number, old: string, next: string): number {
  return wholeBoundary(next, mappedOffset(at, old, next));
}

function mappedOffset(at: number, old: string, next: string): number {
  if (old === next || at <= 0) return at;
  if (at >= old.length) return next.length;
  let left = 0,
    right = 0;
  const length = Math.min(old.length, next.length);
  while (left < length && old[left] === next[left]) left++;
  while (right < length - left && old[old.length - 1 - right] === next[next.length - 1 - right])
    right++;
  if (at <= left) return at;
  if (at >= old.length - right) return next.length - (old.length - at);
  const fraction = (at - left) / (old.length - left - right);
  return left + Math.round(fraction * (next.length - left - right));
}

function updatePart(
  section: Writing,
  part: number,
  old: string,
  next: string,
  first: boolean,
): Writing {
  if (old === next) return { ...section, part };
  const { id, visible, from, to } = section;
  const base: Writing = { kind: 'writing', id, visible, part };
  if (from === undefined || to === undefined) return base;
  if (!old.length) return { ...base, from: 0, to: first ? next.length : 0 };
  return { ...base, from: moveBoundary(from, old, next), to: moveBoundary(to, old, next) };
}

/** Follow Markdown order to find the next part, then use its first position
 * in the handout. The author may already have moved a later claim to the top. */
function beforeSuccessor(sections: Section[], part: number) {
  let index = sections.length;
  let nearest = Infinity;
  for (const [i, s] of sections.entries()) {
    if (s.kind !== 'writing' || s.part === undefined || s.part <= part || s.part >= nearest)
      continue;
    nearest = s.part;
    index = i;
  }
  return index;
}

function insertNew(sections: Section[], known: Set<number>, length: number) {
  const ids = new Set(sections.map((s) => s.id));
  let id = 1;
  for (let part = 0; part < length; part++) {
    if (known.has(part)) continue;
    while (ids.has(id)) id++;
    sections.splice(beforeSuccessor(sections, part), 0, {
      kind: 'writing',
      part,
      id,
      visible: true,
    });
    ids.add(id);
  }
}

/** A removed slot stays absent. Only genuinely new parts get a new section.
 * Figures, page boundaries and handwritten export-only sections never move here. */
export function revise(layout: PortableHandout, previous: string, source: string) {
  const old = partsFor(previous),
    next = partsFor(source);
  const { matched, pairs } = links(old, next);
  const privacy = protectBoundaries(layout.sections, old, next, pairs, matched);
  const sections: Section[] = [];
  const seen = new Set<number>();
  let replaced = false;
  for (const s of layout.sections) {
    if (s.kind !== 'writing' || s.part === undefined) {
      sections.push(s);
      continue;
    }
    const part = matched.get(s.part);
    if (part === undefined) continue;
    const a = old[s.part] ?? '',
      b = next[part] ?? '';
    if (a !== b && s.source !== undefined) replaced = true;
    sections.push(updatePart(s, part, a, b, !seen.has(part)));
    seen.add(part);
  }
  followOrder(layout.sections, sections);
  insertNew(sections, new Set(matched.values()), next.length);
  return {
    handout: { ...layout, sections: reviewVisibility(sections, privacy) },
    notice: [
      replaced ? 'A changed write-up section replaced its handout copy.' : '',
      privacy.size
        ? 'Review the section breaks. Text joined to a hidden or removed section stays out of the handout.'
        : '',
    ]
      .filter(Boolean)
      .join(' '),
  };
}
