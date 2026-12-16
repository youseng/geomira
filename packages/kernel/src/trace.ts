/** Interaction helpers for constructed traces (ADR-0100). */
import { BAND } from '@geomira/num/tolerance';
import type { Document } from './document';
import { expressionValue, type Evaluation } from './evaluate';
import { prepareTrace, type TracePlan } from './trace-eval';
import type { Locus, TraceVertex, Vec } from './value';

export { driverKind } from './trace-driver';
export { nearestTrace } from './trace-tool';
export type { TracePlan } from './trace-eval';

/** Reconstruct a read-only numerical sweep from the canonical recipe in this document. */
export function tracePlan(doc: Document, ev: Evaluation<number>, id: number): TracePlan | string {
  const def = doc.objects.find((o) => o.id === id)?.def;
  if (def?.kind !== 'call' || def.tool !== 'trace') return 'Choose a constructed trace.';
  return prepareTrace(
    {
      doc,
      ctx: ev.ctx,
      values: ev.values,
      read: (expr, values) => expressionValue(expr, { ...ev, values }),
    },
    def,
  );
}

interface Interval {
  t: number;
  gap: number;
  lo: number;
  hi: number;
}

function candidate(p: Vec<number>, a: TraceVertex, b: TraceVertex): Interval {
  const dx = b.x - a.x,
    dy = b.y - a.y,
    r = dx * dx + dy * dy;
  const u = r > 0 ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / r)) : 0;
  return {
    lo: a.t,
    hi: b.t,
    t: a.t + (b.t - a.t) * u,
    gap: Math.hypot(p.x - a.x - u * dx, p.y - a.y - u * dy),
  };
}

/** A closed driver's two ends are neighbours. An endpoint on the far side of
 * the join is not a second local minimum when the adjacent edge is closer. */
function seamDistance(plan: TracePlan, trace: Locus, at: Vec<number>, tolerance: number): number {
  if (plan.parameterDriver) return Infinity;
  const a = plan.position(0),
    b = plan.position(1);
  if (!a || !b || Math.hypot(a.x - b.x, a.y - b.y) > tolerance) return Infinity;
  const run = trace.paths[0],
    end = trace.paths.at(-1);
  const head = run?.[0],
    tail = end?.at(-1);
  if (
    !head ||
    !tail ||
    head.t !== 0 ||
    tail.t !== 1 ||
    Math.hypot(head.x - tail.x, head.y - tail.y) > tolerance
  )
    return Infinity;
  return (
    tolerance +
    Math.min(
      candidate(at, head, run?.[1] ?? head).gap,
      candidate(at, end?.at(-2) ?? tail, tail).gap,
    )
  );
}

/** All local minima of distance to each run, including endpoints and double traversals. */
function intervals(trace: Locus, at: Vec<number>, radius: number, seam: number): Interval[] {
  const choices: Interval[] = [];
  for (const path of trace.paths) {
    const items = path.map((b, i) => candidate(at, path[i - 1] ?? b, b));
    for (const [i, x] of items.entries()) {
      if (
        x.gap > radius ||
        ((x.t === 0 || x.t === 1) && x.gap > seam) ||
        (items[i - 1]?.gap ?? Infinity) <= x.gap ||
        (items[i + 1]?.gap ?? Infinity) < x.gap
      )
        continue;
      choices.push({ ...x, lo: items[i - 1]?.lo ?? x.lo, hi: items[i + 1]?.hi ?? x.hi });
    }
  }
  return choices.sort((a, b) => a.gap - b.gap).slice(0, 8);
}

function refine(
  i: Interval,
  contact: TracePlan['contact'],
  at: Vec<number>,
): TraceVertex | undefined {
  let best: TraceVertex | undefined,
    gap = Infinity;
  const score = (t: number) => {
    const p = contact(t);
    if (!p) return Infinity;
    const d = Math.hypot(p.x - at.x, p.y - at.y);
    if (d < gap) {
      gap = d;
      best = { x: p.x, y: p.y, t };
    }
    return d;
  };
  let { lo, hi } = i;
  score(i.t);
  score(lo);
  score(hi);
  // Golden section search on the bounded parameter interval. Always reevaluate the
  // actual construction, including the one-sided differential of a line envelope.
  const r = (Math.sqrt(5) - 1) / 2;
  let u = hi - r * (hi - lo),
    v = lo + r * (hi - lo),
    a = score(u),
    b = score(v);
  for (let step = 0; step < 38 && hi > lo; step++) {
    if (a < b) {
      hi = v;
      v = u;
      b = a;
      u = hi - r * (hi - lo);
      a = score(u);
    } else {
      lo = u;
      u = v;
      a = b;
      v = lo + r * (hi - lo);
      b = score(v);
    }
  }
  return best;
}

/** Find nearby configurations without interpolating across missing runs. A self-intersection
 * can return several valid source positions. Deduplicate the seam of a periodic path. */
export function reverseTrace(
  plan: TracePlan,
  trace: Locus,
  at: Vec<number>,
  radius: number,
  scale: number,
): TraceVertex[] {
  if (!(radius > 0) || !Number.isFinite(radius) || !Number.isFinite(at.x) || !Number.isFinite(at.y))
    return [];
  if (trace.fit.kind === 'point') return [];
  const result: TraceVertex[] = [];
  const seam = seamDistance(plan, trace, at, BAND * scale);
  for (const i of intervals(trace, at, radius, seam)) {
    const q = refine(i, plan.contact, at);
    if (!q || Math.hypot(at.x - q.x, at.y - q.y) > radius) continue;
    const d = plan.position(q.t);
    if (
      !d ||
      result.some((other) => {
        if (plan.parameterDriver) return Math.abs(q.t - other.t) <= BAND;
        const p = plan.position(other.t);
        return !!p && Math.hypot(d.x - p.x, d.y - p.y) <= BAND * scale;
      })
    )
      continue;
    result.push(q);
  }
  const gap = (q: TraceVertex) => Math.hypot(q.x - at.x, q.y - at.y);
  return result.sort((a, b) => gap(a) - gap(b));
}
