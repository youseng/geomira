/** ADR-0133. The vertex may coincide with a separately named intersection. */
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { c, Figure, n, near, other } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';
import { REGISTRY as registry } from './helpers';

const kinds = claimKindRegistry();

function setup(collapse: boolean, slope: number, x = 0, y = 0, scale = 1) {
  const f = new Figure()
    .point('O', x, y)
    .point('A', x + scale, y)
    .def('B', 'translate', c('homothety', 'A', 'O', n(2)), 'O', c('rotate', 'A', 'O', n(90)))
    .def('w', 'circle', 'B', 'O')
    .def('a', 'line', 'O', 'A')
    .def('b', 'perp', 'O', 'a')
    .def('c', 'line', 'O', c('translate', 'A', 'O', c('rotate', 'A', 'O', n(90))))
    .def(
      'd',
      'line',
      'O',
      c('translate', 'A', 'O', c('homothety', c('rotate', 'A', 'O', n(-90)), 'O', n(slope))),
    )
    .def('P', 'intersect', 'a', 'w', collapse ? near('O') : other('O'))
    .def('Q', 'intersect', 'b', 'w', other('O'))
    .def('R', 'intersect', 'c', 'w', other('O'))
    .def('S', 'intersect', 'd', 'w', other('O'));
  const fact = (kind: string, names: string) => ({
    kind,
    args: Array.from(names, (t) => ({ id: f.id(t) })),
    key: kind,
  });
  const lines = fact('harmonic_lines', 'abcd'),
    points = fact('harmonic', 'PQRS');
  return (toLine: boolean) => {
    const [premise, goal] = toLine ? ([points, lines] as const) : ([lines, points] as const);
    const read = (claim: typeof premise) => {
      const w = withFact(f.doc, claim);
      return evalClaim(w.doc, w.id, registry);
    };
    expect(read(premise)).toEqual({ rung: 'exact over Q', value: 'true' });
    const k = drain(knowledgeSteps(f.doc, registry, kinds, { extra: [premise] }));
    return { value: read(goal), d: k.explain(goal), rule: k.derives(goal) };
  };
}

it.each([true, false])('rejects a section through the vertex, to lines = %s', (toLine) => {
  const r = setup(true, toLine ? 5 : 1)(toLine);
  expect(r.value).toEqual({ rung: 'exact over Q', value: 'false' });
  expect(r.d).toBeUndefined();
  expect(r.rule).toBeUndefined();
});

it('keeps both directions for separated intersections and records the stated premise', () => {
  const rng = createRng(431);
  for (let i = 0; i < 36; i++) {
    const read = setup(
      false,
      1,
      rng.nextInt(24),
      rng.nextInt(21),
      (1 + rng.nextInt(9)) * (i % 2 ? 1 : -1),
    );
    for (const toLine of [true, false]) {
      const r = read(toLine);
      expect(r.value).toEqual({ rung: 'exact over Q', value: 'true' });
      expect(r.d?.parents).toEqual([toLine ? 'harmonic' : 'harmonic_lines']);
      expect(r.rule).toBe('incidence');
    }
  }
}, 60000);
