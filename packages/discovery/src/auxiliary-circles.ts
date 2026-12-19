/** ADR-0119. Look for additional incidences without inserting any auxiliary into the drawing.
 * Residuals and nearby marked points only suppress proposals. All surviving expressions still
 * go to the ordinary screen and the local test, including every nested call. */
import { expressionValue } from '@geomira/kernel/evaluate';
import { call, ref, type Expr } from '@geomira/kernel/expr';
import type { Circle, Line, Point, Vec } from '@geomira/kernel/value';
import { zeroThreshold } from '@geomira/num/tolerance';
import { maybe, type Attempts } from './auxiliary-search';
import { unnamed, type AuxView, type Shape } from './auxiliary-view';

type Round = Shape<Circle<number>>;
type Mark = Shape<Point<number>>;
type Axis = Shape<Line<number>>;

function line(v: AuxView, expr: Expr): Axis | undefined {
  if (!unnamed(v, expr)) return undefined;
  const value = expressionValue(expr, v.eval);
  return value.kind === 'line' ? { expr, value } : undefined;
}

/** Tangency, a repeated endpoint or a marked intersection gives no new point. */
export function unmarked(v: AuxView, expr: Expr): Mark | undefined {
  if (!unnamed(v, expr)) return undefined;
  const value = expressionValue(expr, v.eval);
  if (value.kind !== 'point') return undefined;
  const band = v.s.knowledge.closure.band;
  if (v.points.some((p) => Math.hypot(value.x - p.value.x, value.y - p.value.y) <= band))
    return undefined;
  v.unmarked.set(expr, value);
  return { expr, value };
}

/** Check only the points that the proposal relies on being new.
 * Keep an explicit search for a point equality possible. */
export function newMarks(v: AuxView, args: readonly Expr[]): boolean {
  const checked = v.s.knowledge.closure.terms.checked;
  const pending = [...args];
  const seen = new Set<Expr>();
  for (const expr of pending) {
    if (expr.kind !== 'call' || seen.has(expr)) continue;
    seen.add(expr);
    const p = v.unmarked.get(expr);
    if (p && !checked?.unmarked(expr, p, v.s.kinds)) return false;
    pending.push(...expr.args);
  }
  return true;
}

function* pairs(v: AuxView): Generator<[Round, Round] | undefined, void, unknown> {
  for (const [i, a] of v.circles.entries()) {
    yield undefined;
    if (a.value.arc) continue;
    for (const b of v.circles.slice(i + 1)) yield b.value.arc ? undefined : [a, b];
  }
}

/** A named line, or a join of two marked common points, already supplies
 * this carrier. Comparing current values here only narrows the proposal list. */
function* newAxis(
  v: AuxView,
  a: Round,
  b: Round,
  l: Axis,
): Generator<undefined, { shared?: Mark } | undefined> {
  const band = zeroThreshold('length', v.eval.ctx);
  const { p, d } = l.value;
  const dist = (x: Vec<number>) =>
    Math.abs((x.x - p.x) * d.y - (x.y - p.y) * d.x) / Math.hypot(d.x, d.y);
  let shared: Mark | undefined;
  for (const x of v.points) {
    yield undefined;
    if (!maybe(v, 'on', x, a) || !maybe(v, 'on', x, b)) continue;
    if (shared && Math.hypot(x.value.x - shared.value.x, x.value.y - shared.value.y) > band)
      return undefined;
    shared = x;
  }
  for (const x of v.lines) {
    if (x.expr.kind !== 'ref') break;
    yield undefined;
    const { p: q, d: e } = x.value;
    if (dist(q) <= band && dist({ x: q.x + e.x, y: q.y + e.y }) <= band) return undefined;
  }
  return shared ? { shared } : {};
}

/** A power comparison at a point off both circles. With four circles, try
 * three axes through one circle. With only three, concurrence is automatic. */
export function* axes(v: AuxView): Attempts {
  const spokes = new Map<Round, Axis[]>();
  for (const pair of pairs(v)) {
    yield undefined;
    if (!pair) continue;
    const [a, b] = pair;
    const l = line(v, call('radical_axis', [a.expr, b.expr]));
    if (!l) continue;
    const axis = yield* newAxis(v, a, b, l);
    if (!axis) continue;
    const h = axis.shared;
    const x = h && unmarked(v, call('other', [a.expr, b.expr, h.expr]));
    for (const p of v.points) {
      const point = maybe(v, 'on', p, a) || maybe(v, 'on', p, b) ? undefined : maybe(v, 'on', p, l);
      // A checked common chord is often the most direct way to state this relation.
      if (point && h && x) yield maybe(v, 'collinear', p, h, x);
      yield point;
    }
    const prior = spokes.get(a) ?? [];
    for (const [i, u] of prior.entries())
      for (const w of prior.slice(i + 1)) yield maybe(v, 'concurrent', u, w, l);
    prior.push(l);
    spokes.set(a, prior);
  }
}

/** The two finite pole incidences are reciprocal. Omit the tangent cases
 * and use the polar of the earlier point for the pair. */
export function* polars(v: AuxView): Attempts {
  for (const w of v.circles) {
    yield undefined;
    if (w.value.arc) continue;
    for (const [i, p] of v.points.entries()) {
      yield undefined;
      if (maybe(v, 'on', p, w)) continue;
      const l = line(v, call('polar', [p.expr, w.expr]));
      if (!l) continue;
      const { x, y } = w.value.c;
      const dx = p.value.x - x,
        dy = p.value.y - y;
      const band = zeroThreshold('length', v.eval.ctx) * Math.hypot(dx, dy);
      for (const q of v.points.slice(i + 1)) {
        // On the center line the conjugate is just the inverse of p.
        const delta = dx * (q.value.y - y) - dy * (q.value.x - x);
        yield Math.abs(delta) <= band || maybe(v, 'on', q, w) ? undefined : maybe(v, 'on', q, l);
      }
    }
  }
}

/** Require a marked common point and a distinct second solution. */
export function* otherPoints(v: AuxView): Attempts {
  // Each unordered triple has one question about the common unmarked intersection.
  const seen = new Set<string>();
  for (const pair of pairs(v)) {
    yield undefined;
    if (!pair) continue;
    const [a, b] = pair;
    for (const p of v.points) {
      yield undefined;
      if (!maybe(v, 'on', p, a) || !maybe(v, 'on', p, b)) continue;
      const x = unmarked(v, call('other', [a.expr, b.expr, p.expr]));
      if (!x) continue;
      for (const w of v.circles) {
        if (w === a || w === b || w.value.arc) continue;
        const proposal = maybe(v, 'on', x, w);
        const key = [a, b, w]
          .map((t) => (t.expr.kind === 'ref' ? t.expr.id : 0))
          .sort((i, j) => i - j)
          .join(',');
        if (!proposal || seen.has(key)) yield undefined;
        else {
          seen.add(key);
          yield proposal;
        }
      }
      // The common chord itself is searched with the corresponding axis.
    }
  }
}

/** Search the feet on marked joins. A circle through the source of the
 * perpendicular often supplies only the diameter construction. */
export function* projections(v: AuxView): Attempts {
  if (!v.circles.length) return;
  const band = zeroThreshold('length', v.eval.ctx);
  for (const l of v.lines) {
    yield undefined;
    const [a, b] = l.points;
    if (a === undefined || b === undefined) continue;
    for (const p of v.points) {
      yield undefined;
      if (p.expr.kind !== 'ref' || l.points.includes(p.expr.id)) continue;
      const x = unmarked(v, call('foot', [p.expr, ref(a), ref(b)]));
      if (!x) continue;
      for (const w of v.circles) {
        const o = w.value.c;
        yield Math.hypot(o.x - p.value.x, o.y - p.value.y) <= band || maybe(v, 'on', p, w)
          ? undefined
          : maybe(v, 'on', x, w);
      }
    }
  }
}
