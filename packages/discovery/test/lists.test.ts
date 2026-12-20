import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { screenFigure } from '@geomira/claims/screen';
import { evalClaim } from '@geomira/claims/eval-claim';
import { find, withFact } from '../src/find';
import { divideList } from '../src/consequences';
import { CONSTRUCTION_SHOWN } from '../src/types';
import { REGISTRY as registry, triangle } from './helpers';

it('every counted construction fact can be inspected once, past the first page', () => {
  const { doc } = triangle();
  const r = find({ kind: 'find', doc, seed: 1, budget: { n: 10, tests: 10 } }, { registry });
  if (r.kind !== 'found') throw new Error(r.kind);
  expect(r.construction.shown).toHaveLength(CONSTRUCTION_SHOWN);
  const all = [...r.construction.shown, ...(r.construction.remaining ?? [])];
  const keys = all.map((x) => x.key);
  expect(keys.length).toBeGreaterThan(200);
  expect(new Set(keys).size).toBe(keys.length);
  expect(keys.length).toBe(r.construction.count);
  const s = screenFigure(doc, registry, 1);
  if ('reason' in s) throw new Error(s.reason);
  const kinds = claimKindRegistry();
  for (const x of all) {
    const k = kinds.get(x.kind);
    if (!k) throw new Error(x.kind);
    if (x.expressions) {
      const w = withFact(doc, x);
      expect(evalClaim(w.doc, w.id, registry).value, x.key).toBe('true');
    } else expect(s.decide(k, x.args).kind, x.key).toBe('true');
  }
});

it('round trips an arbitrary length including a partial last batch', () => {
  for (const count of [0, 200, 201, 601]) {
    const facts = Array.from({ length: count }, (_, i) => ({
      kind: 'equal',
      key: String(i),
      args: [],
      objects: [],
    }));
    const list = divideList(facts);
    expect(list.count).toBe(count);
    expect([...list.shown, ...(list.remaining ?? [])]).toEqual(facts);
  }
});
