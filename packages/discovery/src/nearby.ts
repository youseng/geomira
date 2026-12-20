/** Shared local screens are a rejection filter. The ordinary local job still confirms each result. */
import { hypothesesInFigure } from '@geomira/claims/figure-hypotheses';
import { contactChallenges } from './contact-challenges';
import { precisionSteps, type GuardedScreen } from './precision';
import { screenSteps, type Screen } from '@geomira/claims/screen';
import type { Document } from '@geomira/kernel/document';
import type { Registry } from '@geomira/kernel/registry';
import { deriveSeed, type Seed } from '@geomira/num/rng';

/**
 * Three nearby drawings. Skip rejected hypotheses and nondecisions. Use the same local
 * draws for every candidate, including temporary objects. Neither terminal outcome of
 * a screening decision alone is enough to make a finding.
 */
const NEARBY = 3;

export function* nearbySteps(
  doc: Document,
  registry: Registry,
  seed: Seed,
): Generator<undefined, GuardedScreen | { readonly reason: string }, unknown> {
  const base = yield* screenSteps(doc, registry, seed);
  if ('reason' in base) return base;
  const precision = yield* precisionSteps(doc, registry, base.ctx);
  const other: { s: Screen; p: typeof precision }[] = [];
  for (let i = 0; i < NEARBY; i++) {
    yield undefined;
    const draw = deriveSeed(seed, i + 1);
    const d = base.localSample(draw);
    if (d === undefined) break;
    if (d.assumptions.length && hypothesesInFigure(d, registry).some((h) => h.status !== 'holds'))
      continue;
    const s = yield* screenSteps(d, registry, deriveSeed(draw, 1));
    if (!('reason' in s)) {
      other.push({ s, p: yield* precisionSteps(d, registry, s.ctx) });
    }
  }
  return {
    ...base,
    contacts: contactChallenges(doc, registry, base),
    precision,
    decide(kind, args) {
      const original = base.decide(kind, args);
      if (original.kind !== 'true') return original;
      for (const { s, p } of other) {
        const trial = s.decide(kind, args);
        if (trial.kind === 'false' || (trial.kind === 'true' && p.rejection(kind, args)))
          return { kind: 'ambiguous', reason: 'changes under a nearby motion' };
      }
      const reason = precision.rejection(kind, args);
      if (reason) return { kind: 'ambiguous', reason };
      return original;
    },
  };
}
