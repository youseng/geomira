/** Independent checks for the discovery benchmark. Never trust the finder's verdict or sample. */
import { EXACT_BUDGET_BITS, RETRY_FACTOR } from '../../packages/claims/src/constants';
import { prepare } from '../../packages/claims/src/prepare';
import { decideSample } from '../../packages/claims/src/rungs';
import { drawSample } from '../../packages/claims/src/sampler';
import { withFact } from '../../packages/discovery/src/confirm';
import type { Fact } from '../../packages/discovery/src/types';
import type { Document } from '../../packages/kernel/src/document';
import type { Registry } from '../../packages/kernel/src/registry';
import { createRng, cryptoSource, deriveSeed } from '../../packages/num/src/rng';

const DRAWS = 50;
const AUDIT_SEED = 65273;

export function audit(
  doc: Document,
  registry: Registry,
  fact: Fact,
  index: number,
  // Optional observer for the separate solution review. It never decides a draw.
  observe?: (drawing: Document) => void,
): string | undefined {
  const w = withFact(doc, fact);
  const prep = prepare(w.doc, w.id, registry);
  if (!prep.ok) return prep.reason;
  const p = prep.prepared;
  const seed = deriveSeed(AUDIT_SEED, index);
  const current = decideSample(p, p.doc, {
    hypotheses: false,
    budgetBits: EXACT_BUDGET_BITS,
    rng: createRng(seed),
  });
  if (current.kind !== 'true') return `current ${current.kind}`;
  observe?.(p.doc);
  const entropy = cryptoSource((a) => crypto.getRandomValues(a));
  let valid = 0;
  for (let i = 1; i <= DRAWS * RETRY_FACTOR; i++) {
    const draw = deriveSeed(seed, i);
    const sample = drawSample(p, 'local', draw, false);
    const r = decideSample(p, sample, {
      hypotheses: true,
      rng: createRng(deriveSeed(draw, 1)),
      budgetBits: EXACT_BUDGET_BITS,
      entropy,
    });
    if (r.kind === 'false') return `false on draw ${String(i)} (${r.rung})`;
    if (r.kind === 'true') {
      observe?.(sample);
      if (++valid === DRAWS) return undefined;
    }
  }
  return `only ${String(valid)} decisions`;
}
