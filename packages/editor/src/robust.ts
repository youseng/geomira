/**
 * How firmly a step-2 selector decides (choice.ts, ADR-0012): its deciding distances (of
 * the two candidates and of the witness from the deciding line) against how much each moves
 * when the figure moves as the claim tester's LOCAL regime moves it (noise of LOCAL_SIGMA ×
 * the figure's diameter, so the choice is scale-independent, ADR-0017).
 * Move the available handles by one such deviation, one at a time
 * (a free point's x and y; a glider's parameter by the same arc or length, on a conic to first
 * order), and the figure
 * re-evaluated; a distance's deviation is the root sum of squares of its responses. The
 * score of a selector is the smallest |distance| / deviation of its deciding distances (a
 * margin counted in standard deviations of the local noise, to first order); a distance
 * that no input moves counts as infinitely firm.
 */
import { callsOf, replaceAt } from '@geomira/claims/expr-path';
import { LOCAL_SIGMA } from '@geomira/claims/constants';
import type { Document } from '@geomira/kernel/document';
import { figureDiameter } from '@geomira/kernel/figure-size';
import { evaluate, expressionValue, type Evaluation } from '@geomira/kernel/evaluate';
import { call, lit, type CallExpr, type Expr } from '@geomira/kernel/expr';
import type { Registry } from '@geomira/kernel/registry';
import type { EvalContext } from '@geomira/kernel/tool';
import { dragParameter, gliderPoint } from '@geomira/kernel/glider';
import type { Conic, Value, Vec } from '@geomira/kernel/value';
import { FloatField } from '@geomira/num/float-field';
import { fromNumber, toNumber } from '@geomira/num/rational';

type V = Vec<number>;
export type Values = ReadonlyMap<number, Value<number>>;

function num(e: Expr | undefined): number | undefined {
  return e?.kind === 'lit' ? toNumber(e.value) : undefined;
}

function litOf(x: number): Expr | undefined {
  return Number.isFinite(x) ? lit(fromNumber(x)) : undefined;
}

/** A bounded glider can already be clamped to an endpoint. Probe from its actual
 * position towards the interior. An outward step alone can leave it stationary. */
function boundedStep(
  d: CallExpr,
  obj: Value<number>,
  h: number,
  ev: Evaluation<number>,
): number | undefined {
  const pos = expressionValue(d, ev);
  if (pos.kind !== 'point') return undefined;
  if (obj.kind === 'line') {
    const param = dragParameter(FloatField, obj, pos, 'line', ev.ctx);
    if (!('form' in param) || param.form !== 'line') return undefined;
    const { t } = param;
    const { lo, hi } = obj;
    const step = h / Math.hypot(obj.d.x, obj.d.y);
    const backward =
      obj.outside === true
        ? lo !== null && t <= lo
        : hi !== null && t + step > hi && (lo === null || t - lo > hi - t);
    return t + (backward ? -step : step);
  }
  if (obj.kind !== 'circle' || obj.arc === null) return undefined;
  const { from, to } = obj.arc;
  const dist = (p: V) => Math.hypot(p.x - pos.x, p.y - pos.y);
  const angle = Math.atan2(pos.y - obj.c.y, pos.x - obj.c.x);
  const turn = Math.min(h / Math.sqrt(obj.r2), Math.PI / 2);
  return ((angle + (dist(from) < dist(to) ? turn : -turn)) * 180) / Math.PI;
}

/** The definitions one local deviation away from `d` (none for a constructed object). */
function moved(d: CallExpr, ev: Evaluation<number>, h: number): Expr[] {
  if (d.selectors.length > 0) return [];
  const [p, ...params] = d.args;
  const [x, y] = [num(d.args[0]), num(d.args[1])];
  if (d.tool === 'point' && d.args.length === 2 && x !== undefined && y !== undefined) {
    const out: Expr[] = [];
    for (const [nx, ny] of [
      [x + h, y],
      [x, y + h],
    ] as const) {
      const [ex, ey] = [litOf(nx), litOf(ny)];
      if (ex !== undefined && ey !== undefined) out.push(call('point', [ex, ey]));
    }
    return out;
  }
  if (d.tool === 'param' && p && params[0] && x !== undefined && y !== undefined && y > x) {
    const t = num(params[1]);
    if (t === undefined || t < x || t > y) return [];
    const step = LOCAL_SIGMA * (y - x);
    const value = litOf(t + step <= y ? t + step : t - step);
    return value ? [call('param', [p, params[0], value])] : [];
  }
  if (d.tool !== 'on' || p === undefined) return [];
  const ps = params.map(num);
  if (ps.some((v) => v === undefined)) return [];
  const obj = expressionValue(p, ev);
  const [a = 0, b = 0] = ps.map((v) => v ?? 0);
  if (
    (obj.kind === 'line' && (obj.hi !== null || obj.lo !== null)) ||
    (obj.kind === 'circle' && obj.arc !== null)
  ) {
    const step = boundedStep(d, obj, h, ev);
    const e = step === undefined ? undefined : litOf(step);
    return e === undefined ? [] : [call('on', [p, e])];
  }
  if (obj.kind === 'line' && ps.length === 1) {
    const e = litOf(a + h / Math.hypot(obj.d.x, obj.d.y));
    return e === undefined ? [] : [call('on', [p, e])];
  }
  if (obj.kind === 'conic' && ps.length === 2) return conicMoved(p, obj, a, b, h, ev.ctx);
  if (obj.kind !== 'circle') return [];
  const r = Math.sqrt(obj.r2);
  if (ps.length === 1) {
    const e = litOf(a + ((h / r) * 180) / Math.PI);
    return e === undefined ? [] : [call('on', [p, e])];
  }
  // (u : v) = (cos φ/2, sin φ/2) up to a factor: turning (u, v) by β moves the point by 2rβ.
  const beta = h / (2 * r);
  const [u, v] = [
    litOf(a * Math.cos(beta) - b * Math.sin(beta)),
    litOf(a * Math.sin(beta) + b * Math.cos(beta)),
  ];
  return u === undefined || v === undefined ? [] : [call('on', [p, u, v])];
}

/** (u, v) turned by β. */
function turned(u: number, v: number, beta: number): readonly [number, number] {
  return [u * Math.cos(beta) - v * Math.sin(beta), u * Math.sin(beta) + v * Math.cos(beta)];
}

/**
 * on(k, u, v) on a conic with (u, v) turned so the point moves by about h along k (Run 16c
 * audit): a first turn by the circle's rule for the distance to the known point, then scaled
 * by the move it made (first order). None when a point is not defined.
 */
function conicMoved(
  k: Expr,
  obj: Conic<number>,
  u: number,
  v: number,
  h: number,
  ctx: EvalContext,
): Expr[] {
  const at = (uu: number, vv: number) => {
    const X = gliderPoint(FloatField, obj, { form: 'stereo', u: uu, v: vv }, ctx);
    return X.kind === 'point' ? X : undefined;
  };
  const P = at(u, v);
  const A = obj.anchor;
  if (P === undefined || A === undefined) return [];
  const b0 = h / (2 * Math.max(Math.hypot(P.x - A.x, P.y - A.y), h));
  const Q = at(...turned(u, v, b0));
  if (Q === undefined) return [];
  const m = Math.hypot(Q.x - P.x, Q.y - P.y);
  if (!(m > 0)) return [];
  const [eu, ev] = turned(u, v, (b0 * h) / m).map(litOf);
  return eu === undefined || ev === undefined ? [] : [call('on', [k, eu, ev])];
}

/**
 * The figure's values with each free input moved by one local deviation, one at a time
 * (evaluated in the figure's own context, so every decision is taken at the same scale).
 */
export function localResponses(
  doc: Document,
  values: Values,
  registry: Registry,
  ctx: EvalContext,
  purpose: 'incidence' | 'ranking' = 'incidence',
): Values[] {
  const d = figureDiameter(doc);
  const h = LOCAL_SIGMA * (d !== undefined && Number.isFinite(d) && d > 0 ? d : ctx.scale);
  const out: Values[] = [];
  const ev = { field: FloatField, registry: registry.forDocument(doc), values, ctx };
  for (const o of doc.objects) {
    // Rank selectors by the handles a user can move on the board. For an
    // incidence requirement, also challenge every independent nested input.
    for (const { call, path } of callsOf(o.def)) {
      if (purpose === 'ranking' && path.length > 0) continue;
      for (const next of moved(call, ev, h)) {
        const def = replaceAt(o.def, path, () => next);
        const objects = doc.objects.map((x) => (x.id === o.id ? { ...x, def } : x));
        out.push(evaluate({ ...doc, objects }, registry, FloatField, ctx).values);
      }
    }
  }
  return out;
}

/**
 * The score of deciding distances: min over them of |q| / deviation, where `q(values)` gives
 * each distance in a figure (undefined when it has none: the decision is then fragile).
 */
export function firmness(
  base: Values,
  responses: readonly Values[],
  q: (values: Values) => readonly number[] | undefined,
): number {
  const q0 = q(base);
  if (q0 === undefined) return 0;
  const sq = q0.map(() => 0);
  for (const r of responses) {
    const qr = q(r);
    if (qr === undefined || qr.length !== q0.length) return 0;
    for (const [i, x] of qr.entries()) sq[i] = (sq[i] ?? 0) + (x - (q0[i] ?? 0)) ** 2;
  }
  return Math.min(
    ...q0.map((x, i) => {
      const dev = Math.sqrt(sq[i] ?? 0);
      return dev > 0 ? Math.abs(x) / dev : Number.POSITIVE_INFINITY;
    }),
  );
}

/** The two candidates in a figure, in the order of `ref` (nearest first), or undefined. */
export function matched(
  cands: readonly V[] | undefined,
  ref: readonly [V, V | undefined],
): [V, V | undefined] | undefined {
  const [p, q] = cands ?? [];
  if (p === undefined) return undefined;
  if (q === undefined || ref[1] === undefined) return [p, undefined];
  const d = (a: V, b: V) => Math.hypot(a.x - b.x, a.y - b.y);
  return d(p, ref[0]) + d(q, ref[1]) <= d(q, ref[0]) + d(p, ref[1]) ? [p, q] : [q, p];
}
