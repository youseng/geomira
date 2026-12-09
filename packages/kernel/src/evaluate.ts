import { rangeNumbersOf } from './value-numbers';
/**
 * Evaluation (SPEC §9): evaluate(doc, registry, F, ctx) over any field, in construction
 * order, pure and TOTAL (it never throws: every degenerate case is a Value). The float run
 * draws the figure, the Rational run is the exact oracle, the ModP run serves the tester.
 * evaluateFrom re-evaluates only what an edit can have changed and equals a full evaluate
 * (law L2).
 */
import { assertNever } from '@geomira/num/assert';
import { inexact, isInexact, type Field } from '@geomira/num/field';
import { contextProblem } from './context';
import { exprDepth, FLOAT_ARG_LIMIT, MAX_EXPR_DEPTH } from './limits';
import type { Document } from './document';
import { refsOf, selectorExprs, type CallExpr, type Expr } from './expr';
import type { Registry } from './registry';
import { bareIndexProblem } from './selector-check';
import { solveValues, UNKNOWN } from './tools/solve-tools';

/** The name of solve's placeholder unknown() (ADR-0087), for the language. */
export { UNKNOWN };
import { parameterOf, solveRoots, type Residual } from './tools/solve';
import { FloatField } from '@geomira/num/float-field';
import { formatExpr, formatSelector, type EvaluatedSelector } from './selector';
import type { EvalContext } from './tool';
import {
  isKnownKind,
  isUnavailable,
  numOf,
  pointOf,
  undef,
  type Inexact,
  type Undefined,
  type Value,
} from './value';

/** Why solve's placeholder unknown() (ADR-0087) has no value outside solve. */
const UNKNOWN_OUTSIDE =
  'unknown() stands for the point solve(…) looks for: it has a value only inside solve';

export interface Evaluation<T> {
  readonly field: Field<T>;
  readonly ctx: EvalContext;
  readonly registry: Registry;
  /** Object id → value, for every object of the document. */
  readonly values: ReadonlyMap<number, Value<T>>;
}

interface Env<T> {
  readonly F: Field<T>;
  readonly ctx: EvalContext;
  readonly registry: Registry;
  readonly values: ReadonlyMap<number, Value<T>>;
  readonly names: ReadonlyMap<number, string>;
  /** Inside solve(…): the trial point unknown() stands for (ADR-0087). */
  readonly unknown?: Value<T>;
}

/**
 * Every object's value. Degenerate cases: an invalid ctx → every object Undefined with
 * the reason; an unknown tool, a reference to a missing or later object, arguments no
 * signature accepts (a bare index on a branchable tool: with a hint; a point at infinity or a
 * conic: named, ADR-0040, ADR-0042), selectors on a tool that takes none → Undefined for that object; an Undefined argument or selector
 * argument → Undefined ("A is undefined"); an Inexact one → that Inexact; FloatField
 * arguments beyond 2^200 or a non-finite FloatField result → Inexact.
 */
export function evaluate<T>(
  doc: Document,
  registry: Registry,
  F: Field<T>,
  ctx: EvalContext,
): Evaluation<T> {
  return run(doc, registry, F, ctx, undefined, new Set());
}

/**
 * Incremental evaluation after an edit: `changed` lists the objects whose definition
 * changed (or that were moved by a drag); objects that are new, changed, or depend on a
 * re-evaluated object are evaluated again, the rest keep their previous value. A
 * different field, registry or scale falls back to a full evaluate.
 */
export function evaluateFrom<T>(
  prev: Evaluation<T>,
  doc: Document,
  registry: Registry,
  F: Field<T>,
  ctx: EvalContext,
  changed: Iterable<number>,
): Evaluation<T> {
  const same = prev.field === F && prev.registry === registry && prev.ctx.scale === ctx.scale;
  return same
    ? run(doc, registry, F, ctx, prev, new Set(changed))
    : evaluate(doc, registry, F, ctx);
}

function run<T>(
  doc: Document,
  registry: Registry,
  F: Field<T>,
  ctx: EvalContext,
  prev: Evaluation<T> | undefined,
  changed: ReadonlySet<number>,
): Evaluation<T> {
  const problem = contextProblem(ctx);
  const values = new Map<number, Value<T>>();
  const env: Env<T> = {
    F,
    ctx,
    registry,
    values,
    names: new Map(doc.objects.map((o) => [o.id, o.name])),
  };
  const redone = new Set<number>();
  for (const o of doc.objects) {
    if (problem !== undefined) {
      values.set(o.id, undef(problem));
      continue;
    }
    if (exprDepth(o.def) > MAX_EXPR_DEPTH) {
      values.set(
        o.id,
        undef(`${o.name} is nested more than ${String(MAX_EXPR_DEPTH)} levels deep`),
      );
      continue;
    }
    const old = prev?.values.get(o.id);
    const clean =
      old !== undefined &&
      !changed.has(o.id) &&
      refsOf(o.def).every((id) => values.has(id) && !redone.has(id));
    if (clean) {
      values.set(o.id, old);
      continue;
    }
    redone.add(o.id);
    values.set(o.id, evalExpr(o.def, env));
  }
  return { field: F, ctx, registry, values };
}

function evalExpr<T>(e: Expr, env: Env<T>): Value<T> {
  switch (e.kind) {
    case 'ref':
      return (
        env.values.get(e.id) ?? undef(`refers to #${String(e.id)}, which is not an earlier object`)
      );
    case 'lit': {
      const v = env.F.fromRational(e.value);
      return isInexact(v) ? v : numOf(v, e.value);
    }
    case 'str':
      return { kind: 'string', s: e.value };
    case 'call':
      return evalCall(e, env);
    default:
      return assertNever(e, 'expression');
  }
}

/** The values of `exprs`, or the first unavailable one ("A is undefined" for a named A). */
function evalAll<T>(exprs: readonly Expr[], env: Env<T>): Value<T>[] | Undefined | Inexact {
  const values = exprs.map((a) => evalExpr(a, env));
  for (const [i, a] of values.entries()) {
    if (!isUnavailable(a)) continue;
    const src = exprs[i];
    const name = src?.kind === 'ref' ? env.names.get(src.id) : undefined;
    return a.kind === 'undefined' && name !== undefined ? undef(`${name} is undefined`) : a;
  }
  return values;
}

/** The evaluated selectors of a call, or the first unavailable selector argument. */
function evalSelectors<T>(e: CallExpr, env: Env<T>): EvaluatedSelector<T>[] | Undefined | Inexact {
  const out: EvaluatedSelector<T>[] = [];
  const show = (x: Expr) => formatExpr(x, (id) => env.names.get(id));
  for (const selector of e.selectors) {
    const args = evalAll(selectorExprs(selector), env);
    if (!Array.isArray(args)) return args;
    out.push({ selector, args, text: formatSelector(selector, show) });
  }
  return out;
}

function evalCall<T>(e: CallExpr, env: Env<T>): Value<T> {
  if (e.tool === UNKNOWN && e.args.length === 0 && e.selectors.length === 0)
    return env.unknown ?? undef(UNKNOWN_OUTSIDE);
  if (e.tool === 'solve' && e.selectors.length === 0 && env.registry.get('solve') !== undefined)
    return evalSolve(e, env);
  const tool = env.registry.get(e.tool);
  if (tool === undefined) return undef(`unknown tool "${e.tool}"`);
  if (e.selectors.length > 0 && tool.candidates === undefined) {
    return undef(`${e.tool} takes no selectors`);
  }
  const args = evalAll(e.args, env);
  if (!Array.isArray(args)) return args;
  const r = env.registry.resolve(e.tool, args);
  if (!r.ok)
    return undef(
      bareIndexProblem(e, args, env.registry) ??
        atInfinity(e, args, env) ??
        conicArgument(e, args, env) ??
        r.reason,
    );
  const selectors = evalSelectors(e, env);
  if (!Array.isArray(selectors)) return selectors;
  const inputs = [...args, ...selectors.flatMap((s) => s.args)];
  if (!inputs.every((a) => inFloatRange(env.F, a, FLOAT_ARG_LIMIT))) {
    return inexact(`${e.tool}: an argument is too large for double-precision geometry`);
  }
  const out = r.tool.compute(env.F, args, env.ctx, selectors);
  return inFloatRange(env.F, out, Infinity)
    ? out
    : inexact(`${e.tool}: the result is beyond the double range`);
}

/**
 * solve(object, hint, lhs, rhs[, mode]) (ADR-0087): the object, hint and mode are evaluated
 * once; lhs and rhs at every trial point, with unknown() bound to it. Their arguments must
 * still match a signature (numbers), checked on the sides at the first trial point.
 */
function evalSolve<T>(e: CallExpr, env: Env<T>): Value<T> {
  const head = solveHead(e, env);
  if ('kind' in head) return head;
  return solveValues(env.F, head.args, env.ctx, head.residual);
}

/** The residual of lhs = rhs with unknown() bound to the trial point. */
function residualOf<T>(env: Env<T>, lhs: Expr, rhs: Expr): Residual<T> {
  return (X) => {
    const inner: Env<T> = { ...env, unknown: pointOf(X.x, X.y) };
    const [l, r] = [evalExpr(lhs, inner), evalExpr(rhs, inner)];
    if (l.kind === 'inexact' || l.kind === 'undefined') return l;
    if (r.kind === 'inexact' || r.kind === 'undefined') return r;
    if (l.kind !== 'number' || r.kind !== 'number')
      return undef('solve: the sides must be numbers');
    return { l: l.v, r: r.v };
  };
}

/** The checked arguments of solve (sides as at a probe point) and its residual. */
function solveHead<T>(
  e: CallExpr,
  env: Env<T>,
): { readonly args: Value<T>[]; readonly residual: Residual<T> } | Undefined | Inexact {
  const [on, hint, lhs, rhs, mode, ...more] = e.args;
  if (
    on === undefined ||
    hint === undefined ||
    lhs === undefined ||
    rhs === undefined ||
    more.length > 0
  )
    return undef('solve(object, hint, lhs, rhs) takes four or five arguments');
  const head = evalAll(mode === undefined ? [on, hint] : [on, hint, mode], env);
  if (!Array.isArray(head)) return head;
  const [carrier, h, m] = head;
  if (carrier === undefined || h === undefined) return undef('solve: missing arguments');
  const inner: Env<T> = { ...env, unknown: pointOf(env.F.zero, env.F.zero) };
  // The signature check, with the sides at a probe point (a side undefined there: a number).
  const probe = [lhs, rhs].map((x) => evalExpr(x, inner)).map((v) => (isUnavailable(v) ? h : v));
  const args = [carrier, h, ...probe, ...(m === undefined ? [] : [m])];
  const r = env.registry.resolve('solve', args);
  if (!r.ok) return undef(atInfinity(e, args, env) ?? conicArgument(e, args, env) ?? r.reason);
  return { args, residual: residualOf(env, lhs, rhs) };
}

/**
 * Every root's carrier parameter of a solve(…) call in the figure of `doc` (FloatField; the
 * call's hint is ignored), or why there are none to give, infinitely many or none (ADR-0087): the place
 * the language gives each solution when a such-that statement is read.
 */
export function solveParameters(
  doc: Document,
  registry: Registry,
  ctx: EvalContext,
  e: CallExpr,
): readonly number[] | { readonly why: string; readonly infinite: boolean } {
  const ev = evaluate(doc, registry, FloatField, ctx);
  const names = new Map(doc.objects.map((o) => [o.id, o.name]));
  const env: Env<number> = { F: FloatField, ctx, registry, values: ev.values, names };
  const head = solveHead(e, env);
  if ('kind' in head) return { why: head.reason, infinite: false };
  const [carrier, , , , m] = head.args;
  if (carrier?.kind !== 'line' && carrier?.kind !== 'circle')
    return { why: 'the object is not a line or circle', infinite: false };
  const found = solveRoots(
    FloatField,
    carrier,
    head.residual,
    m?.kind === 'number' && m.v === 1 ? 1 : 0,
    ctx,
  );
  if ('kind' in found) return { why: found.reason, infinite: false };
  if (typeof found.roots !== 'string') return found.roots;
  return {
    why: `infinitely many: every point of ${found.roots === 'stretch' ? 'a stretch of ' : ''}the ${found.what} satisfies the condition`,
    infinite: true,
  };
}

/**
 * E2 for ideal points (ADR-0040 decision 3): when no overload takes the arguments and one of
 * them is a point at infinity, the reason names it ("X is a point at infinity: midpoint does
 * not take one"), as its dependents read "X is undefined" when parallel lines had no meeting
 * point.
 */
function atInfinity<T>(e: CallExpr, args: readonly Value<T>[], env: Env<T>): string | undefined {
  const i = args.findIndex((a) => a.kind === 'ideal_point');
  const j = args.findIndex((a) => a.kind === 'ideal_line');
  if (i < 0 && j < 0) return undefined;
  const src = e.args[i < 0 ? j : i];
  const name = src?.kind === 'ref' ? env.names.get(src.id) : undefined;
  return i < 0
    ? `${name ?? 'an argument'} is the line at infinity: ${e.tool} does not take it`
    : `${name ?? 'an argument'} is a point at infinity: ${e.tool} does not take one`;
}

/**
 * E2 for conics (ADR-0042): when no overload takes the arguments and one of them is a conic, the
 * reason names it ("k is a conic: center does not take one"); a circle is never a conic, so a
 * tool written for circles does not silently read a conic as one.
 */
function conicArgument<T>(e: CallExpr, args: readonly Value<T>[], env: Env<T>): string | undefined {
  const i = args.findIndex((a) => a.kind === 'conic');
  if (i < 0) return undefined;
  const src = e.args[i];
  const name = src?.kind === 'ref' ? env.names.get(src.id) : undefined;
  return `${name ?? 'an argument'} is a conic: ${e.tool} does not take one`;
}

/**
 * Whether every number of a value is finite and below `limit` in magnitude (FloatField
 * only). A value of a kind outside the union (a future kind, E2) has no numbers the kernel
 * knows of; the tools reject it by capability.
 */
function inFloatRange<T>(F: Field<T>, v: Value<T>, limit: number): boolean {
  return (
    F.kind !== 'float' ||
    !isKnownKind(v) ||
    rangeNumbersOf(v).every((x) => {
      const n = F.toNumber(x);
      return Number.isFinite(n) && Math.abs(n) <= limit;
    })
  );
}

/**
 * The stored hint each solve(…) object of `doc` should carry now (ADR-0087): the carrier
 * parameter of its current value (FloatField `values` of the same document), for the objects
 * defined as solve(…) whose value is a point. The editor writes them during a drag, so each
 * solution's hint follows its root and names stay attached by continuity.
 */
export function solveHints(
  doc: Document,
  registry: Registry,
  ctx: EvalContext,
  values: ReadonlyMap<number, Value<number>>,
): ReadonlyMap<number, number> {
  const names = new Map(doc.objects.map((o) => [o.id, o.name]));
  const env: Env<number> = { F: FloatField, ctx, registry, values, names };
  const out = new Map<number, number>();
  for (const o of doc.objects) {
    const [on] = o.def.kind === 'call' && o.def.tool === 'solve' ? o.def.args : [];
    const v = values.get(o.id);
    if (on === undefined || v?.kind !== 'point') continue;
    const carrier = evalExpr(on, env);
    if (carrier.kind !== 'line' && carrier.kind !== 'circle') continue;
    const t = parameterOf(carrier, v);
    if (Number.isFinite(t)) out.set(o.id, t);
  }
  return out;
}
