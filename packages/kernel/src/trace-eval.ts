/** Evaluation of a dependent trace is a bounded family of substitutions, never a replay of
 * edits. Only ancestors of the target reached by the driver must be recomputed. */
import { inexact, type Field } from '@geomira/num/field';
import { BAND } from '@geomira/num/tolerance';
import { findObject, type Document, type DocObject } from './document';
import { refsOf, type Expr, type CallExpr } from './expr';
import { dependentClosure } from './graph';
import { exprDepth, MAX_EXPR_DEPTH } from './limits';
import type { EvalContext } from './tool';
import { driverKind, motionOf, type Motion } from './trace-driver';
import { fitTrace } from './trace-fit';
import { traceContact, sampleTrace } from './trace-sample';
import { stationaryTrace } from './trace-tool';
import { undef, type Value, type Line, type Point } from './value';
import { rangeNumbersOf } from './value-numbers';

type Values<T> = ReadonlyMap<number, Value<T>>;
type Read<T> = (a: Expr, values: Values<T>) => Value<T>;
interface Graph<T> {
  readonly doc: Document;
  readonly values: Values<T>;
  readonly ctx: EvalContext;
  readonly read: Read<T>;
}
interface EvaluationGraph<T> extends Graph<T> {
  readonly field: Field<T>;
}

interface Slice {
  readonly target: Expr;
  readonly source: DocObject;
  readonly steps: readonly DocObject[];
  readonly path?: Expr;
  readonly constant: boolean;
}
export interface TracePlan {
  readonly driver: number;
  readonly cyclic: boolean;
  /** A point on a sampled path may visit the same position on distinct branches. */
  readonly parameterDriver?: boolean;
  readonly position: Motion;
  readonly at: (t: number) => Line<number> | Point<number> | undefined;
  readonly contact: Motion;
  readonly envelope: boolean;
  readonly budget: number;
}

function slice<T>(e: CallExpr, { doc, values }: Graph<T>): Slice | string {
  const [target, d, path] = e.args;
  if (
    !target ||
    d?.kind !== 'ref' ||
    e.args.length > 3 ||
    e.selectors.length ||
    exprDepth(e) > MAX_EXPR_DEPTH
  )
    return 'Trace needs a target and a named moving point.';
  const source = findObject(doc, d.id);
  const kind = driverKind(source);
  if (!source || !values.has(d.id) || !kind || exprDepth(source.def) > MAX_EXPR_DEPTH)
    return 'Choose a glider or a free point as the moving point.';
  if (kind === 'free' && !path)
    return 'A free point needs an independent path, for example trace(X, P, segment(A, B)).';
  if (kind === 'glider' && path) return 'A glider already has a path. Omit the extra path.';
  // The evaluator never descends recursively into an oversized expression. Keep that
  // guarantee even for unrelated, malformed objects elsewhere in the same document.
  const earlier = doc.objects.filter((o) => values.has(o.id) && exprDepth(o.def) <= MAX_EXPR_DEPTH);
  const changes = new Set(dependentClosure(earlier, [source.id]));
  if (path && refsOf(path).some((id) => changes.has(id)))
    return 'The path depends on the moving point. Choose an independent path.';
  const need = new Set(refsOf(target));
  const steps: DocObject[] = [];
  for (let i = earlier.length - 1; i >= 0; i--) {
    const o = earlier[i];
    if (!o || o.id === source.id || !changes.has(o.id) || !need.has(o.id)) continue;
    if (o.def.kind === 'call' && o.def.tool === 'trace')
      return 'Nested dependent traces are not supported.';
    steps.push(o);
    for (const id of refsOf(o.def)) need.add(id);
  }
  if (steps.length > 600)
    return 'Too many changing dependencies to trace. Simplify the construction.';
  return {
    target,
    source,
    ...(path ? { path } : {}),
    steps: steps.reverse(),
    constant: !need.has(source.id),
  };
}

function motion(g: Graph<number>, s: Slice): Motion | string {
  return motionOf(s.source, s.path, (a) => g.read(a, g.values), g.ctx);
}

function buildPlan(g: Graph<number>, s: Slice): TracePlan | string {
  const position = motion(g, s);
  if (typeof position === 'string') return position;
  const values = new Map(g.values);
  const at = (t: number) => {
    const d = position(t);
    if (!d || !Number.isFinite(d.x) || !Number.isFinite(d.y)) return undefined;
    values.set(s.source.id, d);
    for (const o of s.steps) values.set(o.id, g.read(o.def, values));
    const v = g.read(s.target, values);
    return v.kind === 'point' || v.kind === 'line' ? v : undefined;
  };
  // Decide from the same fixed fractions on every rebuild, even when the current driver
  // is exactly at a pole, a coincident pair or an unavailable branch.
  let first;
  for (const t of [0.5, 0.25, 0.75, 0.125, 0.875, 0, 1]) {
    first = at(t);
    if (first) break;
  }
  const current = g.read(s.target, g.values);
  const envelope = (first ?? current).kind === 'line';
  const contact: Motion = envelope
    ? (t) => traceContact(at, t, g.ctx.scale)
    : (t) => {
        const v = at(t);
        return v?.kind === 'point' ? v : undefined;
      };
  const budget = Math.min(297, Math.floor(22500 / (s.steps.length + 1)));
  const d = s.source.def;
  const host = d.kind === 'call' && d.tool === 'on' ? d.args[0] : undefined;
  const parameterDriver = host?.kind === 'ref' && g.values.get(host.id)?.kind === 'trace';
  const a = position(0),
    b = position(1);
  const cyclic = !!a && !!b && Math.hypot(a.x - b.x, a.y - b.y) <= BAND * g.ctx.scale;
  return { position, at, contact, driver: s.source.id, envelope, budget, parameterDriver, cyclic };
}

/** A plan for inverse lookup and playback. Invalid drivers and paths carry a user-facing reason. */
export function prepareTrace(g: Graph<number>, e: CallExpr): TracePlan | string {
  const s = slice(e, g);
  return typeof s === 'string' ? s : buildPlan(g, s);
}

function sample(g: Graph<number>, s: Slice): Value<number> {
  const plan = buildPlan(g, s);
  if (typeof plan === 'string') return undef(plan);
  const { at, envelope, budget } = plan;
  const result = sampleTrace(at, { scale: g.ctx.scale, envelope, budget });
  if (!result.paths.length)
    return undef(
      envelope
        ? 'No finite envelope found. The lines may be parallel or fixed.'
        : 'No defined positions found on this path.',
    );
  const fit = fitTrace(result.paths, g.ctx.scale);
  return { kind: 'trace', ...result, envelope, fit };
}

/** All float fields, including the instrumented variants, have JS numbers as scalars. */
function floatGraph<T>(g: EvaluationGraph<T>): g is EvaluationGraph<T> & EvaluationGraph<number> {
  return g.field.kind === 'float' && typeof g.field.one === 'number';
}
function floatResult<T>(field: Field<T>, value: Value<unknown>): value is Value<T> {
  return (
    field.kind === 'float' &&
    rangeNumbersOf(value).every((x) => typeof x === 'number' && Number.isFinite(x))
  );
}

/** An independent point has an exact singleton locus. A changing path is numerical in all cases. */
export function traceValue<T>(e: CallExpr, g: EvaluationGraph<T>): Value<T> {
  const s = slice(e, g);
  if (typeof s === 'string') return undef(s);
  if (s.constant) {
    const v = g.read(s.target, g.values);
    // Keep the usual capability messages for an independent target at infinity.
    if (v.kind !== 'point' && v.kind !== 'line') return g.read(e, g.values);
    if (floatGraph(g)) {
      const position = motion(g, s);
      if (typeof position === 'string') return undef(position);
    } else if (g.values.get(s.source.id)?.kind === 'undefined') return g.read(e, g.values);
    return stationaryTrace(v);
  }
  if (!floatGraph(g)) return inexact('The dependent trace is sampled numerically.');
  const result: Value<unknown> = sample(g, s);
  return floatResult<T>(g.field, result)
    ? result
    : inexact('Trace samples exceed the supported range.');
}
