/** Independent syntactic checks on named points. Never consulted by the finder. */
import { claimArgsOf, type Fact } from '../../packages/discovery/src/types';
import type { Document } from '../../packages/kernel/src/document';
import type { Expr } from '../../packages/kernel/src/expr';

type Relation = Pick<Fact, 'kind' | 'args' | 'expressions'>;
type Points = ReadonlySet<number>;

function named(x: Expr) {
  return x.kind === 'ref' ? x.id : undefined;
}

function construction(doc: Document) {
  const centers: [number, number][] = [];
  const halves = new Map<number, Points>();
  const circles = new Map<number, Set<number>>();
  for (const { id, def } of doc.objects) {
    if (def.kind !== 'call') continue;
    const refs = def.args.map(named);
    const [a, b] = refs;
    if (def.tool === 'midpoint' && a !== undefined && b !== undefined)
      halves.set(id, new Set([a, b]));
    if (def.tool === 'center' && a !== undefined) centers.push([a, id]);
    if (def.tool === 'circle' && def.args.length === 2) {
      if (a !== undefined) centers.push([id, a]);
      circles.set(id, new Set(b === undefined ? [] : [b]));
    } else if (['circle', 'circumcircle', 'diameter_circle'].includes(def.tool)) {
      // circle(A,B,C) has three incidence points, even with an unnamed third argument.
      circles.set(id, new Set(refs.filter((x) => x !== undefined)));
    } else if (['incircle', 'excircle', 'ninepoint_circle'].includes(def.tool)) {
      circles.set(id, new Set());
    }
  }
  for (const { id, def } of doc.objects) {
    if (def.kind !== 'call') continue;
    const [a, b] = def.args.map(named);
    if (def.tool === 'intersect' || def.tool === 'other') {
      if (a !== undefined) circles.get(a)?.add(id);
      if (b !== undefined) circles.get(b)?.add(id);
    }
    if (def.tool === 'on' && a !== undefined) circles.get(a)?.add(id);
  }
  return { centers, halves, circles };
}

function integer(x: Expr | undefined, k: number) {
  return x?.kind === 'lit' && x.value.num === BigInt(k) * x.value.den;
}

export const directKinds = ['halves', 'midline', 'radii', 'circle', 'supplement'] as const;
export type Direct = (typeof directKinds)[number];

/** Only match the shared chord at *opposite* vertices of four distinct
 * marks. Until concyclicity is known, a supplementary pair can be news. */
function opposite(t: Expr[], known: Points[]) {
  if (!integer(t[6], 180)) return false;
  const [a, b, c, d, e, f] = t.map(named);
  if (a === undefined || b === undefined || c === undefined || e === undefined) return false;
  const quad = [a, b, c, e];
  if (new Set(quad).size !== 4 || !((a === d && c === f) || (a === f && c === d))) return false;
  return known.some((s) => quad.every((id) => s.has(id)));
}

export function directChecks(doc: Document) {
  const { centers, halves, circles } = construction(doc);
  const fixed = [...circles.values()];
  const known: Points[] = [...fixed];
  function check(link: Relation): Direct | undefined {
    const t = claimArgsOf(link);
    if (link.kind === 'angle_sum') return opposite(t, known) ? 'supplement' : undefined;
    if (link.kind === 'length' && !integer(t.pop(), 1)) return undefined;
    const ids = t.map(named).filter((x) => x !== undefined);
    if (ids.length !== t.length) return undefined;
    const count = new Set(ids).size;
    if (link.kind === 'concyclic' && count >= 4) {
      if (fixed.some((s) => ids.every((id) => s.has(id)))) return 'circle';
      known.push(new Set(ids));
    }
    if (count !== 3) return undefined;
    if (
      link.kind === 'collinear' &&
      ids.length === 3 &&
      ids.some((m) => ids.every((x) => x === m || halves.get(m)?.has(x)))
    )
      return 'midline';
    if (link.kind !== 'length' || ids.length !== 4) return undefined;
    const shared = ids.slice(0, 2).find((x) => ids.slice(2).includes(x));
    if (shared === undefined) return undefined;
    const rest = ids.filter((x) => x !== shared);
    if (rest.every((x) => halves.get(shared)?.has(x))) return 'halves';
    for (const [circle, center] of centers)
      if (center === shared && rest.every((x) => circles.get(circle)?.has(x))) return 'radii';
    return undefined;
  }
  return check;
}
