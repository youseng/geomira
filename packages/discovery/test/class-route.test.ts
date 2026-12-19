import { expect, it, vi } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { screenFigure } from '@geomira/claims/screen';
import { evalClaim } from '@geomira/claims/eval-claim';
import { ONE } from '@geomira/num/rational';
import { createRng } from '@geomira/num/rng';
import { Figure, n, REGISTRY as registry } from '../../claims/test/helpers/build';
import { makeCandidate } from '../src/candidates';
import { asFact, withFact } from '../src/confirm';
import { listHidden } from '../src/consequences';
import { rankFacts } from '../src/rank';
import { knowledgeSteps } from '../src/derive';
import { LONG_DERIVATION_COST, explain } from '../src/explain';
import { begin, judge } from '../src/find-state';
import { unitSteps } from '../src/find-units';
import { drain } from '../src/ticking';
import { DEFAULT_FIND_BUDGET, type Fact } from '../src/types';

const kinds = claimKindRegistry();

/** Isolate the grouping layer. Model an expensive direct route between two
 * radii and a pair of cheaper routes via a third radius. The actual witnesses
 * and their premises come from the ordinary knowledge layer. */
function radii(size: number, cost: number) {
  const f = new Figure()
    .point('O', size, -size)
    .point('A', 2 * size, -size)
    .def('B', 'rotate', 'A', 'O', n(90))
    .def('C', 'rotate', 'A', 'O', n(180));
  const { doc } = f;
  const screen = screenFigure(doc, registry, 12);
  if ('reason' in screen) throw new Error(screen.reason);
  const k = drain(knowledgeSteps(doc, registry, kinds, { values: screen.values }));
  const s = begin(doc, DEFAULT_FIND_BUDGET, kinds, screen, k);
  const eq = (p: string, q: string) => {
    const kind = kinds.get('length');
    if (!kind) throw new Error('length');
    return makeCandidate(kind, [...['O', p, 'O', q].map((id) => ({ id: f.id(id) })), { lit: ONE }]);
  };
  const left = eq('A', 'B'),
    right = eq('B', 'C'),
    goal = eq('A', 'C');
  const read = k.explain.bind(k);
  vi.spyOn(k, 'explain').mockImplementation((x) => {
    const d = read(x);
    if (!d) throw new Error('No route');
    return { ...d, cost: x.key === goal.key ? LONG_DERIVATION_COST + 5 : cost };
  });
  for (const x of [left, right, goal]) judge(s, x);
  const built: { shown: Fact[] } = { shown: [] };
  const units = drain(unitSteps(s, built));
  return { units, listed: built.shown.find((x) => x.key === goal.key), goal, left, right, doc };
}
it('exposes a short transitivity witness instead of regenerating a long route at inspection', () => {
  const rng = createRng(8271);
  for (let i = 0; i < 20; i++) {
    const cost = 1 + rng.nextInt(9);
    const { units, listed, left, right, doc, goal } = radii(2 + rng.nextInt(120), cost);
    expect(units).toHaveLength(0);
    expect(listed?.derivation?.cost).toBe(2 * cost + 1);
    const d = listed?.derivation;
    expect(d?.parents).toEqual([]);
    expect(d?.steps.at(-1)?.output).toBe(goal.key);
    expect(new Set(d?.steps.at(-1)?.inputs)).toEqual(new Set([left.key, right.key]));
    const w = withFact(doc, asFact(goal));
    expect(evalClaim(w.doc, w.id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
  }
});
it('a long link still has to be tested when the two shorter links are collectively expensive', () => {
  const { listed, units, goal } = radii(5, 11);
  expect(listed).toBeUndefined();
  expect(units.map((u) => u.key)).toEqual([goal.key]);
});

it('counts transitivity before choosing a tier for a class with multiple links', () => {
  const { left, right, doc } = radii(7, 11);
  const k = drain(knowledgeSteps(doc, registry, kinds));
  const read = k.explain.bind(k);
  vi.spyOn(k, 'explain').mockImplementation((f) => {
    const d = read(f);
    return d && { ...d, cost: LONG_DERIVATION_COST - 1 };
  });
  const f = { ...asFact(left), key: 'class', chain: [asFact(left), asFact(right)] };
  expect(explain(k, f)?.cost).toBe(LONG_DERIVATION_COST);
  expect(explain(k, { ...f, chain: [asFact(left)] })?.cost).toBe(LONG_DERIVATION_COST - 1);
});

function projected(rebuilt: boolean) {
  const { left, right, goal, doc } = radii(7, 11);
  const k = drain(knowledgeSteps(doc, registry, kinds));
  const read = k.explainCurrent.bind(k);
  vi.spyOn(k, 'explainCurrent').mockImplementation((f) => {
    const d = read(f);
    return d && { ...d, cost: f.key === goal.key ? LONG_DERIVATION_COST : 3 };
  });
  const ranked = drain(
    rankFacts([], { doc, registry, kinds, order: new Map(), values: new Map() }, k),
  );
  const group = {
    ...left,
    key: 'group',
    chain: [left, goal],
    parts: [left, right, goal],
    construction: rebuilt,
  };
  const g = listHidden(
    [],
    rebuilt ? [] : [group],
    {
      found: [],
      unconfirmed: [],
      tested: new Set(rebuilt ? [group.key] : []),
      runs: 0,
      construction: rebuilt ? [group] : [],
      retriesUntested: 0,
      unitOf: new Map(),
    },
    ranked,
    { stopped: false },
  );
  let next = g.next();
  while (!next.done) next = g.next();
  if (next.value === 'cancel') throw new Error('unexpected cancellation');
  const { listing, untested } = next.value;
  expect(untested).toBe(1);
  expect(listing.construction.map((x) => x.key)).toEqual([left.key, right.key]);
  for (const f of listing.construction) {
    expect(f.derivation?.cost).toBe(3);
    expect(f.derivation?.steps.at(-1)?.output).toBe(f.key);
  }
}

it('keeps individually short members when a class runs out of confirmation budget', () => {
  projected(false);
});
it('rechecks links synthesized by regrouping after a rejected link', () => {
  projected(true);
});
