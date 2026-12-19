/** ADR-0229. Use a shared pair of lines to identify two constructed bisectors. */
import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { Figure, n, REGISTRY } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { objectKey } from '../src/terms';
import { drain } from '../src/ticking';
import { statement } from './configuration-library-helpers';

const kinds = claimKindRegistry();
function check(f: Figure) {
  const k = drain(knowledgeSteps(f.doc, REGISTRY, kinds));
  const target = statement(f, ['perpendicular', 'p', 'z']);
  const w = withFact(f.doc, target);
  return {
    value: evalClaim(w.doc, w.id, REGISTRY).value,
    aligned: k.closure.lines.same(objectKey(f.id('p')), objectKey(f.id('q'))),
    route: k.explain(target),
  };
}

function rays(x: number, y: number, d: number, u: number, v: number, external: boolean) {
  return new Figure()
    .point('X', x, y)
    .point('A', x + 3 * d, y + 4)
    .point('B', x + 5 * d, y - 12)
    .def('U', 'divide', 'X', 'A', n(u))
    .def('V', 'divide', 'X', 'B', n(v))
    .def('p', 'bisector', 'A', 'X', 'B')
    .def('q', external ? 'ext_bisector' : 'bisector', 'V', 'X', 'U')
    .def('z', 'perp', 'A', 'q');
}

it('reuses the common bisector under reversal, reflection and an exchange of arms', () => {
  const rng = createRng(22934);
  for (let i = 0; i < 32; i++) {
    const u = i % 2 === 0 ? 2 : -3,
      v = i % 4 < 2 ? 5 : -4;
    const external = i % 8 < 4;
    const { value, aligned, route } = check(
      rays(rng.nextInt(25), rng.nextInt(21), i % 16 < 8 ? 1 : -1, u, v, external),
    );
    const same = u * v < 0 === external;
    expect(value).toBe(same ? 'true' : 'false');
    expect(aligned).toBe(same);
    if (same) {
      expect(route?.steps.map((s) => s.rule)).toContain(
        'Same bisector from the two arm directions',
      );
      expect(route?.parents).toEqual([]);
    } else expect(route).toBeUndefined();
  }
});

it('requires incidence of both arms and a common vertex', () => {
  for (const variant of ['accident', 'other vertex', 'off arm']) {
    const f = new Figure()
      .point('X', 0, 0)
      .point('A', 3, 4)
      .point('B', 5, -12)
      .point('U', 6, variant === 'off arm' ? 9 : 8)
      .point('Y', -2, 1)
      .def('V', 'divide', 'X', 'B', n(3))
      .def('p', 'bisector', 'A', 'X', 'B')
      .def('q', 'bisector', 'U', variant === 'other vertex' ? 'Y' : 'X', 'V')
      .def('z', 'perp', 'A', 'q');
    const { aligned, value, route } = check(f);
    expect(value).toBe(variant === 'accident' ? 'true' : 'false');
    expect(aligned).toBe(false);
    expect(route).toBeUndefined();
  }
});

it('also recognizes the bisector in two incenter guarantees before using an altitude', () => {
  for (const sign of [1, -1]) {
    const f = new Figure()
      .point('X', 0, 0)
      .point('A', 3 * sign, 4)
      .point('B', 5 * sign, -12)
      .point('T', 9, 7)
      .def('U', 'divide', 'X', 'A', n(5))
      .def('V', 'divide', 'X', 'B', n(2))
      .def('I', 'incenter', 'X', 'A', 'B')
      .def('J', 'incenter', 'V', 'X', 'U')
      .def('H', 'orthocenter', 'I', 'T', 'J')
      .def('p', 'line', 'I', 'X')
      .def('q', 'line', 'J', 'X')
      .def('z', 'line', 'T', 'H');
    const { value, aligned, route } = check(f);
    expect(value).toBe('true');
    expect(aligned).toBe(true);
    expect(route?.steps.map((s) => s.rule)).toContain('Same bisector from the two arm directions');
  }
});
