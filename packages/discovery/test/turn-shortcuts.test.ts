/** ADR-0117. A chord and its two radii after a fixed rotation. */
import { it, expect } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { fromInteger } from '@geomira/num/rational';
import { createRng } from '@geomira/num/rng';
import { Figure, n } from '../../claims/test/helpers/build';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';
import { REGISTRY as registry } from './helpers';
import { withFact } from '../src/confirm';

const kinds = claimKindRegistry();
function figure(a: number, b: number, turn: number) {
  return new Figure()
    .point('O', 0, 0)
    .point('A', a, b)
    .def('X', 'rotate', 'A', 'O', n(turn))
    .def('u', 'line', 'O', 'A')
    .def('v', 'line', 'O', 'X')
    .def('w', 'line', 'A', 'X');
}

function cases(f: Figure) {
  const k = drain(knowledgeSteps(f.doc, registry, kinds));
  return (first: string, second: string, degrees: number) => {
    const fact = {
      kind: 'dangle_lines',
      args: [{ id: f.id(first) }, { id: f.id(second) }, { lit: fromInteger(degrees) }],
    };
    const w = withFact(f.doc, fact);
    return { d: k.explain(fact), value: evalClaim(w.doc, w.id, registry) };
  };
}

it('reads a radius turn and each half-chord direction without chasing through other circles', () => {
  const rng = createRng(567123);
  for (const turn of [-270, -90, 90, 270, -120, -60, 60, 120, 180, 420]) {
    for (let i = 0; i < 7; i++) {
      const ask = cases(figure(1 + rng.nextInt(30), rng.nextInt(31) - 15, turn));
      for (const [x, y, a] of [
        ['u', 'v', turn],
        ['u', 'w', 90 + turn / 2],
        ['v', 'w', 90 - turn / 2],
      ] as const) {
        const angle = ((a % 180) + 180) % 180;
        const { d, value } = ask(x, y, angle);
        expect(value.value).toBe('true');
        if (turn % 90 === 0) expect(value).toEqual({ value: 'true', rung: 'exact over Q' });
        expect(d?.cost).toBe(1);
        expect(d?.steps.some((s) => s.rule.includes('Rotation'))).toBe(true);
        expect(ask(x, y, angle + 1).d).toBeUndefined();
      }
    }
  }
});

it('makes no rotation-chord assertion from a point on the axis, an identity or a dilation', () => {
  for (const f of [figure(0, 0, 90), figure(1, 0, 360)])
    expect(cases(f)('u', 'w', 45).d).toBeUndefined();
  const scale = new Figure()
    .point('O', 0, 0)
    .point('A', 1, 5)
    .def('X', 'homothety', 'A', 'O', n(2))
    .def('u', 'line', 'O', 'A')
    .def('w', 'line', 'A', 'X');
  expect(cases(scale)('u', 'w', 90).d).toBeUndefined();
});
