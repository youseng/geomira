/** ADR-0175. A supplied premise is a leaf. Restricting a group keeps its carrier. */
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { expect, it, vi } from 'vitest';
import { c, Figure, n, REGISTRY as registry } from '../../claims/test/helpers/build';
import { makeCandidate } from '../src/candidates';
import { asFact, withFact } from '../src/confirm';
import { listHidden } from '../src/consequences';
import { knowledgeSteps } from '../src/derive';
import { explain, LONG_DERIVATION_COST } from '../src/explain';
import { ProbePool } from '../src/probe-pool';
import { rankFacts } from '../src/rank';
import { drain } from '../src/ticking';
import type { Derivation } from '../src/types';
import { statement } from './configuration-library-helpers';

const kinds = claimKindRegistry();

function replay(d: Derivation | undefined, target: string) {
  if (!d) throw Error('missing explanation');
  const supplied = new Set(d.parents);
  for (const s of d.steps) {
    for (const k of s.inputs) expect(supplied.has(k), k).toBe(true);
    expect(supplied.has(s.output), s.output).toBe(false);
    supplied.add(s.output);
  }
  expect(d.steps.at(-1)?.output).toBe(target);
}

it('uses an earlier equality without deriving that same displayed premise again', () => {
  const rng = createRng(17501);
  for (let i = 0; i < 30; i++) {
    const w = 1 + rng.nextInt(15),
      h = 1 + rng.nextInt(20);
    const f = new Figure().point('O', 0, h).point('Z', 0, -2).point('X', -w, 0).point('Y', w, 0);
    const a = statement(f, ['length', 'O', 'X', 'O', 'Y', 1]);
    const b = statement(f, ['length', 'Z', 'X', 'Z', 'Y', 1]);
    const pool = new ProbePool(f.doc, registry);
    const bisector = pool.add(f.expr(c('bisector', 'X', 'O', 'Y')));
    const args = [{ id: f.id('Z') }, { id: bisector }];
    const kind = kinds.get('on');
    if (!kind) throw Error('on');
    const goal = asFact(pool.candidate(kind, args));
    const k = drain(knowledgeSteps(pool.document(), registry, kinds, { extra: [a, b] }));
    const d = explain(k, goal, new Map([[goal.key, args]]));
    for (const v of [a, b, goal]) {
      const input = withFact(f.doc, v);
      expect(evalClaim(input.doc, input.id, registry).value).toBe('true');
    }
    expect(new Set(d?.parents)).toEqual(new Set([a.key, b.key]));
    replay(d, goal.key);
  }
});

function group(size: number) {
  const f = new Figure().point('O', 0, 0).point('A', size, 0).def('w', 'circle', 'O', 'A');
  for (const [i, x] of ['B', 'C', 'D', 'E', 'F'].entries()) f.def(x, 'on', 'w', n(i + 1), n(1));
  const circle = kinds.get('concyclic');
  if (!circle) throw Error('concyclic');
  const make = (s: string) =>
    makeCandidate(
      circle,
      s.split('').map((x) => ({ id: f.id(x) })),
    );
  return {
    doc: f.doc,
    unit: { ...make('ABCDEF'), parts: ['ABDE', 'ACDF', 'BCEF'].map(make), construction: false },
  };
}

it('does not add a second incidence charge for a subset of a derived circle', () => {
  for (let i = 1; i <= 12; i++) {
    const { doc, unit } = group(i);
    const k = drain(knowledgeSteps(doc, registry, kinds));
    const ranked = drain(
      rankFacts([], { doc, registry, kinds, order: new Map(), values: new Map() }, k),
    );
    const cost = LONG_DERIVATION_COST - i;
    const read = k.explainCurrent.bind(k);
    vi.spyOn(k, 'explainCurrent').mockImplementation((f) => {
      const d = read(f);
      return d && { ...d, cost };
    });
    const g = listHidden(
      [],
      [unit],
      {
        found: [],
        unconfirmed: [],
        tested: new Set(),
        runs: 0,
        construction: [],
        retriesUntested: 0,
        unitOf: new Map(),
      },
      ranked,
      { stopped: false },
    );
    let r = g.next();
    while (!r.done) r = g.next();
    if (r.value === 'cancel') throw Error('unexpected cancellation');
    expect(r.value.untested).toBe(0);
    const all = r.value.listing.construction;
    expect(all.map((x) => x.key)).toEqual([unit.key, ...unit.parts.map((p) => p.key)]);
    for (const x of all) {
      const input = withFact(doc, x);
      expect(evalClaim(input.doc, input.id, registry)).toEqual({
        value: 'true',
        rung: 'exact over Q',
      });
      replay(x.derivation, x.key);
      expect(x.derivation?.cost).toBe(cost);
    }
  }
});
