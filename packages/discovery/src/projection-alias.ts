/** ADR-0248. Reuse an earlier point on the same circle when a perpendicular
 * projection is that exact point. Every incidence used needs its own witness. */
import type { Expr } from '@geomira/kernel/expr';
import { pointDir } from './angle-rules';
import { Row } from './angles';
import type { Knowledge } from './derive';
import type { Closure } from './closure';
import { lineInputs, onInputs } from './closure-reasons';
import { best, goalKey, step, type Input, type Witness } from './provenance';
import { objectKey } from './terms';
import type { Fact } from './types';

type Line = readonly [string, string];

function line(e: readonly Expr[], c: Closure): Line | undefined {
  const [a, b] = e;
  if (e.length !== 2 || a?.kind !== 'ref' || b?.kind !== 'ref') return undefined;
  const x = objectKey(a.id),
    y = objectKey(b.id);
  return c.apart(x, y) ? [x, y] : undefined;
}

function on(c: Closure, [a, b]: Line, p: string): Input {
  if (a === p || b === p) return null;
  const id = goalKey(
    c.kinds,
    'collinear',
    [a, b, p].map((key) => ({ key })),
  );
  const first = c.reasons?.original(id, id);
  if (first) return first;
  const l = c.lineThrough(a, b);
  if (!l || !c.lineSets.get(l)?.has(c.points.find(p))) return undefined;
  return step(id, 'Three points on one line', [...lineInputs(c, a, b, l), ...onInputs(c, p, l)]);
}

function call(c: Closure, id: string) {
  const key = c.terms.same.find(([name]) => name === id)?.[1];
  const expr = key && c.terms.terms.get(key)?.expr;
  if (!key || !expr || expr.kind !== 'call' || expr.selectors.length) return undefined;
  return { expr, reason: c.reasons?.get(`${id}=${key}`) };
}

function reflected(c: Closure, w: string, x: string, y: string) {
  const d = call(c, x);
  if (d?.expr.tool !== 'reflect' || d.expr.args.length !== 2) return undefined;
  const [point, o] = d.expr.args;
  if (
    point?.kind !== 'ref' ||
    objectKey(point.id) !== y ||
    o?.kind !== 'call' ||
    o.tool !== 'center' ||
    o.args.length !== 1 ||
    o.args[0]?.kind !== 'ref' ||
    objectKey(o.args[0].id) !== w
  )
    return undefined;
  return step(`diameter(${x},${y},${w})`, 'Reflection through the circle center', [
    d.reason,
    c.reasons?.instance({ claim: 'on', args: [y, w] }),
  ]);
}

function diameter(c: Closure, w: string, x: string, y: string) {
  if (!c.apart(x, y)) return undefined;
  const d = call(c, w);
  const ends = d?.expr.tool === 'diameter_circle' && line(d.expr.args, c);
  if (ends && ends.includes(x) && ends.includes(y)) return d.reason;
  return reflected(c, w, x, y) ?? reflected(c, w, y, x);
}

/** A crossing Z on a circle with diameter XY gives perpendicular
 * lines ZX and ZY only when Z differs from both ends. */
function right(c: Closure, z: string, w: string, u: Line, v: Line) {
  let found: Witness | undefined;
  for (const x of u)
    for (const y of v) {
      if (!c.apart(x, z) || !c.apart(y, z)) continue;
      const why = diameter(c, w, x, y);
      if (why)
        found = best(
          found,
          step(`rightAt(${x},${z},${y})`, 'Angle subtended by a diameter', [
            why,
            call(c, z)?.reason,
            c.reasons?.instance({ claim: 'on', args: [z, w] }),
          ]),
        );
    }
  return found;
}

function join(c: Closure, e: Expr | undefined) {
  return e?.kind === 'call' && e.tool === 'line' ? line(e.args, c) : undefined;
}

interface Projection {
  readonly p: string;
  readonly base: Line;
  readonly w: string;
  readonly goal: string;
}

function from(c: Closure, t: Projection, z: string) {
  const {
    p,
    base: [a, b],
    w,
    goal,
  } = t;
  const d = call(c, z);
  if (!d || !c.at(z)) return undefined;
  const { tool, args } = d.expr;
  if (tool === 'foot' && args[0]?.kind === 'ref' && objectKey(args[0].id) === p) {
    const l = line(args.slice(1), c);
    return l
      ? step(goal, 'Same perpendicular foot on the same line', [
          d.reason,
          c.reasons?.instance({ claim: 'on', args: [z, w] }),
          on(c, l, a),
          on(c, l, b),
        ])
      : undefined;
  }
  if (tool !== 'intersect' || args.length !== 2) return undefined;
  const l = join(c, args[0]),
    m = join(c, args[1]);
  if (!l || !m) return undefined;
  const why = right(c, z, w, l, m);
  if (!why) return undefined;
  const route = (u: Line, v: Line) =>
    step(goal, 'The perpendicular foot is the crossing', [
      why,
      on(c, u, a),
      on(c, u, b),
      on(c, v, p),
    ]);
  return best(route(l, m), route(m, l));
}

// ADR-0264. If the support contains Y and its normal from P
// contains X, the foot lies on the circle with diameter XY. This
// includes a crossing at an endpoint and needs no named crossing.
function projectedDiameter(k: Knowledge, t: Projection, x: string, y: string) {
  const c = k.closure;
  const [a, b] = t.base;
  const carrier = on(c, t.base, y);
  if (carrier === undefined) return undefined;
  const d = diameter(c, t.w, x, y);
  if (!d) return undefined;
  const inputs: Input[] = [carrier, d];
  if (x !== t.p) {
    const normal = pointDir(c, t.p, x, inputs);
    const support = pointDir(c, a, b, inputs);
    if (!normal || !support || normal === support) return undefined;
    const row = new Row(k.vars).add(normal, 1).add(support, -1).equals(90);
    inputs.push(k.vars.sources.combination(row, k.lattice));
  }
  return step(t.goal, 'Perpendiculars through diameter endpoints', inputs);
}

function fromDiameter(k: Knowledge, t: Projection) {
  const c = k.closure;
  // A right angle locates the foot on the carrier only. In particular
  // the opposite endpoint of a semicircle does not select its half.
  if (c.ranges.required('on', [{ key: t.p }, { key: t.w }]) !== undefined) return undefined;
  const w = call(c, t.w);
  const axis = (x: string, y: string) =>
    best(projectedDiameter(k, t, x, y), projectedDiameter(k, t, y, x));
  if (w?.expr.tool === 'diameter_circle') {
    const pair = line(w.expr.args, c);
    return pair && axis(...pair);
  }
  let found: Witness | undefined;
  for (const [id, key] of c.terms.same) {
    const e = c.terms.terms.get(key)?.expr;
    if (e?.kind !== 'call' || e.tool !== 'reflect') continue;
    const [x, o] = e.args;
    if (x?.kind !== 'ref' || o?.kind !== 'call' || o.tool !== 'center') continue;
    const circle = o.args[0];
    if (circle?.kind === 'ref' && objectKey(circle.id) === t.w)
      found = best(found, axis(id, objectKey(x.id)));
  }
  return found;
}

export function projectionAlias(k: Knowledge, f: Fact) {
  const c = k.closure;
  const [x, w] = f.expressions ?? [];
  if (f.kind !== 'on' || x?.kind !== 'call' || x.tool !== 'foot' || w?.kind !== 'ref')
    return undefined;
  const [p, ...rest] = x.args;
  const base = line(rest, c);
  if (!base || p?.kind !== 'ref' || !c.at(objectKey(p.id)) || !c.isCircle(objectKey(w.id)))
    return undefined;
  const goal = { p: objectKey(p.id), base, w: objectKey(w.id), goal: f.key };
  let found = fromDiameter(k, goal);
  for (const item of c.premises) {
    const [z, circle] = item.args;
    if (
      item.kind !== 'on' ||
      !z ||
      !('id' in z) ||
      !circle ||
      !('id' in circle) ||
      circle.id !== w.id
    )
      continue;
    found = best(found, from(c, goal, objectKey(z.id)));
  }
  return found;
}
