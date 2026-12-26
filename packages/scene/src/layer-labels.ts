/**
 * Multiple names for one position (ADR-0305). This is a display choice only.
 * Keep the original labels, construction ids, hit targets and drawing order.
 * Work on visible candidates so a fixed image can contribute its name even
 * though its redundant dot is suppressed. A repeated root is not an image.
 */
import type { DocObject } from '@geomira/kernel/document';
import { bandThreshold, type ToleranceContext } from '@geomira/num/tolerance';
import { pointsCoincide } from './coincide';
import type { DocIndex } from './doc-index';
import { parseLabel, type LabelRun } from './label-text';
import type { Label, Primitive } from './types';
import type { Vec2 } from './viewport';

interface Member {
  readonly o: DocObject;
  readonly primitive: Primitive;
  readonly label: Label;
}

interface Group {
  lo: Vec2;
  hi: Vec2;
  readonly members: Member[];
}

/** Compare the full bounding box. Two band-sized steps must not bridge distinct points. */
function addToGroup(
  grid: Map<string, Group[]>,
  at: Vec2,
  member: Member,
  ctx: ToleranceContext,
): void {
  const size = bandThreshold('length', ctx);
  const x = Math.floor(at.x / size);
  const y = Math.floor(at.y / size);
  const key = (i: number, j: number) => String(i) + ',' + String(j);
  for (const i of [x, x - 1, x + 1]) {
    for (const j of [y, y - 1, y + 1]) {
      const groups = grid.get(key(i, j));
      if (!groups) continue;
      for (const g of groups) {
        if (!pointsCoincide(g.lo, at, ctx) || !pointsCoincide(g.hi, at, ctx)) continue;
        g.lo = { x: Math.min(g.lo.x, at.x), y: Math.min(g.lo.y, at.y) };
        g.hi = { x: Math.max(g.hi.x, at.x), y: Math.max(g.hi.y, at.y) };
        g.members.push(member);
        return;
      }
    }
  }
  const cell = key(x, y);
  const groups = grid.get(cell) ?? [];
  groups.push({ lo: at, hi: at, members: [member] });
  grid.set(cell, groups);
}

/** Only automatically appended image stars become primes in a shared label. */
function caption(index: DocIndex, { o, label }: Member, reserved: ReadonlySet<string>): string {
  let end = label.text.length;
  const seen = new Set<number>();
  for (
    let x: DocObject | undefined = o;
    x?.managedBy !== undefined && x.style.label === undefined && !seen.has(x.id);
    x = index.source(x)
  ) {
    seen.add(x.id);
    const suffix = index.layer.get(x.managedBy)?.rule?.suffix;
    if (!suffix || !label.text.endsWith(suffix, end)) break;
    end -= suffix.length;
  }
  const n = label.text.length - end;
  if (!n) return label.text;
  const candidate = label.text.slice(0, end) + (['', '′', '″', '‴', '⁗'][n] ?? '′'.repeat(n));
  // A visible H′ can already mean another point. Keep H* in that case.
  return reserved.has(JSON.stringify(parseLabel(candidate))) ? label.text : candidate;
}

/** Parse each caption independently. An escape or open subscript cannot swallow the next name. */
function joinedRuns(names: readonly string[]): LabelRun[] {
  const runs: LabelRun[] = [];
  const append = (r: LabelRun) => {
    const prev = runs.at(-1);
    if (prev?.pos === r.pos) runs[runs.length - 1] = { pos: r.pos, text: prev.text + r.text };
    else runs.push(r);
  };
  for (const [i, s] of names.entries()) {
    if (i > 0) append({ pos: 'base', text: '/' });
    for (const run of parseLabel(s)) append(run);
  }
  return runs;
}

/** Each nonempty group belongs to its first drawn, labelled point. */
function share(
  index: DocIndex,
  members: readonly Member[],
  hidden: ReadonlySet<number>,
  labels: Map<number, Label | null>,
  reserved: ReadonlySet<string>,
) {
  if (!members.some((m) => m.primitive.layer !== members[0]?.primitive.layer)) return;
  const first = members.find((m) => !hidden.has(m.o.id));
  if (!first) return;
  const distinct = new Map<string, string>();
  for (const m of members) {
    const text = caption(index, m, reserved);
    const key = JSON.stringify(parseLabel(text));
    if (!distinct.has(key)) distinct.set(key, text);
  }
  const names = [...distinct.values()];
  labels.set(first.o.id, { ...first.label, text: names.join('/'), runs: joinedRuns(names) });
  for (const m of members) if (m !== first) labels.set(m.o.id, null);
}

export function drawPrimitives(
  index: DocIndex,
  sorted: readonly { readonly o: DocObject; readonly primitive: Primitive }[],
  hidden: ReadonlySet<number>,
  ctx: ToleranceContext,
): Primitive[] {
  const drawn = sorted.filter((c) => !hidden.has(c.o.id)).map((c) => c.primitive);
  if (index.doc.layers.filter((l) => l.visible && l.opacity !== 0).length < 2) return drawn;
  const grid = new Map<string, Group[]>();
  const reserved = new Set<string>();
  for (const { o, primitive } of sorted) {
    const { shape, label, style } = primitive;
    if (shape.kind !== 'point' || !label || !label.runs.length || style.opacity === 0) continue;
    if (hidden.has(o.id) && o.managedBy === undefined) continue;
    if (label.runs.some((r) => /[′″‴⁗]/u.test(r.text))) reserved.add(JSON.stringify(label.runs));
    addToGroup(grid, shape.at, { o, primitive, label }, ctx);
  }
  const labels = new Map<number, Label | null>();
  for (const groups of grid.values())
    for (const g of groups) share(index, g.members, hidden, labels, reserved);
  if (!labels.size) return drawn;
  return drawn.map((p) => {
    const sharedLabel = labels.get(p.id);
    return sharedLabel === undefined ? p : { ...p, sharedLabel };
  });
}
