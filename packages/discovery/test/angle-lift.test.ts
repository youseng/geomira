import { expect, it } from 'vitest';
import { createRng } from '@geomira/num/rng';
import { lawCount } from '../../claims/test/helpers/laws';
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { Figure, n, q } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';
import { rotationFigure } from './figures';
import { REGISTRY } from './helpers';

const KINDS = claimKindRegistry();

function check(f: Figure, kind: string, names: string[], degrees: number, holds: boolean): void {
  const k = drain(knowledgeSteps(f.doc, REGISTRY, KINDS));
  const target = { kind, args: [...names.map((p) => ({ id: f.id(p) })), { lit: q(degrees) }] };
  const added = withFact(f.doc, target);
  expect(evalClaim(added.doc, added.id, REGISTRY).value).toBe(holds ? 'true' : 'false');
  expect(k.derives(target) !== undefined).toBe(holds);
  const d = k.explain(target);
  expect(d !== undefined).toBe(holds);
  if (d !== undefined) {
    expect(d.steps.some((s) => s.rule.includes('Orientation'))).toBe(true);
    if (degrees !== 180 && degrees !== 0)
      expect(d.steps.some((s) => s.rule.includes('half-turn'))).toBe(true);
  }
}

it('an ordinary sum of 90° is not also 270° in this drawing', () => {
  const f = rotationFigure();
  const arms = ['B*', 'O', 'C*', 'C', 'O*', 'B*'];
  check(f, 'angle_sum', arms, 270, false);
  check(f, 'angle_sum', arms, 90, true);
});

it('the upper half of the ordinary sum range can also be required', () => {
  const f = rotationFigure().def('D', 'reflect', 'C*', 'O');
  const arms = ['B*', 'O', 'D', 'B', 'O', 'C*'];
  check(f, 'angle_sum', arms, 90, false);
  check(f, 'angle_sum', arms, 270, true);
});

it('the sign of an ordinary difference is fixed by the configuration', () => {
  const f = rotationFigure();
  const first = ['C*', 'O', 'B'];
  const second = ['B*', 'O', 'C*'];
  check(f, 'angle_diff', [...first, ...second], -90, false);
  check(f, 'angle_diff', [...first, ...second], 90, true);
  check(f, 'angle_diff', [...second, ...first], 90, false);
  check(f, 'angle_diff', [...second, ...first], -90, true);
});

it('the only possible zero residue is 180° for proper sums or 0° for differences', () => {
  const f = rotationFigure();
  const arms = ['A', 'O', 'A*', 'B', 'O', 'B*'];
  check(f, 'angle_sum', arms, 0, false);
  check(f, 'angle_sum', arms, 360, false);
  check(f, 'angle_sum', arms, 180, true);
  check(f, 'angle_diff', arms, -180, false);
  check(f, 'angle_diff', arms, 180, false);
  check(f, 'angle_diff', arms, 0, true);
});

it('an ambiguous orientation supplies no conversion to an ordinary angle', () => {
  const f = new Figure()
    .point('O', 0, 0)
    .point('A', 1, 0)
    .point('B', 2, 0)
    .def('r', 'rotate', 'O', n(90))
    .derived('rot', 'r');
  const k = drain(knowledgeSteps(f.doc, REGISTRY, KINDS));
  const target = {
    kind: 'angle_sum',
    args: [...['A', 'O', 'B', 'B', 'O', 'B*'].map((p) => ({ id: f.id(p) })), { lit: q(90) }],
  };
  expect(k.derives(target)).toBeUndefined();
  expect(k.explain(target)).toBeUndefined();
});

it('requires the same ordinary sum in mirror images of proper random configurations', () => {
  const rng = createRng(107);
  for (let i = 0; i < lawCount(24); i++) {
    const sign = i % 2 === 0 ? 1 : -1;
    const f = new Figure()
      .point('O', 0, 0)
      .point('P', 1, 0)
      .point('Q', rng.nextInt(9) + 1, sign * (rng.nextInt(9) + 1))
      .def('r', 'rotate', 'O', n(sign * 90))
      .derived('rot', 'r');
    const arms = ['P', 'O', 'Q', 'Q', 'O', 'P*'];
    check(f, 'angle_sum', arms, 90, true);
    check(f, 'angle_sum', arms, 270, false);
  }
});
