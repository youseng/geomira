/** Base triangles for point recognition (ADR-0108). Only construction inputs participate. */
import { selectorExprs, type Expr } from '@geomira/kernel/expr';
import { FLOAT_ARG_LIMIT } from '@geomira/kernel/limits';
import type { Point } from '@geomira/kernel/value';
import { BAND, bandThreshold } from '@geomira/num/tolerance';
import type { RecognitionEnv } from './patterns';
import { solutionPoints } from './solution-points';
import { grouped } from './text';
import { TICK, type Ticking } from './ticking';
import type { BaseTriangle } from './types';

export interface DrawingPoint {
  readonly id: number;
  readonly order: number;
  readonly value: Point<number>;
  readonly definition: string | undefined;
}

type Vertices = ReadonlyMap<number, DrawingPoint>;

/** A separate bound on duplicates and rejected triples before the triangle budget fills. */
const CANDIDATES_PER_TRIANGLE = 128;

export function triangleChecks(limit: number): number {
  return CANDIDATES_PER_TRIANGLE * Math.max(1, limit);
}

/** Exclude ideal points, unavailable values, evaluation probes and oversized tool inputs. */
export function* drawingPoints(env: RecognitionEnv): Ticking<Vertices> {
  const points = new Map<number, DrawingPoint>();
  const paths = solutionPoints(env.doc, env.knowledge.closure);
  for (const [order, { id, def }] of env.doc.objects.entries()) {
    if (order % TICK === 0) yield undefined;
    const value = env.screen.values.get(id);
    if (value?.kind !== 'point' || paths.has(id)) continue;
    if (Math.max(Math.abs(value.x), Math.abs(value.y)) > FLOAT_ARG_LIMIT) continue;
    const definition = env.knowledge.closure.terms.exprKeys.get(def);
    points.set(id, { id, order, value, definition });
  }
  return points;
}

/** One step per node or selector, including non-point arguments in long definitions. */
function* references(e: Expr): Generator<number | undefined> {
  yield e.kind === 'ref' ? e.id : undefined;
  if (e.kind !== 'call') return;
  for (const a of e.args) yield* references(a);
  for (const s of e.selectors) {
    yield undefined;
    for (const a of selectorExprs(s)) yield* references(a);
  }
}

interface Sources {
  readonly polygons: number[][];
  readonly definitions: number[][];
  readonly larger: number[][];
  readonly free: number[];
  readonly meets: number[];
}

/** Triangle statements expand to three-vertex polygons, including constructed vertices. */
function* sources(env: RecognitionEnv, points: Vertices): Ticking<Sources> {
  const out: Sources = { polygons: [], definitions: [], larger: [], free: [], meets: [] };
  let work = 0;
  for (const input of env.screen.free) {
    if (++work % TICK === 0) yield undefined;
    if (input.kind === 'point' && input.path.length === 0 && points.has(input.id))
      out.free.push(input.id);
  }
  for (const { id: point, def } of env.doc.objects) {
    if (def.kind === 'call' && def.tool === 'intersect' && points.has(point)) out.meets.push(point);
    const seen = new Set<number>();
    const ids: number[] = [];
    for (const id of references(def)) {
      if (++work % TICK === 0) yield undefined;
      if (id === undefined || !points.has(id) || seen.has(id)) continue;
      seen.add(id);
      ids.push(id);
    }
    if (ids.length < 3) continue;
    if (ids.length > 3) out.larger.push(ids);
    else if (
      def.kind === 'call' &&
      def.tool === 'polygon' &&
      def.args.length === 3 &&
      def.args.every((a) => a.kind === 'ref')
    )
      out.polygons.push(ids);
    else out.definitions.push(ids);
  }
  return out;
}

/** Enumerate lazily, ordered by last vertex so the first four yield all four triples first. */
function* triples(groups: readonly number[][]): Generator<BaseTriangle> {
  for (const ids of groups)
    for (let k = 2; k < ids.length; k++)
      for (let j = 1; j < k; j++)
        for (let i = 0; i < j; i++) {
          const a = ids[i],
            b = ids[j],
            c = ids[k];
          if (a !== undefined && b !== undefined && c !== undefined) yield [a, b, c];
        }
}

/** Prefer explicit triangles, then interleave the three remaining sources to prevent starvation. */
function* candidates(rows: Sources): Generator<BaseTriangle> {
  yield* triples(rows.polygons);
  const streams = [triples([rows.free]), triples(rows.definitions), triples(rows.larger)];
  for (;;) {
    let more = false;
    for (const stream of streams) {
      const r = stream.next();
      if (r.done === true) continue;
      yield r.value;
      more = true;
    }
    if (!more) break;
  }
  // Spend spare slots on a new intersection completing a drawn triangle side.
  // Every attempt, including a duplicate or a flat triple, counts against the cap.
  for (let i = rows.meets.length - 1; i >= 0; i--) {
    const p = rows.meets[i];
    if (p === undefined) continue;
    for (const [a, b, c] of rows.polygons) {
      if (a === undefined || b === undefined || c === undefined) continue;
      yield [a, b, p];
      yield [b, c, p];
      yield [c, a, p];
    }
  }
}

/**
 * Reject short sides and angles near zero or straight, regardless of the vertex order.
 * |cross| / (product of the two longest sides) is the smallest of the three absolute sines.
 */
function proper(a: Point<number>, b: Point<number>, c: Point<number>, band: number): boolean {
  const ux = b.x - a.x,
    uy = b.y - a.y;
  const vx = c.x - a.x,
    vy = c.y - a.y;
  const ab = Math.hypot(ux, uy),
    ac = Math.hypot(vx, vy),
    bc = Math.hypot(c.x - b.x, c.y - b.y);
  if (Math.min(ab, ac, bc) < band) return false;
  return Math.abs(ux * vy - uy * vx) >= BAND * Math.max(ab * ac, ab * bc, ac * bc);
}

/** Distinct finite triples, in construction order even after an edit has reordered object IDs. */
export function* triangleSteps(
  env: RecognitionEnv,
  points: Vertices,
  caps: string[],
): Ticking<BaseTriangle[]> {
  const out: BaseTriangle[] = [];
  const seen = new Set<string>();
  const band = bandThreshold('length', env.screen.ctx);
  const limit = triangleChecks(env.triangleLimit);
  let checked = 0;
  for (const ids of candidates(yield* sources(env, points))) {
    if (checked >= limit) {
      caps.push(`checked ${grouped(checked)} triangle candidates (limit reached)`);
      break;
    }
    if (++checked % TICK === 0) yield undefined;
    const [a, b, c] = ids.flatMap((id) => points.get(id) ?? []).sort((u, v) => u.order - v.order);
    if (!a || !b || !c) continue;
    const t: BaseTriangle = [a.id, b.id, c.id];
    const key = t.join(',');
    if (seen.has(key)) continue;
    seen.add(key);
    if (!proper(a.value, b.value, c.value, band)) continue;
    if (out.length >= env.triangleLimit) {
      caps.push(`searched ${grouped(out.length)} base triangles (limit reached)`);
      break;
    }
    out.push(t);
  }
  return out;
}
