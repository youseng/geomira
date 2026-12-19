/** A second reading of the accepted audit draws. No changes to selection,
 * the exact/numeric decisions, or the frozen retrieval metrics. */
import { claimKindRegistry } from '../../packages/claims/src/kind-registry';
import { precisionSteps } from '../../packages/discovery/src/precision';
import { drain } from '../../packages/discovery/src/ticking';
import { claimArgsOf, type Fact } from '../../packages/discovery/src/types';
import { evalContextFor } from '../../packages/kernel/src/context';
import type { Document } from '../../packages/kernel/src/document';
import type { Registry } from '../../packages/kernel/src/registry';
import { audit } from '../discovery-benchmark/audit';

export function emptyTally() {
  return { consistent: 0, unavailable: 0, undefined: 0, excluded: 0 };
}

export type Tally = ReturnType<typeof emptyTally>;

export function combine(tallies: readonly Tally[]) {
  const sum = emptyTally();
  for (const t of tallies) {
    sum.consistent += t.consistent;
    sum.unavailable += t.unavailable;
    sum.undefined += t.undefined;
    sum.excluded += t.excluded;
  }
  return sum;
}

export function inspectLink(doc: Document, registry: Registry, f: Fact, index: number) {
  const tally = emptyTally();
  const kind = claimKindRegistry().get(f.kind);
  if (!kind) throw new Error('Unknown claim kind ' + f.kind);
  const args = claimArgsOf(f);
  const failure = audit(doc, registry, f, index, (drawing) => {
    const c = evalContextFor(drawing);
    if (!c.ok) throw new Error(c.reason);
    const p = drain(precisionSteps(drawing, registry, c.ctx));
    tally[p.test(kind, args)]++;
  });
  return { failure, tally };
}
