/** ADR-0152. Known intersections can have several names, including
 * the temporary meet of a displayed pencil of lines. */
import { onKey } from './closure-reasons';
import type { ClosureState } from './closure-view';
import type { Instance } from './terms';
import { TICK, type Ticking } from './ticking';

/** Whether `need` of the shared points are pairwise apart in the figure (brute force: sets are small). */
export function apartAmong(
  shared: readonly string[],
  need: number,
  apart: (a: string, b: string) => boolean,
): string[] | undefined {
  for (const [i, p] of shared.entries())
    for (let j = i + 1; j < shared.length; ++j) {
      const q = shared[j];
      if (q === undefined || !apart(p, q)) continue;
      if (need === 2) return [p, q];
      for (let k = j + 1; k < shared.length; ++k) {
        const r = shared[k];
        if (r !== undefined && apart(p, r) && apart(q, r)) return [p, q, r];
      }
    }
  return undefined;
}

/** The first two lines of a proper concurrence meet at its center. Use
 * the position to guard a two-point argument, never to assert incidence. */
export function crossingGuard(c: ClosureState, inst: readonly Instance[]) {
  const positions = new Map<string, { x: number; y: number }>();
  for (const [i, x] of inst.entries()) {
    if (x.claim !== 'concurrent') continue;
    const [a, b] = x.args;
    if (!a || !b) continue;
    const q = c.terms.checked?.crossing(a, b);
    if (q) positions.set(`~meet${String(i)}`, q);
  }
  return (a: string, b: string) => {
    if (!positions.size) return false;
    const p = c.at(a) ?? positions.get(a);
    const q = c.at(b) ?? positions.get(b);
    return !!p && !!q && (Math.abs(p.x - q.x) > c.band || Math.abs(p.y - q.y) > c.band);
  };
}

function identify(
  c: ClosureState,
  a: string,
  b: string,
  p: string,
  q: string,
  rule: string,
  others: string[] = [],
) {
  if (c.points.same(p, q)) return false;
  const inputs = [p, q, ...others].flatMap((x) => [
    c.reasons?.get(onKey(x, a)),
    c.reasons?.get(onKey(x, b)),
  ]);
  const reason = c.reasons?.put(`unique(${a},${b},${p},${q})`, rule, inputs);
  if (c.reasons && !reason) return false;
  return c.points.union(p, q, reason);
}

/** Normalize repeated constructions of a meeting point. Preserve the
 * separate recognition step for a named center, such as a centroid. */
function isMeet(c: ClosureState, p: string): boolean {
  if (p.startsWith('~meet')) return true;
  for (const [key, { expr }] of c.terms.terms)
    if (expr.kind === 'call' && expr.tool === 'intersect' && c.points.same(p, key)) return true;
  return false;
}

/** Two nonparallel lines have only one point in common. */
export function identifyCrossing(
  c: ClosureState,
  a: string,
  b: string,
  pts: readonly string[],
): boolean {
  if (!c.terms.checked?.transverse(a, b)) return false;
  const meetings = pts.filter((p) => !c.ideal.has(p) && isMeet(c, p));
  const [p, ...rest] = meetings;
  if (!p) return false;
  let changed = false;
  for (const q of rest) {
    if (identify(c, a, b, p, q, 'Unique intersection of two lines')) changed = true;
  }
  return changed;
}

/** A line through a circle point has at most one other point on that
 * circle. Retain the first point and both of its incidences as premises. */
function secant(c: ClosureState, line: string, circle: string, shared: readonly string[]): boolean {
  const pair = apartAmong(shared, 2, (p, q) => c.apart(p, q));
  const [a, b] = pair ?? [];
  if (!a || !b) return false;
  const rule = 'Unique second intersection on a secant';
  for (const q of shared) {
    if (q === a || q === b) continue;
    const awayA = c.apart(q, a),
      awayB = c.apart(q, b);
    if (awayA === awayB) continue;
    const p = awayA ? b : a;
    if (identify(c, line, circle, p, q, rule, [awayA ? a : b])) return true;
  }
  return false;
}

export function* identifySecants(c: ClosureState): Ticking<boolean> {
  let work = 0;
  for (const [line, points] of c.lineSets) {
    if (points.size < 3 || !c.isLine(line)) continue;
    for (const [circle, marks] of c.circleSets) {
      if (++work % TICK === 0) yield undefined;
      if (marks.size < 3 || !c.isCircle(circle)) continue;
      const shared: string[] = [];
      for (const p of points) {
        if (++work % TICK === 0) yield undefined;
        if (marks.has(p) && c.at(p) && !c.ideal.has(p)) shared.push(p);
      }
      if (shared.length >= 3 && secant(c, line, circle, shared)) return true;
    }
  }
  return false;
}
