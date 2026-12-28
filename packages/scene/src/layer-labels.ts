/**
 * Multiple names for one geometric object (ADR-0305, ADR-0323). This is a display choice only.
 * Keep the original labels, construction ids, hit targets and drawing order.
 * Work on visible candidates so a fixed image can contribute its name even
 * though its redundant shape is suppressed. A repeated root is not an image.
 */
import type { DocObject } from '@geomira/kernel/document';
import type { Value } from '@geomira/kernel/value';
import { bandThreshold, type ToleranceContext } from '@geomira/num/tolerance';
import { coincides, pointsCoincide } from './coincide';
import { conicShapesCoincide } from './conic-shape';
import type { DocIndex } from './doc-index';
import type { LabelRun } from './label-text';
import type { Label, Primitive } from './types';
import type { Vec2 } from './viewport';

interface Candidate {
  readonly value: Value<number>;
  readonly o: DocObject;
  readonly primitive: Primitive;
}

interface Member extends Candidate {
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

/** Keep each caption's parsed runs. A subscript or escape cannot swallow the next name. */
function joinedRuns(names: readonly Label[]): LabelRun[] {
  const runs: LabelRun[] = [];
  const append = (r: LabelRun) => {
    const prev = runs.at(-1);
    if (prev?.pos === r.pos) runs[runs.length - 1] = { pos: r.pos, text: prev.text + r.text };
    else runs.push(r);
  };
  for (const [i, name] of names.entries()) {
    if (i > 0) append({ pos: 'base', text: '/' });
    for (const run of name.runs) append(run);
  }
  return runs;
}

/** Each group belongs to its first drawn, labelled object. */
function share(
  members: readonly Member[],
  hidden: ReadonlySet<number>,
  labels: Map<number, Label | null>,
) {
  if (!members.some((m) => m.primitive.layer !== members[0]?.primitive.layer)) return;
  const first = members.find((m) => !hidden.has(m.o.id));
  if (!first) return;
  const distinct = new Map<string, Label>();
  for (const { label } of members) {
    const key = JSON.stringify(label.runs);
    if (!distinct.has(key)) distinct.set(key, label);
  }
  const names = [...distinct.values()];
  const text = names.map((name) => name.text).join('/');
  labels.set(first.o.id, { ...first.label, text, runs: joinedRuns(names) });
  for (const m of members) if (m !== first) labels.set(m.o.id, null);
}

/** Only matching sampled paths can share a trace label. A fitted curve can span gaps. */
function sameGeometry(a: Member, b: Member, ctx: ToleranceContext): boolean {
  const x = a.primitive.shape;
  const y = b.primitive.shape;
  if (x.kind === 'conic' && y.kind === 'conic') return conicShapesCoincide(x, y, ctx);
  if (x.kind === 'trace' && y.kind === 'trace') {
    if (x.paths.length !== y.paths.length) return false;
    return x.paths.every((path, i) => {
      const other = y.paths[i];
      return (
        other?.length === path.length &&
        path.every((p, j) => {
          const q = other[j];
          return q !== undefined && pointsCoincide(p, q, ctx);
        })
      );
    });
  }
  return coincides(a.value, b.value, ctx);
}

/** Compare whole figures in world coordinates. Every member must match to avoid chains. */
function shapeGroups(members: readonly Member[], ctx: ToleranceContext): Member[][] {
  if (!members.some((m) => m.primitive.layer !== members[0]?.primitive.layer)) return [];
  const groups: Member[][] = [];
  for (const m of members) {
    const group = groups.find((g) => g.every((other) => sameGeometry(m, other, ctx)));
    if (group) group.push(m);
    else groups.push([m]);
  }
  return groups;
}

export function drawPrimitives(
  index: DocIndex,
  sorted: readonly Candidate[],
  hidden: ReadonlySet<number>,
  ctx: ToleranceContext,
): Primitive[] {
  const drawn = sorted.filter((c) => !hidden.has(c.o.id)).map((c) => c.primitive);
  if (index.doc.layers.filter((l) => l.visible && l.opacity !== 0).length < 2) return drawn;
  const grid = new Map<string, Group[]>();
  const shapes = new Map<Value<number>['kind'], Member[]>();
  for (const { o, primitive, value } of sorted) {
    const { shape, label, style } = primitive;
    if (!label?.runs.length || style.opacity === 0) continue;
    if (hidden.has(o.id) && o.managedBy === undefined) continue;
    const member = { o, primitive, value, label };
    if (shape.kind === 'point') addToGroup(grid, shape.at, member, ctx);
    else if (value.kind !== 'text' && value.kind !== 'number') {
      const bucket = shapes.get(value.kind) ?? [];
      bucket.push(member);
      shapes.set(value.kind, bucket);
    }
  }
  const labels = new Map<number, Label | null>();
  for (const groups of grid.values()) for (const g of groups) share(g.members, hidden, labels);
  for (const members of shapes.values())
    for (const group of shapeGroups(members, ctx)) share(group, hidden, labels);
  if (!labels.size) return drawn;
  return drawn.map((p) => {
    const sharedLabel = labels.get(p.id);
    return sharedLabel === undefined ? p : { ...p, sharedLabel };
  });
}
