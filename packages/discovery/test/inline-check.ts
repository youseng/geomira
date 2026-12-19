import { expect } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { type Figure, type Arg } from '../../claims/test/helpers/build';
import { asFact, withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { explain } from '../src/explain';
import { ProbePool } from '../src/probe-pool';
import { drain } from '../src/ticking';
import { REGISTRY as registry } from './helpers';
const kinds = claimKindRegistry();
export function ask(f: Figure, kind: string, ...terms: Arg[]) {
  const pool = new ProbePool(f.doc, registry);
  const spec = kinds.get(kind);
  if (!spec) throw new Error(kind);
  const args = terms.map((t) => {
    const x = f.expr(t);
    return { id: x.kind === 'ref' ? x.id : pool.add(x) };
  });
  const fact = asFact(pool.candidate(spec, args));
  const k = drain(knowledgeSteps(pool.document(), registry, kinds));
  const w = withFact(f.doc, fact);
  const d = explain(k, fact, new Map([[fact.key, args]]));
  if (d) {
    expect(evalClaim(w.doc, w.id, registry), fact.key).toEqual({
      value: 'true',
      rung: 'exact over Q',
    });
    expect(d.parents).toEqual([]);
    const outputs = new Set<string>();
    for (const step of d.steps) {
      for (const input of step.inputs) expect(outputs.has(input), input).toBe(true);
      outputs.add(step.output);
    }
    expect(d.steps.at(-1)?.output).toBe(fact.key);
  }
  return d;
}
