/** ADR-0112. The checks below use the claim engine, independently of the length algebra. */
import { webcrypto } from 'node:crypto';
import { expect } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { testClaim } from '@geomira/claims/job';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { cryptoSource } from '@geomira/num/rng';
import { q, REGISTRY, type Figure } from '../../claims/test/helpers/build';
import type { FactData } from '../src/closure';
import { withFact } from '../src/confirm';
import { knowledgeSteps, type Knowledge } from '../src/derive';
import { givenKey } from '../src/provenance';
import { drain } from '../src/ticking';
import type { Derivation } from '../src/types';
import { show } from './helpers';

export const KINDS = claimKindRegistry();

export function read(f: Figure, extra: FactData[] = [], previous?: Knowledge): Knowledge {
  return drain(
    knowledgeSteps(f.doc, REGISTRY, KINDS, {
      extra,
      ...(previous ? { previous } : {}),
    }),
  );
}

export function fact(f: Figure, kind: string, names: string, value?: number | string): FactData {
  const args = names.split(' ').map((name) => ({ id: f.id(name) }));
  if (value === undefined) return { kind, args };
  const factor = { lit: q(value) };
  return { kind, args: kind === 'dangle' ? [factor, ...args] : [...args, factor] };
}

export function trace(k: Knowledge, item: FactData): Derivation {
  const d = k.explain(item);
  if (!d) throw new Error('No trace for ' + givenKey(KINDS, item));
  expect(k.derives(item)).toBeDefined();
  expect(d.rule).toBe('ratio');
  expect(d.steps.at(-1)?.output).toBe(givenKey(KINDS, item));
  expect(d.cost).toBeGreaterThan(0);
  expect(Number.isSafeInteger(d.cost)).toBe(true);
  return d;
}

export function excluded(k: Knowledge, item: FactData): void {
  const why = givenKey(KINDS, item);
  expect(k.explain(item), why).toBeUndefined();
  expect(k.explainCurrent(item), why).toBeUndefined();
  expect(k.derives(item), why).toBeUndefined();
}

export function checked(f: Figure, item: FactData) {
  const { doc, id } = withFact(f.doc, item);
  return evalClaim(doc, id, REGISTRY);
}

/** Check the actual condition, both exactly over Q when supported and on fresh local draws. */
export function audit(
  f: Figure,
  item: FactData,
  rung: 'exact mod p' | 'numeric' | 'exact over Q' = 'exact mod p',
): void {
  const { doc, id } = withFact(f.doc, item);
  const why = show(doc, item);
  const current = evalClaim(doc, id, REGISTRY);
  expect(current.value, why).toBe('true');
  if (rung !== 'numeric') expect(current).toMatchObject({ rung: 'exact over Q' });
  const result = testClaim(
    { kind: 'testClaim', regime: 'local', seed: 112, doc, claim: id, n: 4 },
    {
      registry: REGISTRY,
      entropy: cryptoSource((b) => webcrypto.getRandomValues(b)),
      ...(rung === 'exact mod p' ? { budgetBits: 1 } : {}),
    },
  );
  if (result.kind !== 'verdict') throw new Error(why);
  expect(result.verdict.kind, why).toBe('holds');
  expect(Object.keys(result.verdict.rungs), why).toEqual([rung]);
}

/** Every one-point substitution that actually fails must stay outside the closure. */
export function mutants(f: Figure, k: Knowledge, item: FactData): void {
  let n = 0;
  for (const [i, arg] of item.args.entries()) {
    if (!('id' in arg)) continue;
    for (const { id } of f.doc.objects) {
      const other = { kind: item.kind, args: item.args.map((p, j) => (j === i ? { id } : p)) };
      if (checked(f, other).value !== 'false') continue;
      excluded(k, other);
      n++;
    }
  }
  expect(n).toBeGreaterThan(0);
}
