/**
 * Numeric proposals for the finder's identification tests (ADR-0108). Matching positions
 * never makes a premise. Only equal construction keys establish identity by definition.
 */
import { constructionKey } from '@geomira/kernel/construction-key';
import { expressionValue } from '@geomira/kernel/evaluate';
import { call, lit, ref, type Expr } from '@geomira/kernel/expr';
import type { Point } from '@geomira/kernel/value';
import { FloatField } from '@geomira/num/float-field';
import { fromInteger } from '@geomira/num/rational';
import { zeroThreshold } from '@geomira/num/tolerance';
import type { RecognitionEnv, RecognitionReport } from './patterns';
import { drawingPoints, triangleSteps, type DrawingPoint } from './recognition-triangles';
import { grouped } from './text';
import { TICK, type Ticking } from './ticking';
import type { BaseTriangle, PointRole, Recognition } from './types';

/** X(1)…X(6) dispatch to the corresponding named constructions (ADR-0088). */
const NAMED: readonly PointRole[] = [
  'incenter',
  'centroid',
  'circumcenter',
  'orthocenter',
  'ninepoint_center',
  'symmedian_point',
];
const LAST_INDEX = 200;
const PER_TRIANGLE = LAST_INDEX + 3 * 5;
const CENTER_BATCH = 8;
const MIN_VISITS = 128;
const EXTRA_VISITS_PER_CENTER = 8;

export function nearbyLimit(env: Pick<RecognitionEnv, 'centerLimit' | 'matchLimit'>): number {
  return Math.max(MIN_VISITS, EXTRA_VISITS_PER_CENTER * env.centerLimit + env.matchLimit);
}

interface Target extends Pick<
  Recognition,
  'triangle' | 'role' | 'expression' | 'vertex' | 'index'
> {
  /** Evaluate the registry's indexed version when it has a more familiar spelling. */
  readonly numbered?: Expr;
}

function center(triangle: BaseTriangle, index: number): Target {
  const args = triangle.map(ref);
  const numbered = call('kimberling', [...args, lit(fromInteger(index))]);
  const role = NAMED[index - 1];
  return role === undefined
    ? { triangle, role: 'kimberling', index, expression: numbered }
    : { triangle, role, expression: call(role, args), numbered };
}

/**
 * The perpendicular bisector of BC cuts the circumcircle at the two arc midpoints.
 * Select by side of BC, also for obtuse and mirrored triangles. An ambiguous selector,
 * a degenerate side or circumcircle, or a center at infinity gives no finite target.
 */
function* sides(triangle: BaseTriangle): Generator<Target> {
  const [x, y, z] = triangle;
  const circle = call('circumcircle', triangle.map(ref));
  const orders: BaseTriangle[] = [triangle, [y, z, x], [z, x, y]];
  for (const [vertex, i, j] of orders) {
    const a = ref(vertex),
      b = ref(i),
      c = ref(j);
    const side = { triangle, vertex };
    yield { ...side, role: 'excenter', expression: call('excenter', [a, b, c]) };
    yield { ...side, role: 'midpoint', expression: call('midpoint', [b, c]) };
    yield { ...side, role: 'foot', expression: call('foot', [a, b, c]) };
    const bisector = call('perp_bisector', [b, c]);
    for (const not of [true, false]) {
      const expression = call('intersect', [bisector, circle], [{ kind: 'on_arc', b, c, a, not }]);
      yield { ...side, role: not ? 'arc_midpoint' : 'arc_midpoint_other', expression };
    }
  }
}

/** Give all triangles a first look at the common roles before the longer indexed search. */
function* targets(triangles: readonly BaseTriangle[]): Generator<Target> {
  for (const t of triangles) {
    for (let i = 1; i <= NAMED.length; i++) yield center(t, i);
    yield* sides(t);
  }
  for (const t of triangles)
    for (let i = NAMED.length + 1; i <= LAST_INDEX; i++) yield center(t, i);
}

class PointGrid {
  private readonly columns = new Map<number, Map<number, DrawingPoint[]>>();

  constructor(readonly width: number) {}

  add(p: DrawingPoint): void {
    const x = Math.floor(p.value.x / this.width),
      y = Math.floor(p.value.y / this.width);
    const column = this.columns.get(x) ?? new Map<number, DrawingPoint[]>();
    const list = column.get(y);
    if (list === undefined) column.set(y, [p]);
    else list.push(p);
    this.columns.set(x, column);
  }

  /** Include adjacent cells across boundaries. At huge translations x ± 1 may equal x. */
  *near(p: Point<number>): Generator<DrawingPoint> {
    const x = Math.floor(p.x / this.width),
      y = Math.floor(p.y / this.width);
    for (const u of new Set([x, x - 1, x + 1])) {
      const column = this.columns.get(u);
      if (!column) continue;
      for (const v of new Set([y, y - 1, y + 1])) {
        const list = column.get(v);
        if (list !== undefined) yield* list;
      }
    }
  }
}

/** Only compute structural keys for positions with a match, once per position. */
function proposalFor(env: RecognitionEnv, target: Target) {
  const { numbered, ...ordinary } = target;
  const key = constructionKey(ordinary.expression, env.registry);
  const other = numbered === undefined ? undefined : constructionKey(numbered, env.registry);
  return ({ id, definition }: DrawingPoint): Recognition => {
    const indexed = numbered !== undefined && other !== undefined && definition === other;
    const expression = indexed ? numbered : ordinary.expression;
    const byDefinition = indexed || (key !== undefined && definition === key);
    return { ...ordinary, expression, point: id, byDefinition };
  };
}

/** The job's cancellation boundary is each yield (asSteps). No test runs in this lookup. */
export function* recognitionSteps(env: RecognitionEnv): Ticking<RecognitionReport> {
  const caps: string[] = [];
  const matches: Recognition[] = [];
  const points = yield* drawingPoints(env);
  const triangles = yield* triangleSteps(env, points, caps);
  const report = { triangles, matches, caps };
  const { ctx, values } = env.screen;
  const evaluation = { field: FloatField, ctx, registry: env.registry, values };
  const tolerance = zeroThreshold('length', ctx);
  const grid = new PointGrid(tolerance);
  let indexed = 0;
  for (const point of points.values()) {
    if (++indexed % TICK === 0) yield undefined;
    grid.add(point);
  }
  const visitLimit = nearbyLimit(env);
  let visits = 0,
    checked = 0;
  for (const target of targets(triangles)) {
    if (checked >= env.centerLimit) {
      const total = grouped(PER_TRIANGLE * triangles.length);
      caps.push(
        `calculated ${grouped(checked)} of ${total} standard point positions (limit reached)`,
      );
      break;
    }
    if (checked++ % CENTER_BATCH === 0) yield undefined;
    const p = expressionValue(target.numbered ?? target.expression, evaluation);
    if (p.kind !== 'point') continue;
    let propose: ReturnType<typeof proposalFor> | undefined;
    for (const q of grid.near(p)) {
      if (visits >= visitLimit) {
        caps.push(`checked ${grouped(visits)} nearby points (limit reached)`);
        return report;
      }
      if (++visits % TICK === 0) yield undefined;
      if (target.triangle.includes(q.id)) continue;
      if (Math.hypot(q.value.x - p.x, q.value.y - p.y) > tolerance) continue;
      if (matches.length >= env.matchLimit) {
        caps.push(`kept ${grouped(matches.length)} point matches (limit reached)`);
        return report;
      }
      propose ??= proposalFor(env, target);
      matches.push(propose(q));
    }
  }
  return report;
}
