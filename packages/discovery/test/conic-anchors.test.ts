/** ADR-0132. Equality as curves does not determine a parameter origin. */
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { ONE } from '@geomira/num/rational';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { Figure, n } from '../../claims/test/helpers/build';
import { knowledgeSteps } from '../src/derive';
import { find } from '../src/find';
import { withFact } from '../src/local-check';
import { drain } from '../src/ticking';
import { REGISTRY as registry } from './helpers';

const kinds = claimKindRegistry();

function example(x = 0, y = 0, s = 1, m = 1) {
  return new Figure()
    .point('A', x, y)
    .point('B', x + 4 * s, y)
    .point('C', x + 3 * s, y + 4 * m * s)
    .point('D', x - s, y + 3 * m * s)
    .point('E', x - 2 * s, y + m * s)
    .def('k', 'conic', 'A', 'B', 'C', 'D', 'E');
}

function read(f: Figure) {
  const k = drain(knowledgeSteps(f.doc, registry, kinds));
  return (kind: string, ...names: string[]) => {
    const ids = names.map((t) => ({ id: f.id(t) }));
    const data = { kind, args: kind === 'length' ? [...ids, { lit: ONE }] : ids };
    const w = withFact(f.doc, data);
    const checked = evalClaim(w.doc, w.id, registry);
    return { checked, d: k.explain(data), rule: k.derives(data) };
  };
}

it('retains both anchors under permutations, translations, scales and reflections', () => {
  const rng = createRng(48132);
  for (let i = 0; i < 40; i++) {
    const f = example(rng.nextInt(40), rng.nextInt(20), 1 + rng.nextInt(8), i % 2 ? 1 : -1)
      .def('j', 'conic', 'B', 'A', 'C', 'D', 'E')
      .def('l', 'line', 'B', 'C');
    const check = read(f);
    for (const r of [
      check('equal', 'A', 'B'),
      check('collinear', 'A', 'B', 'C'),
      check('on', 'A', 'l'),
    ]) {
      expect(r.checked).toEqual({ value: 'false', rung: 'exact over Q' });
      expect(r.d).toBeUndefined();
      expect(r.rule).toBeUndefined();
    }
    for (const point of ['A', 'B', 'C']) {
      const on = check('on', point, 'j');
      expect(on.checked.value).toBe('true');
      expect(on.d).toBeDefined();
    }
  }
});

it('a movable glider at the anchor or at another glider is independent', () => {
  for (const v of [0, 1]) {
    const f = example().def('X', 'on', 'k', n(1), n(v)).def('Y', 'on', 'k', n(1), n(v));
    const check = read(f);
    for (const t of ['A', 'Y']) {
      const eq = check('equal', 'X', t);
      expect(eq.checked.value).toBe(t === 'A' && v === 1 ? 'false' : 'true');
      expect(eq.d).toBeUndefined();
      expect(eq.rule).toBeUndefined();
    }
    expect(check('on', 'X', 'k').d).toBeDefined();
  }
});

it('does not bury an equilateral triangle after adding a reordered definition', () => {
  const f = example()
    .def('X', 'rotate', 'A', 'B', n(60))
    .def('j', 'conic', 'B', 'A', 'C', 'D', 'E');
  const goal = read(f)('length', 'A', 'X', 'B', 'X');
  expect(goal.checked.value).toBe('true');
  expect(goal.d).toBeUndefined();
  const result = find({ kind: 'find', doc: f.doc, seed: 265 }, { registry });
  if (result.kind !== 'found') throw new Error(result.kind);
  expect(result.facts.some((x) => x.kind === 'length')).toBe(true);
}, 60000);
