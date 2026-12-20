import { AngleSources } from '../src/angle-sources';
import { Lattice } from '../src/lattice';
import { step } from '../src/provenance';
import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { evalClaim } from '@geomira/claims/eval-claim';
import { createRng } from '@geomira/num/rng';
import { Figure, n, q } from '../../claims/test/helpers/build';
import { knowledgeSteps } from '../src/derive';
import { withFact } from '../src/confirm';
import { drain } from '../src/ticking';
import { REGISTRY } from './helpers';

it('uses the four distinct cocircular points once and checks the side of the chord for the ordinary angle', () => {
  const rng = createRng(4146);
  for (let i = 0; i < 50; i++) {
    const sign = i % 2 ? 1 : -1;
    const f = new Figure()
      .point('O', 0, 0)
      .point('A', 1 + rng.nextInt(30), 0)
      .def('w', 'circle', 'O', 'A')
      .def('C', 'on', 'w', n(1), n(sign))
      .def('B', 'on', 'w', n(2 + rng.nextInt(6)), n(sign))
      .def('D', 'on', 'w', n(1), n(sign * (2 + rng.nextInt(7))))
      .def('E', 'on', 'w', n(1), n(sign * (9 + rng.nextInt(4))));
    const k = drain(knowledgeSteps(f.doc, REGISTRY, claimKindRegistry()));
    for (const [kind, pts, holds] of [
      ['angle_sum', 'ABCADC', true],
      ['angle_sum', 'CBACDA', true],
      ['angle_eq', 'ADCCEA', true],
      ['angle_eq', 'ABCADC', false],
      ['angle_sum', 'ADCAEC', false],
      ['dangle', 'ABCADC', true],
      ['dangle', 'ABCCDA', false],
    ] as const) {
      const points = Array.from(pts, (x) => ({ id: f.id(x) }));
      const args =
        kind === 'angle_sum'
          ? [...points, { lit: q(180) }]
          : kind === 'dangle'
            ? [{ lit: q(1) }, ...points]
            : points;
      const request = { kind, args };
      const w = withFact(f.doc, request);
      const checked = evalClaim(w.doc, w.id, REGISTRY);
      expect(checked.value, pts).toBe(holds ? 'true' : 'false');
      const d = k.explain(request);
      if (!holds) expect(d).toBeUndefined();
      else {
        expect(d?.cost, pts).toBe(4);
        expect(d?.steps.filter((s) => s.coefficient !== undefined)).toHaveLength(4);
        expect(d?.parents).toEqual([]);
      }
    }
  }
});

it('keeps each signed equation and charges a repeated immediate hypothesis once per combination', () => {
  for (let n = 2; n < 12; n++) {
    const l = new Lattice(),
      s = new AngleSources();
    const shared = step('support', 'common incidence', [], 7);
    const target = new Map<number, number>();
    let expected = 7;
    for (let i = 0; i < n; i++) {
      s.names.push('x' + String(i));
      const row = new Map([[i, 1]]);
      const k = i % 2 ? 2 : -1;
      expected += Math.abs(k) + 1;
      target.set(i, k);
      expect(l.insert(row)).toBe(true);
      s.remember(i, {
        v: row,
        rule: 'Chord direction',
        inputs: [shared, step('point ' + String(i), 'on')],
      });
    }
    s.finish(l);
    const combination = s.combination(target, l);
    expect(combination?.cost).toBe(expected);
    expect(combination?.inputs.map((x) => x.coefficient).sort()).toEqual(
      [...target.values()].sort(),
    );
  }
});
