/** ADR-0265. A pair of parallels can be concealed by a short angle chase. */
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { Figure, REGISTRY, c, other } from '../../claims/test/helpers/build';
import { lawCount } from '../../claims/test/helpers/laws';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { follows, structureFromAngles } from '../src/explain';
import { drain } from '../src/ticking';
import { statement } from './configuration-library-helpers';

const kinds = claimKindRegistry();

/** The angle bisector at P contains Q, so reflection across the
 * perpendicular bisector of PQ takes PF to a line parallel to PS. */
function reflected(s: number, t: number, h: number) {
  const f = new Figure();
  const set = (name: string, x: number, y: number) =>
    f.point(name, s * x - t * y + 1, t * x + s * y - 4);
  set('O', 0, 0);
  set('A', 4, 0);
  set('P', 2, 3);
  set('B', 2 + 2 * h, -3);
  set('S', 2 - 2 * h, -3);
  return f
    .def('u', 'circle', 'O', 'P')
    .def('v', 'circle', 'A', 'P')
    .def('Q', 'intersect', 'u', c('bisector', 'B', 'P', 'S'), other('P'))
    .def('F', 'intersect', c('line', 'A', 'O'), c('line', 'P', 'B'))
    .def('l', 'line', 'Q', 'F')
    .def('m', 'line', 'P', 'S');
}

it('retains a pair of parallel lines obtained from a bisector and a reflected chord', () => {
  const rng = createRng(26515);
  for (let i = 0; i < lawCount(24); i++)
    for (const sign of [1, -1]) {
      const f = reflected(sign * (1 + rng.nextInt(8)), rng.nextInt(9) - 4, 3 + rng.nextInt(7));
      const given = statement(f, ['on', 'Q', 'v']);
      const target = statement(f, ['parallel', 'l', 'm']);
      const k = drain(knowledgeSteps(f.doc, REGISTRY, kinds, { extra: [given] }));
      for (const fact of [given, target]) {
        const { doc, id } = withFact(f.doc, fact);
        expect(evalClaim(doc, id, REGISTRY).value).toBe('true');
      }
      const d = k.explain(target);
      if (!d) throw Error('Missing angle route');
      expect(d.rule).toBe('angles');
      expect(d.parents).toEqual([given.key]);
      expect(structureFromAngles(k, target, d)).toBe(true);
      expect(follows(k, target)).toBe(false);
    }
}, 60000);

it('keeps the immediate parallel of two perpendiculars out of the main list', () => {
  const f = new Figure()
    .point('A', 1, 7)
    .point('B', 2, 5)
    .point('C', 4, -2)
    .def('n', 'line', 'A', 'C')
    .def('l', 'perp', 'A', 'n')
    .def('m', 'perp', 'B', 'n');
  const k = drain(knowledgeSteps(f.doc, REGISTRY, kinds));
  const target = statement(f, ['parallel', 'l', 'm']);
  expect(follows(k, target)).toBe(true);
});

it('uses an actual displayed alternate-angle relation and preserves its identity', () => {
  const f = new Figure()
    .point('A', 1, 1)
    .point('B', -1, 1)
    .point('C', 4, 5)
    .point('D', 5, 5)
    .def('l', 'line', 'A', 'B')
    .def('m', 'line', 'C', 'D');
  const target = statement(f, ['parallel', 'l', 'm']);
  for (const given of [
    statement(f, ['dangle', 1, 'B', 'A', 'C', 'D', 'C', 'A']),
    statement(f, ['angle_eq', 'B', 'A', 'C', 'D', 'C', 'A']),
  ]) {
    const { doc, id } = withFact(f.doc, given);
    expect(evalClaim(doc, id, REGISTRY).value).toBe('true');
    const k = drain(knowledgeSteps(f.doc, REGISTRY, kinds, { extra: [given] }));
    const d = k.explain(target);
    if (!d) throw Error('Missing parallel result');
    expect(d.parents).toEqual([given.key]);
    expect(structureFromAngles(k, target, d)).toBe(true);
  }
  const without = drain(knowledgeSteps(f.doc, REGISTRY, kinds));
  expect(without.explain(target)).toBeUndefined();
});
