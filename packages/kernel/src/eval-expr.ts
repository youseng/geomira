/**
 * Evaluating one expression against values already computed (evaluate.ts runs a whole
 * document). Total: every degenerate case is a Value.
 */
import { assertNever } from '@geomira/num/assert';
import { inexact, isInexact, type Field } from '@geomira/num/field';
import { FLOAT_ARG_LIMIT } from './limits';
import { neededSteps, stepId } from './command';
import { refsOf, selectorExprs, type CallExpr, type Expr } from './expr';
import type { Registry } from './registry-type';
import { bareIndexProblem } from './selector-check';
import { formatExpr, formatSelector, type EvaluatedSelector } from './selector';
import type { EvalContext, ToolSpec } from './tool';
import { OTHERWISE } from './tools/otherwise';
import {
  isKnownKind,
  isUnavailable,
  numOf,
  undef,
  type Inexact,
  type Undefined,
  type Value,
} from './value';
import { rangeNumbersOf } from './value-numbers';

/** An optional restriction on a completed tool call, including nested calls.
 * It can withhold a value, never replace it or change the selected branch. */
export type Accept<T> = (output: Value<T>, inputs: readonly Value<T>[]) => boolean;

export interface Env<T> {
  readonly accept?: Accept<T> | undefined;
  readonly F: Field<T>;
  readonly ctx: EvalContext;
  readonly registry: Registry;
  readonly values: ReadonlyMap<number, Value<T>>;
  readonly names: ReadonlyMap<number, string>;
}

export function evalExpr<T>(e: Expr, env: Env<T>): Value<T> {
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
  if (tool.command !== undefined) return commandCall(e, tool, env);
  if (e.tool === OTHERWISE) return fallback(e, env);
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
 * otherwise(x, y): x unless it is Undefined, else y (tools/otherwise.ts). Two defined values must
 * be a pair the tool takes; a point at infinity gives way to y.
 */
function fallback<T>(e: CallExpr, env: Env<T>): Value<T> {
  const [x, y, more] = e.args;
  if (x === undefined || y === undefined || more !== undefined)
    return undef(`${OTHERWISE} takes two objects`);
  const first = evalAll([x], env);
  if (!Array.isArray(first)) {
    if (first.kind === 'inexact') return first;
    const second = evalExpr(y, env);
    return second.kind === 'undefined' ? first : second;
  }
  const [a] = first;
  const b = evalExpr(y, env);
  if (a === undefined || isUnavailable(b)) return a ?? b;
  const r = env.registry.resolve(OTHERWISE, [a, b]);
  return r.ok
    ? r.tool.compute(env.F, [a, b], env.ctx)
    : undef(atInfinity(e, [a, b], env) ?? r.reason);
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
 * A command's step (ADR-0279): the steps it needs, each evaluated like an object of a figure in
 * which the inputs are the arguments. So a call has the value the written-out steps have
 * (command-expand.ts): an argument is checked by the steps that use it, and an unavailable one
 * matters only to them. The reason of an Undefined names the command and the first cause.
 */
function commandCall<T>(e: CallExpr, tool: ToolSpec, env: Env<T>): Value<T> {
  const c = tool.command;
  if (c === undefined || !tool.signatures.some((s) => s.params.length === e.args.length))
    return undef(`${e.tool} does not take ${String(e.args.length)} inputs`);
  const values = new Map<number, Value<T>>();
  const names = new Map<number, string>();
  const why = new Map<number, string>();
  c.def.inputs.forEach((input, i) => {
    const src = e.args[i] ?? input.value;
    const v = src === undefined ? undef(`${input.name} is missing`) : evalExpr(src, env);
    const name = src?.kind === 'ref' ? env.names.get(src.id) : undefined;
    values.set(i + 1, v);
    names.set(i + 1, input.name);
    if (v.kind === 'undefined')
      why.set(i + 1, name === undefined ? v.reason : `${name} is undefined`);
  });
  const local: Env<T> = { ...env, values, names };
  for (const j of neededSteps(c.def, c.step)) {
    const step = c.def.steps[j];
    if (step === undefined) continue;
    const v = evalExpr(step.def, local);
    const id = stepId(c.def, j);
    values.set(id, v);
    names.set(id, step.name);
    if (v.kind !== 'undefined') continue;
    const from = refsOf(step.def).find((r) => why.has(r));
    why.set(id, (from === undefined ? undefined : why.get(from)) ?? v.reason);
  }
  const target = stepId(c.def, c.step);
  const out = values.get(target) ?? undef('the step is missing');
  return out.kind === 'undefined' ? undef(`${c.def.name}: ${why.get(target) ?? out.reason}`) : out;
}
