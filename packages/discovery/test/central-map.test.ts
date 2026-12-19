/** ADR-0153. A projective map sending a conic to its osculating
 * circle is a central collineation, even at points off the conic. */
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { Figure, REGISTRY } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';

const kinds = claimKindRegistry();

function setup(x: number, y: number, h: number) {
  return new Figure()
    .point('A', x + h, y + 3 * h)
    .point('B', x, y)
    .point('C', x + 4 * h, y)
    .point('D', x + 5 * h, y + 4 * h)
    .point('E', x - h, y + 2 * h)
    .point('F', x + 2 * h, y + 6 * h)
    .def('k', 'conic', 'A', 'B', 'C', 'D', 'E')
    .def('g', 'conic_to_circle', 'k');
}

function check(f: Figure, names = ['u', 'v', 'w']) {
  const args = names.map((name) => ({ id: f.id(name) }));
  const goal = { kind: 'concurrent', args };
  const fact = withFact(f.doc, goal);
  const result = evalClaim(fact.doc, fact.id, REGISTRY);
  const k = drain(knowledgeSteps(f.doc, REGISTRY, kinds));
  return { d: k.explain(goal), result, derives: k.derives(goal) };
}

it('identifies each proper join in either order and includes the map as a premise', () => {
  const rng = createRng(15301);
  for (let i = 0; i < 48; i++) {
    const f = setup(
      rng.nextInt(40) - 20,
      rng.nextInt(40) - 20,
      (i % 2 ? 1 : -1) * (1 + rng.nextInt(7)),
    );
    const image = (a: string) => a + (i % 4 < 2 ? '*' : '_1');
    if (i % 4 < 2) f.derived('layer', 'g');
    else for (const a of ['D', 'E', 'F']) f.def(image(a), 'apply', 'g', a);
    f.def('u', 'line', 'D', image('D'))
      .def('v', 'line', image('E'), 'E')
      .def('w', 'line', 'F', image('F'));
    const { d, result, derives } = check(f);
    expect(result).toEqual({ value: 'true', rung: 'exact over Q' });
    expect(d?.steps.some((s) => s.rule.includes('conic_to_circle'))).toBe(true);
    expect(derives).toBe('incidence');
  }
});

it('rejects a join with the wrong image, a fixed point, or a different projective map', () => {
  const f = setup(0, 0, 1)
    .derived('layer', 'g')
    .def('u', 'line', 'D', 'D*')
    .def('v', 'line', 'E*', 'E')
    .def('w', 'line', 'F', 'B*')
    .def('s', 'line', 'A', 'A*');
  const { d, result } = check(f);
  expect(result.value).toBe('false');
  expect(d).toBeUndefined();
  expect(check(f, ['u', 'v', 's']).d).toBeUndefined();
  const j = new Figure()
    .point('O', 0, 0)
    .point('R', 5, 0)
    .point('M', 3, 0)
    .point('A', -1, 2)
    .point('B', 1, 3)
    .point('C', 4, -3)
    .def('k', 'circle', 'O', 'R')
    .def('t', 'circle_to_centre', 'k', 'M')
    .derived('other', 't')
    .def('u', 'line', 'A', 'A*')
    .def('v', 'line', 'B*', 'B')
    .def('w', 'line', 'C', 'C*');
  const other = check(j);
  expect(other.result.value).toBe('false');
  expect(other.d).toBeUndefined();
});

it('leaves parallel joins at infinity out of a finite pencil', () => {
  // (x-y)² + (y-10)² = 100. The normalization acts by a shear.
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 20, 10)
    .point('C', 0, 10)
    .point('D', 20, 20)
    .point('E', 24, 16)
    .def('k', 'conic', 'A', 'B', 'C', 'D', 'E')
    .def('g', 'conic_to_circle', 'k')
    .derived('layer', 'g')
    .def('u', 'line', 'B', 'B*')
    .def('v', 'line', 'E*', 'E')
    .def('w', 'line', 'D', 'D*');
  const { d, derives } = check(f);
  expect(d).toBeUndefined();
  expect(derives).toBeUndefined();
});
