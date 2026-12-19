/** ADR-0170. Cancellation between links and between displayed prefixes. */
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { expect, it, vi } from 'vitest';
import { Figure, n, REGISTRY as registry } from '../../claims/test/helpers/build';
import { knowledgeSteps } from '../src/derive';
import { explain } from '../src/explain';
import { rankFacts } from '../src/rank';
import { drain } from '../src/ticking';
import type { FoundFact } from '../src/types';
import { statement } from './configuration-library-helpers';

const kinds = claimKindRegistry();
function chain() {
  const f = new Figure().point('O', 0, 0).point('X', 5, 0).def('w', 'circle', 'O', 'X');
  const links = Array.from({ length: 12 }, (_, i) => {
    const name = 'A_' + String(i);
    f.def(name, 'on', 'w', n(i + 1), n(2));
    return statement(f, ['length', 'O', 'X', 'O', name, 1]);
  });
  const first = links[0];
  if (!first) throw Error('no link');
  const id = { ...first, exact: true, verdict: {} as FoundFact['verdict'], rungs: 'exact over Q' };
  const group = { ...id, key: 'radii', chain: links };
  const env = { doc: f.doc, registry, kinds, order: new Map(), values: new Map() };
  const k = drain(knowledgeSteps(f.doc, registry, kinds));
  return { env, k, group, id };
}

it('returns control during a single class and stops without finishing its remaining lookups', () => {
  const { env, k, group } = chain();
  const read = vi.spyOn(k.closure, 'admits');
  let stopped = false;
  const g = rankFacts([group], env, k, () => stopped);
  expect(g.next().done).toBe(false);
  const count = read.mock.calls.length;
  expect(count).toBeGreaterThan(0);
  expect(count).toBeLessThan(group.chain.length);
  stopped = true;
  const last = g.next();
  expect(last.done).toBe(true);
  expect(read.mock.calls.length).toBe(count);
  if (!last.done) throw Error('ranking continued');
  expect(last.value.snapshots.list).toHaveLength(1);
  expect(last.value.shown.map((x) => x.key)).toEqual([group.key]);
});

it('finishes with the same cheapest explanation for the full class and for a long prefix', () => {
  const { env, k, group, id } = chain();
  const done = drain(rankFacts([group], env, k));
  expect(done.hidden[0]?.derivation).toEqual(explain(k, group));
  const extra = [];
  let prev = k;
  for (const f of group.chain.slice(1)) {
    extra.push(f);
    prev = drain(knowledgeSteps(env.doc, registry, kinds, { extra: [...extra], previous: prev }));
  }
  const g = rankFacts([id], env, prev);
  let r = g.next(),
    n = 0;
  while (!r.done) {
    n++;
    r = g.next();
  }
  expect(n).toBeGreaterThan(2);
  expect(r.value.hidden[0]?.derivation).toEqual(explain(prev, id));
});
