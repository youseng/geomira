/** Fast rejection by the registry's residuals. Every survivor must still pass the screen. */
import { expressionValue } from '@geomira/kernel/evaluate';
import { call, ref, type Expr } from '@geomira/kernel/expr';
import type { Point, Value } from '@geomira/kernel/value';
import { zeroThreshold } from '@geomira/num/tolerance';
import type { AuxView, Join, Shape } from './auxiliary-view';
import { unnamed } from './auxiliary-view';
import { WINDOW } from './candidates';
import type { StandardSource } from './types';

export interface Proposal {
  readonly kind: string;
  readonly standard?: StandardSource;
  readonly args: readonly Expr[];
}
export type Attempts = Generator<Proposal | undefined, void, unknown>;

export function maybe(
  v: AuxView,
  kind: string,
  ...xs: Shape<Value<number>>[]
): Proposal | undefined {
  const k = v.s.kinds.get(kind);
  if (!k || k.finder?.notSearched !== undefined) return undefined;
  const r = k.residual(
    xs.map((x) => x.value),
    v.eval.ctx,
  );
  return r <= WINDOW ? { kind, args: xs.map((x) => x.expr) } : undefined;
}

/** Search midpoints that do not already have their own name. */
export function* midpoints(v: AuxView): Attempts {
  for (const m of v.mids) {
    let marked = false;
    for (const p of v.points) {
      const eq = maybe(v, 'equal', p, m);
      yield eq;
      if (eq) marked = true;
    }
    // As for a marked meet, prefer the equality. Named points have their own incidence scan.
    if (marked) continue;
    for (const l of v.lines) {
      if (m.points.some((id) => l.points.includes(id))) {
        yield undefined;
        continue;
      }
      const proposed = maybe(v, 'on', m, l);
      // If both endpoints are on the line, the ordinary named incidence
      // is stronger. Only suppress this proposal, never infer collinearity.
      const whole =
        proposed &&
        m.points.every((id) => {
          const value = v.eval.values.get(id);
          return value?.kind === 'point' && maybe(v, 'on', { value, expr: ref(id) }, l);
        });
      yield whole ? undefined : proposed;
    }
    for (const c of v.circles) yield maybe(v, 'on', m, c);
  }
}

/** Only pairs of lines with an unnamed member. Coincident lines do not supply a parallel. */
export function* directions(v: AuxView): Attempts {
  for (const [i, b] of v.lines.entries()) {
    if (b.expr.kind === 'ref') continue;
    for (const a of v.lines.slice(0, i)) {
      yield maybe(v, 'perpendicular', a, b);
      if (a.points.some((id) => b.points.includes(id))) continue;
      const p = maybe(v, 'parallel', a, b);
      if (!p) continue;
      const id = b.points[0];
      const value = id === undefined ? undefined : v.eval.values.get(id);
      if (
        value?.kind === 'point' &&
        id !== undefined &&
        !maybe(v, 'on', { value, expr: ref(id) }, a)
      )
        yield p;
    }
    for (const c of v.circles) yield maybe(v, 'tangent', b, c);
  }
}

/** No repeated endpoint. Parallel, coincident and out-of-range meets give no finite point. */
function meet(v: AuxView, a: Join, b: Join): Shape<Point<number>> | undefined {
  if (a.points.some((id) => b.points.includes(id))) return undefined;
  const expr = call('intersect', [a.join ?? a.expr, b.join ?? b.expr]);
  const value = expressionValue(expr, v.eval);
  if (value.kind !== 'point') return undefined;
  // A named meet already participates in the ordinary incidence search.
  const band = zeroThreshold('length', v.eval.ctx);
  if (v.points.some(({ value: p }) => Math.hypot(p.x - value.x, p.y - value.y) <= band))
    return undefined;
  return { expr, value };
}

/** A third line through an unnamed meet, or a circle through it. */
export function* crossings(v: AuxView): Attempts {
  for (const [i, b] of v.lines.entries()) {
    for (const a of v.lines.slice(0, i)) {
      const x = meet(v, a, b);
      yield undefined;
      if (!x) continue;
      for (const c of v.circles) yield maybe(v, 'on', x, c);
      for (let j = i + 1; j < v.lines.length; j++) {
        const c = v.lines[j];
        if (!c || c.expr.kind === 'ref') continue;
        const { p, d } = c.value;
        const gap = Math.abs((x.value.x - p.x) * d.y - (x.value.y - p.y) * d.x);
        if (!(gap <= Math.hypot(d.x, d.y) * v.eval.ctx.scale * WINDOW)) continue;
        // A shared endpoint would already name the meet. If the two lines
        // coincide, that pair cannot define an isolated intersection at all.
        if (c.points.some((id) => a.points.includes(id) || b.points.includes(id))) continue;
        yield maybe(v, 'concurrent', a, b, c);
      }
    }
  }
}

/** Equal ordinary angles sharing one ray suggest a bisector. Check its actual branch. */
export function* bisectors(v: AuxView): Attempts {
  for (const { c, construction } of v.s.trueFacts.get('angle_eq') ?? []) {
    yield undefined;
    if (construction || v.s.long.has(c.key)) continue;
    const [x, o, y, a, b, d] = c.args.flatMap((t) => ('id' in t ? [t.id] : []));
    if (
      x === undefined ||
      o === undefined ||
      y === undefined ||
      a === undefined ||
      d === undefined ||
      o !== b
    )
      continue;
    const p = [x, y].find((u) => u === a || u === d);
    if (p === undefined) continue;
    const l = x === p ? y : x,
      r = a === p ? d : a;
    if (l === r) continue;
    const expr = call('bisector', [ref(l), ref(o), ref(r)]);
    if (!unnamed(v, expr)) continue;
    const value = expressionValue(expr, v.eval);
    const pt = v.eval.values.get(p);
    if (pt?.kind === 'point' && value.kind === 'line')
      yield maybe(v, 'on', { value: pt, expr: ref(p) }, { value, expr });
  }
}
