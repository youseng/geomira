/** ADR-0206. A right angle determines a half-turn on any known circle through its marks. */
import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { Figure, n, REGISTRY as registry } from '../../claims/test/helpers/build';
import { CirclePaths } from '../src/circle-paths';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { DirectionPaths } from '../src/direction-paths';
import { LONG_DERIVATION_COST } from '../src/explain';
import { CONST, type Vector } from '../src/lattice';
import { drain } from '../src/ticking';
import { statement } from './configuration-library-helpers';
import { ninePointFigure } from './figures';

it('uses a stated diameter in both directions and replays every integer coefficient', () => {
  const rng = createRng(206);
  for (let i = 0; i < 100; i++) {
    const paths = new DirectionPaths();
    const circle = new CirclePaths(paths);
    const s = i % 2 ? 1 : -1;
    const turn = rng.nextInt(5) * 180 + 90;
    const rows: Vector[] = [
      new Map([
        [0, 1],
        [4, -1],
        [5, -1],
        [CONST, -90],
      ]),
      new Map([
        [1, 1],
        [4, -1],
        [6, -1],
        [CONST, -90],
      ]),
      new Map([
        [5, s],
        [6, -s],
        [CONST, turn],
      ]),
    ];
    const target: Vector = new Map([
      [0, 1],
      [1, -1],
      [CONST, 90],
    ]);
    for (const [i, v] of rows.entries()) if (i < 2) circle.add(i, v, 'ω', i);
    expect(circle.weights(target)).toEqual([]);
    if (!rows[2]) throw Error('Missing arc');
    paths.add(2, rows[2]);
    const chains = circle.weights(target);
    expect(chains.length).toBeGreaterThan(0);
    for (const chain of chains) {
      const sum = new Map<number, bigint>();
      for (const [j, n] of chain)
        for (const [col, k] of rows[j] ?? [])
          sum.set(col, (sum.get(col) ?? 0n) + BigInt(k) * BigInt(n));
      for (const [j, n] of target) sum.set(j, (sum.get(j) ?? 0n) - BigInt(n));
      for (const [j, n] of sum) expect(j === CONST ? n % 180n : n).toBe(0n);
    }
    target.set(CONST, 91);
    expect(circle.weights(target)).toEqual([]);
  }
});

function check(f: Figure) {
  const cyclic = statement(f, [
    'concyclic',
    'M_a',
    'M_b',
    'M_c',
    'D',
    'E',
    'F',
    'K_a',
    'K_b',
    'K_c',
  ]);
  const k = drain(knowledgeSteps(f.doc, registry, claimKindRegistry(), { extra: [cyclic] }));
  const [goal, wrong] = [90, 91].map((angle) =>
    statement(f, ['angle_sum', 'F', 'K_c', 'K_a', 'M_a', 'K_a', 'F', angle]),
  );
  if (!goal || !wrong) throw Error('angle setup');
  const w = withFact(f.doc, goal);
  expect(evalClaim(w.doc, w.id, registry).value).toBe('true');
  const d = k.explain(goal);
  expect(d?.cost).toBeLessThan(LONG_DERIVATION_COST);
  expect(d?.parents).toEqual([cyclic.key]);
  expect(k.explain(wrong)).toBeUndefined();
}
it('keeps an inscribed complement short when a diameter has no marked center', () => {
  check(ninePointFigure());
});

it('uses the right angle at a foot and rejects a vertex on the wrong arc', () => {
  const rng = createRng(20602);
  for (let i = 0; i < 48; i++) {
    const x = rng.nextInt(23),
      y = rng.nextInt(37),
      r = 1 + rng.nextInt(27);
    const sign = i % 2 === 0 ? -1 : 1;
    const f = new Figure()
      .point('A', x - r, y)
      .point('B', x + r, y)
      .point('T', x + 2 * r, y + 2 * r * sign)
      .def('D', 'foot', 'A', 'B', 'T')
      .def('w', 'circumcircle', 'A', 'B', 'D')
      .def('P', 'on', 'w', n(1), n(sign))
      .def('Q', 'on', 'w', n(1), n(-2 * sign))
      .def('U', 'on', 'w', n(2), n(sign));
    const k = drain(knowledgeSteps(f.doc, registry, claimKindRegistry()));
    for (const mark of ['Q', 'U']) {
      const g = statement(f, ['angle_sum', 'P', mark, 'A', 'B', 'A', 'P', 90]);
      const w = withFact(f.doc, g);
      const d = k.explain(g);
      const answer = evalClaim(w.doc, w.id, registry);
      expect(answer).toEqual({ value: mark === 'Q' ? 'true' : 'false', rung: 'exact over Q' });
      if (mark === 'Q') expect(d?.cost).toBeLessThan(LONG_DERIVATION_COST);
      else expect(d).toBeUndefined();
    }
  }
});
