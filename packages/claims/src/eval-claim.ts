/**
 * evalClaim (SPEC §10.2): the three-valued value of a claim in the CURRENT figure, for
 * live badges. It never runs a sampler: the exact rung over Q when it applies (the
 * document's literals are exact), otherwise the numeric rung with the noise floor (whose
 * three perturbations come from a seeded stream, so the badge is deterministic). The
 * mod-p rung needs random values and so does not apply to one given figure. A claim on
 * Undefined objects, or whose NDG data fails, is undefined, never true or false.
 */
import { assertNever } from '@geomira/num/assert';
import { createRng, type Seed } from '@geomira/num/rng';
import { expandDocument } from '@geomira/kernel/command-expand';
import type { Document } from '@geomira/kernel/document';
import type { Registry } from '@geomira/kernel/registry';
import { EXACT_BUDGET_BITS } from './constants';
import type { ClaimKinds } from './kind-registry';
import { CURRENT_FIGURE_SEED } from './current';
import { evalContextFor } from '@geomira/kernel/context';
import { writeFree, type Assignment } from './free';
import { chartValues, prepare, type Prepared } from './prepare';
import { closureOf } from './probes';
import { decideSample, type RungName, type SampleOutcome } from './rungs';

export type ClaimValue =
  | { readonly value: 'true' | 'false'; readonly rung: RungName }
  | {
      readonly value: 'undefined';
      /** degenerate, undefined objects, ambiguous, ill-conditioned or an invalid claim. */
      readonly status: 'degenerate' | 'undefined' | 'ambiguous' | 'ill-conditioned' | 'invalid';
      readonly reason: string;
    };

export interface EvalOptions {
  /** The seed of the noise-floor perturbations (default CURRENT_FIGURE_SEED). */
  readonly seed?: Seed;
  /** The exact rung's size budget in bits (default EXACT_BUDGET_BITS). */
  readonly budgetBits?: number;
  /** The claim kinds (default: v1's; ADR-0035). */
  readonly kinds?: ClaimKinds;
}

/** A sample outcome as a claim value (hypothesis rejections cannot occur here). */
export function valueOf(o: SampleOutcome): ClaimValue {
  switch (o.kind) {
    case 'true':
    case 'false':
      return { value: o.kind, rung: o.rung };
    case 'rejected':
      return { value: 'undefined', status: 'undefined', reason: o.reason };
    case 'degenerate':
    case 'undefined':
    case 'ambiguous':
    case 'ill-conditioned':
    case 'invalid':
      return { value: 'undefined', status: o.kind, reason: o.reason };
    default:
      return assertNever(o, 'sample outcome');
  }
}

/** The value of claim `claimId` in the current figure of `doc`. */
export function evalClaim(
  doc: Document,
  claimId: number,
  registry: Registry,
  options: EvalOptions = {},
): ClaimValue {
  const p = prepare(doc, claimId, registry, options.kinds);
  if (!p.ok) return { value: 'undefined', status: 'invalid', reason: p.reason };
  return current(p.prepared, options);
}

function current(prep: Prepared, options: EvalOptions): ClaimValue {
  const outcome = decideSample(prep, prep.doc, {
    budgetBits: options.budgetBits ?? EXACT_BUDGET_BITS,
    rng: createRng(options.seed ?? CURRENT_FIGURE_SEED),
    hypotheses: false,
  });
  return valueOf(outcome);
}

/**
 * Repeated current-figure checks on the same construction (ADR-0143). Only
 * root literal edits preserve every site and chart probe expression verbatim.
 * Rebuild for other edits and for changes in the set of active gliders.
 * Each call starts from the original coordinates and a fresh noise stream.
 */
export function evalAtMoves(
  written: Document,
  claimId: number,
  registry: Registry,
  options: EvalOptions = {},
): (moves: readonly Assignment[]) => ClaimValue {
  const { doc } = expandDocument(written, registry);
  const p = prepare(doc, claimId, registry, options.kinds);
  const fresh = (moves: readonly Assignment[]) =>
    evalClaim(writeFree(doc, moves), claimId, registry, options);
  if (!p.ok) return fresh;
  const prep = p.prepared;
  const roots = new Map(prep.free.filter((x) => !x.path.length).map((x) => [x.id, x]));
  const probes = prep.doc.objects.slice(doc.objects.length);
  const charts = prep.gliderProbes;
  const keep = charts.length
    ? closureOf(
        prep.doc,
        charts.map((x) => x.probe),
      )
    : undefined;
  return (moves) => {
    for (const { input } of moves) {
      const original = roots.get(input.id);
      if (!original || input.path.length || input.slots.some((x, i) => original.slots[i] !== x))
        return fresh(moves);
    }
    const placed = writeFree(doc, moves);
    const c = evalContextFor(placed);
    if (!c.ok) return { value: 'undefined', status: 'invalid', reason: c.reason };
    const moved = { ...prep.doc, objects: [...placed.objects, ...probes] };
    const gliderObjects = charts.length
      ? chartValues(moved, registry, c.ctx, charts, keep)
      : prep.gliderObjects;
    for (const { key } of charts) {
      if (gliderObjects.get(key)?.kind !== prep.gliderObjects.get(key)?.kind) return fresh(moves);
    }
    return current({ ...prep, doc: moved, baseCtx: c.ctx, gliderObjects }, options);
  };
}
