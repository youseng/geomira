/** ADR-0145. Identify a prescribed contact by the radii, including the selected end
 * of the common diameter. Only actual definitions can supply a center distance. */
import type { Document } from '@geomira/kernel/document';
import { exprEquals, type CallExpr, type Expr, type RefExpr } from '@geomira/kernel/expr';
import type { DefinedTerms } from './closure-defined';
import type { Instance } from './closure-data';
import { TICK, type Ticking } from './ticking';

type Definitions = ReadonlyMap<number, Expr>;
interface Circle {
  readonly id: number;
  readonly center: RefExpr;
  readonly size: Expr;
}
type End = 'near' | 'far_from';

function definition(defs: Definitions, e: Expr | undefined) {
  return e?.kind === 'ref' ? defs.get(e.id) : e;
}

function joins(e: Expr | undefined, tool: string, a: number, b: number) {
  if (e?.kind !== 'call' || e.tool !== tool || e.args.length !== 2) return false;
  const [x, y] = e.args;
  return (
    x?.kind === 'ref' &&
    y?.kind === 'ref' &&
    ((x.id === a && y.id === b) || (x.id === b && y.id === a))
  );
}

/** Repeated inline free coordinates need not continue to agree. Accept
 * numeric references and literal sizes, or distances to named anchors. */
function radius(c: Circle, e: Expr): boolean {
  if (c.size.kind === 'ref' && joins(e, 'dist', c.center.id, c.size.id)) return true;
  return (c.size.kind === 'ref' || c.size.kind === 'lit') && exprEquals(c.size, e);
}

/** Ordered from the first center to the second. For d=R−r the contact is
 * the first end toward the second center and the second end away from the first. */
function ends(a: Circle, b: Circle, d: Expr): readonly [End, End] | undefined {
  if (d.kind !== 'call' || d.args.length !== 2) return undefined;
  const [x, y] = d.args;
  if (!x || !y) return undefined;
  const forward = radius(a, x) && radius(b, y);
  const reverse = radius(b, x) && radius(a, y);
  if (d.tool === 'add' && (forward || reverse)) return ['near', 'near'];
  if (d.tool === 'sub' && forward) return ['near', 'far_from'];
  if (d.tool === 'sub' && reverse) return ['far_from', 'near'];
  return undefined;
}

function* distances(defs: Definitions, o: number) {
  const e = defs.get(o);
  if (e?.kind !== 'call' || (e.tool !== 'on' && e.tool !== 'intersect')) return;
  for (const operand of e.tool === 'on' ? e.args.slice(0, 1) : e.args) {
    const circle = definition(defs, operand);
    if (circle?.kind !== 'call' || circle.tool !== 'circle' || circle.args.length !== 2) continue;
    const [p, r] = circle.args;
    if (p?.kind === 'ref' && p.id !== o && r) yield { p: p.id, d: r };
  }
}

function endpoint(defs: Definitions, e: CallExpr, circles: ReadonlyMap<number, Circle>) {
  const rank = e.selectors[0];
  if (
    e.args.length !== 2 ||
    e.selectors.length !== 1 ||
    (rank?.kind !== 'near' && rank?.kind !== 'far_from') ||
    rank.p.kind !== 'ref'
  )
    return undefined;
  const p = rank.p.id;
  for (const [i, arg] of e.args.entries()) {
    if (arg.kind !== 'ref') continue;
    const a = circles.get(arg.id);
    if (a && joins(definition(defs, e.args[1 - i]), 'line', a.center.id, p))
      return endKey(a, p, rank.kind);
  }
  return undefined;
}

function endKey(a: Circle, p: number, end: End) {
  return [a.id, p, end].join('/');
}

function* contacts(
  defs: Definitions,
  circles: ReadonlyMap<number, Circle>,
  checked: DefinedTerms,
  key: (id: number) => string,
): Ticking<Instance[]> {
  const byCenter = new Map<number, Circle[]>();
  const selected = new Map<string, string[]>();
  let n = 0;
  for (const a of circles.values()) {
    if (++n % TICK === 0) yield undefined;
    const at = byCenter.get(a.center.id) ?? [];
    at.push(a);
    byCenter.set(a.center.id, at);
  }
  for (const [id, e] of defs) {
    if (++n % TICK === 0) yield undefined;
    if (e.kind !== 'call' || e.tool !== 'intersect' || checked.values.get(id)?.kind !== 'point')
      continue;
    const end = endpoint(defs, e, circles);
    if (!end) continue;
    const at = selected.get(end) ?? [];
    at.push(key(id));
    selected.set(end, at);
  }
  const out: Instance[] = [];
  const origin = 'contact by sum or difference of radii';
  for (const a of circles.values()) {
    if (++n % TICK === 0) yield undefined;
    for (const { p, d } of distances(defs, a.center.id)) {
      if (!checked.separated(key(p), key(a.center.id))) continue;
      for (const b of byCenter.get(p) ?? []) {
        if (++n % TICK === 0) yield undefined;
        const pick = ends(a, b, d);
        if (!pick) continue;
        out.push({ claim: 'tangent', args: [key(a.id), key(b.id)], origin });
        for (const [u, v, end] of [
          [a, b, pick[0]],
          [b, a, pick[1]],
        ] as const)
          for (const x of selected.get(endKey(u, v.center.id, end)) ?? []) {
            if (++n % TICK === 0) yield undefined;
            out.push({ claim: 'on', args: [x, key(v.id)], origin });
          }
      }
    }
  }
  return out;
}

/** A circle through a point has a positive radius only when that point and the
 * center are distinct. A defined two-argument circle with a number requires r>0. */
export function* radiusContacts(
  doc: Document,
  checked: DefinedTerms,
  key: (id: number) => string,
): Ticking<Instance[]> {
  const defs = new Map<number, Expr>();
  const circles = new Map<number, Circle>();
  for (const [i, { id, def }] of doc.objects.entries()) {
    if (i % TICK === TICK - 1) yield undefined;
    if (!checked.has(key(id))) continue;
    defs.set(id, def);
    if (def.kind !== 'call' || def.tool !== 'circle' || def.args.length !== 2) continue;
    const [center, size] = def.args;
    const value = checked.values.get(id);
    if (center?.kind === 'ref' && size && value?.kind === 'circle' && value.r2 > 0)
      circles.set(id, { id, center, size });
  }
  return circles.size > 1 ? yield* contacts(defs, circles, checked, key) : [];
}
