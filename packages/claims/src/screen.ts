/**
 * The finder's screen (ADR-0035 decision 5): the CURRENT figure and its FLOOR_SAMPLES
 * perturbations are evaluated once, and then any number of candidate claims about the figure's
 * objects are decided by the numeric rung on those value maps: NDG first (degenerate or
 * ambiguous: never true or false), then the noise floor of SPEC §3.1 and, for incidence and
 * tangency, the kernel's banded gap; a small figure is judged at size 1 (ADR-0027). It is the
 * numeric rung of rungs.ts without evaluating the figure per candidate, sharing its code
 * (perturb.ts, decide.ts). Where the nominal perturbation rounds away, only a bounded exact
 * check can decide the candidate. A screen never confirms a fact: the finder runs the LOCAL test on
 * the candidates the screen calls true.
 */
import { isInexact, type Field } from '@geomira/num/field';
import { FloatField } from '@geomira/num/float-field';
import type { Rational } from '@geomira/num/rational';
import { createRng, type Seed } from '@geomira/num/rng';
import { FLOOR_SAMPLES } from '@geomira/num/tolerance';
import { evalContextFor } from '@geomira/kernel/context';
import type { Document } from '@geomira/kernel/document';
import { evaluate } from '@geomira/kernel/evaluate';
import { refsOf } from '@geomira/kernel/expr';
import type { Registry } from '@geomira/kernel/registry';
import type { EvalContext } from '@geomira/kernel/tool';
import { numOf, undef, type Undefined, type Value } from '@geomira/kernel/value';
import { budgetField } from './budget';
import { EXACT_BUDGET_BITS } from './constants';
import { exactDecide, floatDecide, floatNdg, type Decision } from './decide';
import { lostResolution, unresolved } from './coordinate-resolution';
import { findFree, type FreeInput } from './free';
import { argMismatch, paramAt, type ClaimKindSpec } from './kind';
import { judgingFactor, perturbFree, scaledArgs } from './perturb';
import { freeKey, gliderExprs } from './prepare';
import { addProbes } from './probes';
import { drawSample } from './sampler';
import { samplingProblem } from './sampling-domain';

/** A candidate's argument: an object of the figure, or an exact literal. */
export type ScreenArg = { readonly id: number } | { readonly lit: Rational };

/** A decision for screening a candidate in the current drawing. */
export type ScreenDecision = Decision | { readonly kind: 'undefined'; readonly reason: string };

export interface Screen {
  readonly seed: Seed;
  readonly ctx: EvalContext;
  /** The float values of the figure's objects (probes excluded from use, not from the map). */
  readonly values: ReadonlyMap<number, Value<number>>;
  /** The figure's free inputs (findFree), in construction order. */
  readonly free: readonly FreeInput[];
  /** Evaluated carrier for a free glider's local parameter scale. */
  glider(input: FreeInput): Value<number> | undefined;
  /** A nearby drawing for screening. An invalid sampling domain yields no sample. */
  localSample(seed: Seed): Document | undefined;
  /** Uses the numeric rung where the perturbation is resolvable. */
  decide(kind: ClaimKindSpec, args: readonly ScreenArg[]): ScreenDecision;
  /** Dimensionless residual on the same normalized scale as the numeric rung. */
  residual(kind: ClaimKindSpec, args: readonly Value<number>[]): number;
  /** The arguments' values in the current figure, or why they are not all available. */
  argValues(kind: ClaimKindSpec, args: readonly ScreenArg[]): Value<number>[] | Undefined;
}

function valuesOf<T>(
  kind: ClaimKindSpec,
  args: readonly ScreenArg[],
  values: ReadonlyMap<number, Value<T>>,
  field: Field<T>,
): Value<T>[] | Undefined {
  const out: Value<T>[] = [];
  for (const [i, a] of args.entries()) {
    let v: Value<T>;
    if ('lit' in a) {
      const x = field.fromRational(a.lit);
      v = isInexact(x) ? undef('a literal beyond the double range') : numOf(x, a.lit);
    } else v = values.get(a.id) ?? undef(`object #${String(a.id)} is missing`);
    if (v.kind === 'undefined') return v;
    if (v.kind === 'inexact') return undef(v.reason);
    const p = paramAt(kind, i);
    const bad = argMismatch(kind, v, p, i, `#${String(i + 1)}`);
    if (bad !== undefined)
      return undef(
        bad.invalid
          ? `invalid claim: ${kind.name} needs ${p ?? 'nothing'} as argument ${String(i + 1)}`
          : bad.reason,
      );
    out.push(v);
  }
  return out;
}

/**
 * The screen of `doc` with the perturbations drawn from `seed`, or the reason the figure has
 * no evaluation context (a coordinate beyond the double range).
 */
export function screenFigure(
  doc: Document,
  registry: Registry,
  seed: Seed,
): Screen | { readonly reason: string } {
  const g = screenSteps(doc, registry, seed);
  for (;;) {
    const r = g.next();
    if (r.done === true) return r.value;
  }
}

/**
 * screenFigure in bounded steps: it yields after each evaluation (the figure's, then each
 * perturbation's), so a job on a large figure keeps its steps short (SPEC §16).
 */
export function* screenSteps(
  doc: Document,
  registry: Registry,
  seed: Seed,
): Generator<undefined, Screen | { readonly reason: string }, unknown> {
  const c = evalContextFor(doc);
  if (!c.ok) return { reason: c.reason };
  const ctx = c.ctx;
  const gl = gliderExprs(doc);
  const probed = addProbes(
    doc,
    gl.map((g) => g.expr),
  );
  const base = evaluate(probed.doc, registry, FloatField, ctx).values;
  const gliderValue = new Map<string, Value<number>>();
  gl.forEach((g, i) => {
    const v = base.get(probed.ids[i] ?? -1);
    if (v !== undefined) gliderValue.set(g.key, v);
  });
  const free = findFree(doc, (id, path) => {
    const v = gliderValue.get(freeKey(id, path));
    return v?.kind === 'line' || v?.kind === 'circle' ? v.kind : undefined;
  });
  const k = judgingFactor(doc, ctx);
  const limited = limitedObjects(doc, base, ctx.scale / k);
  const rng = createRng(seed);
  const glider = (input: FreeInput) => gliderValue.get(freeKey(input.id, input.path));
  yield undefined;
  const exact = limited.size ? exactFallback(doc, registry, ctx) : undefined;
  if (exact) yield undefined;
  const perturbedValues: ReadonlyMap<number, Value<number>>[] = [];
  for (let i = 0; i < FLOOR_SAMPLES; i++) {
    const p = perturbFree(free, glider, doc, rng, ctx.scale / k);
    perturbedValues.push(evaluate(p, registry, FloatField, ctx).values);
    yield undefined;
  }
  const decide = (kind: ClaimKindSpec, args: readonly ScreenArg[]): ScreenDecision => {
    const a = valuesOf(kind, args, base, FloatField);
    if (!Array.isArray(a)) return failedInput(a.reason);
    const ndg = floatNdg(kind, a, ctx);
    if (ndg !== undefined) return ndg;
    if (exact && args.some((arg) => 'id' in arg && limited.has(arg.id))) return exact(kind, args);
    const others = perturbedValues.map((vs) => {
      const p = valuesOf(kind, args, vs, FloatField);
      return Array.isArray(p) ? scaledArgs(p, k) : p;
    });
    return floatDecide(kind, { args: scaledArgs(a, k), perturbed: others }, ctx);
  };
  return {
    seed,
    ctx,
    values: base,
    free,
    decide,
    glider,
    localSample: (draw) => localDraw(doc, free, ctx, gliderValue, draw),
    residual: (kind, args) => kind.residual(scaledArgs(args, k), ctx),
    argValues: (kind, args) => valuesOf(kind, args, base, FloatField),
  };
}

function failedInput(reason: string): ScreenDecision {
  return reason.startsWith('invalid claim')
    ? { kind: 'invalid', reason }
    : { kind: 'undefined', reason };
}

/** Propagate lost resolution once in construction order, before screening any candidates. */
function limitedObjects(doc: Document, base: ReadonlyMap<number, Value<number>>, size: number) {
  const bad = new Set<number>();
  for (const [id, v] of base) if (lostResolution(v, size)) bad.add(id);
  if (bad.size) {
    for (const o of doc.objects) if (refsOf(o.def).some((id) => bad.has(id))) bad.add(o.id);
  }
  return bad;
}

/** The figure is evaluated over Q once. Give each candidate its own algebra budget so
 * exceeding it for one claim cannot affect the next. Unresolved radicals still abstain. */
function exactFallback(doc: Document, registry: Registry, ctx: EvalContext) {
  const construction = budgetField(EXACT_BUDGET_BITS);
  const { values } = evaluate(doc, registry, construction.field, ctx);
  return (kind: ClaimKindSpec, args: readonly ScreenArg[]): Decision => {
    if (construction.exceeded()) return unresolved();
    const b = budgetField(EXACT_BUDGET_BITS);
    const inputs = valuesOf(kind, args, values, b.field);
    if (!Array.isArray(inputs)) return unresolved();
    const d = exactDecide(b.field, kind, inputs, ctx);
    return isInexact(d) || b.exceeded() ? unresolved() : d;
  };
}

/** Noise alone respects every claim's frame. Invalid sampling domains supply no evidence. */
function localDraw(
  doc: Document,
  free: readonly FreeInput[],
  baseCtx: EvalContext,
  gliderObjects: ReadonlyMap<string, Value<number>>,
  draw: Seed,
): Document | undefined {
  if (samplingProblem(doc, free) !== undefined) return undefined;
  return drawSample(
    { doc, free, ordered: [], baseCtx, gliderObjects, frame: { similarity: false, mirror: false } },
    'local',
    draw,
    false,
  );
}
