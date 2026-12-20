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
import { traceValue } from './trace-eval';
import { movedDriver } from './trace-driver';
import { exprDepth, FLOAT_ARG_LIMIT, MAX_EXPR_DEPTH } from './limits';
import type { Document } from './document';
import { refsOf, selectorExprs, type CallExpr, type Expr } from './expr';
import type { Registry } from './registry';
import { bareIndexProblem } from './selector-check';
import { formatExpr, formatSelector, type EvaluatedSelector } from './selector';
import type { EvalContext } from './tool';
import {
  isKnownKind,
  isUnavailable,
  numOf,
  undef,
  type Inexact,
  type Undefined,
  type Value,
} from './value';

export interface Evaluation<T> {
  readonly field: Field<T>;
  readonly ctx: EvalContext;
  readonly registry: Registry;
  /** Object id → value, for every object of the document. */
  readonly values: ReadonlyMap<number, Value<T>>;
}

/** An optional restriction on a completed tool call, including nested calls.
 * It can withhold a value, never replace it or change the selected branch. */
type Accept<T> = (output: Value<T>, inputs: readonly Value<T>[]) => boolean;

interface Env<T> {
  readonly accept?: Accept<T> | undefined;
  readonly F: Field<T>;
  readonly ctx: EvalContext;
  readonly registry: Registry;
  readonly values: ReadonlyMap<number, Value<T>>;
  readonly names: ReadonlyMap<number, string>;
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
 * different field, registry or scale falls back to a full evaluate. Providing the immutable
 * document that produced prev allows the driver-only trace optimisation (ADR-0100).
 */
export function evaluateFrom<T>(
  prev: Evaluation<T>,
  doc: Document,
  registry: Registry,
  F: Field<T>,
  ctx: EvalContext,
  changed: Iterable<number>,
  previousDoc?: Document,
): Evaluation<T> {
  const same = prev.field === F && prev.registry === registry && prev.ctx.scale === ctx.scale;
  return same
    ? run(doc, registry, F, ctx, prev, new Set(changed), previousDoc)
    : evaluate(doc, registry, F, ctx);
}

function run<T>(
  doc: Document,
  registry: Registry,
  F: Field<T>,
  ctx: EvalContext,
  prev: Evaluation<T> | undefined,
  changed: ReadonlySet<number>,
  previousDoc?: Document,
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
  let driver: number | false | undefined;
  for (const o of doc.objects) {
    if (problem !== undefined) {
      values.set(o.id, undef(problem));
      continue;
    }
    if (exprDepth(o.def) > MAX_EXPR_DEPTH) {
      // Its old value can no longer justify reusing any of its dependents.
      redone.add(o.id);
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
    if (previousDoc && prev && F.kind === 'float' && old?.kind === 'trace' && old.evaluations > 1) {
      driver ??= movedDriver(previousDoc, doc, changed) ?? false;
      if (driver !== false && reusable(o.def, driver, env, prev)) {
        values.set(o.id, old);
        continue;
      }
    }
    redone.add(o.id);
    values.set(o.id, definition(o.def, doc, env));
  }
  return { field: F, ctx, registry, values };
}

function traceable<T>(v: Value<T>): boolean {
  return (
    v.kind === 'point' ||
    v.kind === 'line' ||
    v.kind === 'ideal_point' ||
    v.kind === 'ideal_line' ||
    isUnavailable(v)
  );
}

/** During a sweep every sample substitutes its own driver position before recomputing
 * the target. Keep the previous path only if the driver's definition changed in position
 * alone and the fallback choice of point vs line in buildPlan cannot change. */
function reusable<T>(e: Expr, driver: number, env: Env<T>, prev: Evaluation<T>): boolean {
  if (
    e.kind !== 'call' ||
    e.tool !== 'trace' ||
    e.args[1]?.kind !== 'ref' ||
    e.args[1].id !== driver ||
    env.values.get(driver)?.kind !== 'point' ||
    prev.values.get(driver)?.kind !== 'point'
  )
    return false;
  const target = e.args[0];
  if (!target) return false;
  const current = evalExpr(target, env);
  const old = evalExpr(target, { ...env, values: prev.values });
  return traceable(current) && (current.kind === 'line') === (old.kind === 'line');
}

/** Only a complete, named trace can bind a driver. Reading its dependencies at one instant
 * would incorrectly discard every path whose target happens to be singular right now. */
function definition<T>(e: Expr, doc: Document, env: Env<T>): Value<T> {
  if (
    e.kind !== 'call' ||
    e.tool !== 'trace' ||
    e.selectors.length ||
    e.args[1]?.kind !== 'ref' ||
    !env.registry.get(e.tool)
  )
    return evalExpr(e, env);
  const args = e.args.map((a) => evalExpr(a, env));
  const target = args[0],
    driver = args[1],
    path = args[2];
  if (
    !target ||
    args.length > 3 ||
    !driver ||
    (driver.kind !== 'point' && !isUnavailable(driver)) ||
    (path && path.kind !== 'line' && path.kind !== 'circle' && path.kind !== 'conic') ||
    !traceable(target)
  )
    return evalExpr(e, env);
  const result = traceValue(e, {
    doc,
    field: env.F,
    ctx: env.ctx,
    values: env.values,
    read: (expr, values) => evalExpr(expr, { ...env, values }),
  });
  // A valid numerical sweep can cross infinity. When there is no such sweep, keep
  // the ordinary E2 diagnostic, including the name of the offending ideal object.
  return result.kind === 'undefined' &&
    (target.kind === 'ideal_point' || target.kind === 'ideal_line')
    ? evalExpr(e, env)
    : result;
}

/** Evaluate an inline expression against values already computed for the current figure. */
export function expressionValue<T>(
  expr: Expr,
  evaluation: Evaluation<T>,
  accept?: Accept<T>,
): Value<T> {
  if (exprDepth(expr) > MAX_EXPR_DEPTH) return undef('expression is nested too deeply');
  return evalExpr(expr, { ...evaluation, F: evaluation.field, names: new Map(), accept });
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
function evalAll<T>(
  exprs: readonly Expr[],
  env: Env<T>,
  preserveReason = false,
): Value<T>[] | Undefined | Inexact {
  const values = exprs.map((a) => evalExpr(a, env));
  for (const [i, a] of values.entries()) {
    if (!isUnavailable(a)) continue;
    const src = exprs[i];
    const name = src?.kind === 'ref' ? env.names.get(src.id) : undefined;
    return a.kind === 'undefined' && name !== undefined && !preserveReason
      ? undef(`${name} is undefined`)
      : a;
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
  const tool = env.registry.get(e.tool);
  if (tool === undefined) return undef(`unknown tool "${e.tool}"`);
  if (e.selectors.length > 0 && tool.candidates === undefined) {
    return undef(`${e.tool} takes no selectors`);
  }
  const args = evalAll(e.args, env, e.tool === 'condition_member');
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
  if (e.tool === 'trace' && refsOf(e).length)
    return undef('Define the trace as a separate object, with a named moving point.');
  const inputs = [...args, ...selectors.flatMap((s) => s.args)];
  if (!inputs.every((a) => inFloatRange(env.F, a, FLOAT_ARG_LIMIT))) {
    return inexact(`${e.tool}: an argument is too large for double-precision geometry`);
  }
  const out = r.tool.compute(env.F, args, env.ctx, selectors);
  if (!isUnavailable(out) && env.accept?.(out, inputs) === false)
    return inexact(`${e.tool}: result outside the requested resolution`);
  return inFloatRange(env.F, out, Infinity)
    ? out
    : inexact(`${e.tool}: the result is beyond the double range`);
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
