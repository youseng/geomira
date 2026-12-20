import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { fromInteger } from '@geomira/num/rational';
import { makeCandidate } from '../src/candidates';
import { asFact } from '../src/confirm';
import { checkFact } from '../src/local-check';
import { drain } from '../src/ticking';
import { rotationFigure } from './figures';
import { expect, it } from 'vitest';
import { screenFigure } from '@geomira/claims/screen';
import { evalClaim } from '@geomira/claims/eval-claim';
import { c, Figure, n } from '../../claims/test/helpers/build';
import { find } from '../src/find';
import { REGISTRY as registry } from './helpers';

it('removes current coincidences before allocating tests or joining classes', () => {
  const f = new Figure().point('A', 0, 0).point('B', 3, 0).point('C', 0, 3);
  const result = find({ kind: 'find', doc: f.doc, seed: 1 }, { registry });
  if (result.kind !== 'found') throw new Error(result.kind);
  expect(result.testsRun).toBe(0);
  expect(result.facts).toEqual([]);
});

it('uses the validated local sampler, respecting fixed-radius ratios and seed', () => {
  const f = new Figure()
    .point('O', 0, 0)
    .point('F', 1000, 0)
    .def('A', 'on', c('circle', 'O', n(0.01)), n(0))
    .def('B', 'on', c('circle', 'O', n(0.02)), n(0));
  const id = f.claim('length', 'O', 'B', 'O', 'A', n(2));
  const s = screenFigure(f.doc, registry, 1);
  if ('reason' in s) throw new Error(s.reason);
  const sample = s.localSample(35);
  if (sample === undefined) throw new Error('Missing local sample');
  expect(s.localSample(35)).toEqual(sample);
  expect(s.localSample(36)).not.toEqual(sample);
  expect(evalClaim(sample, id, registry).value).toBe('true');
});

it('does not sample invalid domains', () => {
  const f = new Figure().point('O', 0, 0).def('c', 'circle', 'O', n(-1));
  const s = screenFigure(f.doc, registry, 3);
  if ('reason' in s) throw new Error(s.reason);
  expect(s.localSample(35)).toBeUndefined();
});

it('withholds an undirected sum when an orientation flips close to a quarter turn', () => {
  const f = rotationFigure();
  const angle = claimKindRegistry().get('angle_sum');
  if (angle === undefined) throw new Error('angle_sum');
  const args = [
    ...['B*', 'O', 'C*', 'C', 'O*', 'B*'].map((x) => ({ id: f.id(x) })),
    { lit: fromInteger(90) },
  ];
  // In this drawing ∠BOC is slightly acute. Once obtuse the sum exceeds 90°.
  const test = asFact(makeCandidate(angle, args));
  const e = {
    job: { kind: 'find' as const, doc: f.doc, seed: 1 },
    kinds: claimKindRegistry(),
    n: 10,
    env: { registry },
  };
  expect(typeof drain(checkFact(e, test, 0))).toBe('string');
});
