/**
 * Construct unnamed joins, midpoints and intersections for the ordinary claim kinds.
 * Only a finite, defined result in this figure can be a candidate. No auxiliary object
 * becomes part of the figure. Structural keys avoid regenerating named definitions.
 */
import { constructionKey } from '@geomira/kernel/construction-key';
import { expressionValue, type Evaluation } from '@geomira/kernel/evaluate';
import { call, ref, type Expr } from '@geomira/kernel/expr';
import type { Circle, Line, Point } from '@geomira/kernel/value';
import { FloatField } from '@geomira/num/float-field';
import type { State } from './find-state';
import { objectKey } from './terms';
import { grouped } from './text';
import type { Ticking } from './ticking';
import type { DiscoveryEnv, FindJob } from './types';

export interface Shape<T> {
  readonly expr: Expr;
  readonly value: T;
}
export type Join = Shape<Line<number>> & {
  readonly points: readonly number[];
  readonly join?: Expr;
};
export type Mid = Shape<Point<number>> & { readonly points: readonly number[] };
export interface AuxView {
  readonly s: State;
  readonly eval: Evaluation<number>;
  readonly named: Set<string>;
  readonly unmarked: WeakMap<Expr, Point<number>>;
  readonly points: Shape<Point<number>>[];
  readonly joined: Set<string>;
  readonly drawn: Map<number, Set<number>>;
  readonly edges: Map<string, readonly [number, number]>;
  readonly circles: Shape<Circle<number>>[];
  readonly lines: Join[];
  readonly mids: Mid[];
}

/** Prefer an edge that was explicitly constructed. Its range is never
 * transferred to the auxiliary line (ADR-0141). */
function* edges(v: AuxView, def: Expr): Ticking<void> {
  if (def.kind !== 'call' || !['polygon', 'segment', 'ray', 'line'].includes(def.tool)) return;
  const { args } = def;
  const k = v.s.knowledge.closure;
  const order = v.s.pools.order;
  const count = def.tool === 'polygon' ? args.length : 1;
  for (let i = 0; i < count; i++) {
    if (i % 32 === 31) yield undefined;
    const a = args[i],
      b = args[(i + 1) % args.length];
    if (a?.kind !== 'ref' || b?.kind !== 'ref' || !order.has(a.id) || !order.has(b.id)) continue;
    const p = objectKey(a.id),
      q = objectKey(b.id);
    if (!k.apart(p, q)) continue;
    const link = (u: number, w: number) => {
      const set = v.drawn.get(u) ?? new Set<number>();
      set.add(w);
      v.drawn.set(u, set);
    };
    link(a.id, b.id);
    link(b.id, a.id);
    if (def.tool === 'line') continue;
    const line = k.lineThrough(p, q);
    if (line && !v.edges.has(line))
      v.edges.set(
        line,
        (order.get(a.id) ?? 0) < (order.get(b.id) ?? 0) ? [a.id, b.id] : [b.id, a.id],
      );
  }
}

/** Index named curves once, including known points of each line. */
function* original(job: FindJob, v: AuxView): Ticking<void> {
  const k = v.s.knowledge.closure;
  let n = 0;
  for (const o of job.doc.objects) {
    if (++n % 16 === 0) yield undefined;
    const value = v.eval.values.get(o.id);
    const expr = ref(o.id);
    yield* edges(v, o.def);
    const key = constructionKey(o.def, v.eval.registry);
    if (key !== undefined) v.named.add(key);
    if (value?.kind === 'point' && v.s.pools.order.has(o.id)) v.points.push({ expr, value });
    if (value?.kind === 'circle') v.circles.push({ expr, value });
    if (value?.kind === 'line' && value.lo === null && value.hi === null) {
      const id = k.lines.find(objectKey(o.id));
      if (v.joined.has(id)) continue;
      v.joined.add(id);
      const through = k.lineSets.get(id);
      const points =
        through === undefined
          ? []
          : v.s.pools.point.filter((id) => through.has(k.points.find(objectKey(id))));
      // Inside a meet, show the four defining points of a pair of ordinary joins.
      const d = o.def;
      const explicit =
        d.kind === 'call' && d.tool === 'line' && d.args.every((a) => a.kind === 'ref');
      v.lines.push({ expr, value, points, ...(explicit ? { join: d } : {}) });
    }
  }
}

export function unnamed(v: AuxView, e: Expr): boolean {
  const key = constructionKey(e, v.eval.registry);
  return key !== undefined && !v.named.has(key);
}

/** One representative per line class. In the absence of an explicit edge,
 * take the earliest two distinct points. */
function join(v: AuxView, a: number, b: number): void {
  const k = v.s.knowledge.closure;
  const id = k.lineThrough(objectKey(a), objectKey(b));
  let points = [a, b];
  if (id !== undefined) {
    if (v.joined.has(id)) return;
    v.joined.add(id);
    const through = k.lineSets.get(id);
    if (through) points = v.s.pools.point.filter((p) => through.has(k.points.find(objectKey(p))));
  }
  const p = points[0] ?? a;
  const q = points.find((x) => k.apart(objectKey(p), objectKey(x)));
  const edge = id === undefined ? undefined : v.edges.get(id);
  const expr = call('line', (edge ?? (q === undefined ? [a, b] : [p, q])).map(ref));
  if (!unnamed(v, expr)) return;
  const value = expressionValue(expr, v.eval);
  if (value.kind === 'line') v.lines.push({ expr, value, points });
}

/** A coincident pair supplies neither an auxiliary line nor a new midpoint relation. */
function addPair(v: AuxView, a: number, b: number): void {
  const k = v.s.knowledge.closure;
  const x = objectKey(a),
    y = objectKey(b);
  if (!k.apart(x, y)) return;
  const points = [a, b];
  join(v, a, b);
  const mid = call('midpoint', points.map(ref));
  if (unnamed(v, mid)) {
    const value = expressionValue(mid, v.eval);
    if (value.kind === 'point') v.mids.push({ expr: mid, value, points });
  }
}

/** Alternate old and new points; a cap must not exclude all newly constructed points. */
function alternate(ids: readonly number[]): number[] {
  const result: number[] = [];
  for (let i = 0; i < ids.length; i++) {
    const x = ids[i % 2 === 0 ? i / 2 : ids.length - 1 - Math.floor(i / 2)];
    if (x !== undefined) result.push(x);
  }
  return result;
}

export function* auxiliaryView(job: FindJob, env: DiscoveryEnv, s: State): Ticking<AuxView> {
  const { values, ctx } = s.screen;
  const evaluation = { values, ctx, registry: env.registry, field: FloatField };
  const v: AuxView = {
    s,
    eval: evaluation,
    named: new Set(),
    unmarked: new WeakMap(),
    joined: new Set(),
    edges: new Map(),
    drawn: new Map(),
    points: [],
    circles: [],
    lines: [],
    mids: [],
  };
  yield* original(job, v);
  const ids = alternate(s.pools.point);
  let n = 0;
  for (const [i, b] of ids.entries()) {
    for (const a of ids.slice(0, i)) {
      if (n === s.budget.probeLimit) {
        s.caps.push(
          `Checked ${grouped(n)} point pairs for new lines and midpoints (limit reached)`,
        );
        return v;
      }
      if (++n % 16 === 0) yield undefined;
      if ((s.pools.order.get(a) ?? 0) < (s.pools.order.get(b) ?? 0)) addPair(v, a, b);
      else addPair(v, b, a);
    }
  }
  return v;
}
