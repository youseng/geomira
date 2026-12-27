/** A valid slider end survived the base evaluation but not its noise samples (ADR-0316). */
import { expect, it } from 'vitest';
import { createRng } from '@geomira/num/rng';
import { toNumber } from '@geomira/num/rational';
import { FLOOR_DELTA } from '@geomira/num/tolerance';
import { evalClaim } from '../src/eval-claim';
import { findFree, readFree } from '../src/free';
import { perturbFree } from '../src/perturb';
import { Figure, n, REGISTRY } from './helpers/build';

function turn(angle: number | string) {
  const f = new Figure()
    .point('O', 0, 0)
    .point('B', 3, 4)
    .def('a', 'param', n(13), n(137), n(angle))
    .def('R', 'rotate', 'B', 'O', 'a');
  const yes = f.claim('length', 'O', 'B', 'O', 'R', n(1));
  const no = f.claim('length', 'O', 'B', 'O', 'R', n(2));
  return { doc: f.doc, yes, no };
}

it.each([13, 137])('evaluates both verdicts at the closed endpoint %i', (angle) => {
  const { doc, yes, no } = turn(angle);
  for (let seed = 0; seed < 12; seed++) {
    expect(evalClaim(doc, yes, REGISTRY, { seed })).toEqual({ value: 'true', rung: 'numeric' });
    expect(evalClaim(doc, no, REGISTRY, { seed })).toEqual({ value: 'false', rung: 'numeric' });
  }
});

it.each([12, 138, '13.00000005'])('leaves invalid or ambiguous input %s undefined', (angle) => {
  const { doc, yes } = turn(angle);
  expect(evalClaim(doc, yes, REGISTRY).value).toBe('undefined');
});

function sample(x: number, width: number) {
  const { doc } = new Figure().def('t', 'param', n(0), n(width), n(x));
  const free = findFree(doc, () => undefined);
  const [input] = free;
  if (!input) throw new Error('Missing parameter');
  const rng = createRng(87);
  const probe = perturbFree(free, () => undefined, doc, rng, 1);
  const values = readFree(probe, input)?.map(toNumber);
  expect(readFree(doc, input)?.map(toNumber)).toEqual([0, width, x]);
  expect(values?.slice(0, 2)).toEqual([0, width]);
  return values?.[2];
}

it('samples inward at each end, retaining the signed interior and wide-range steps', () => {
  const z = createRng(87).gaussian();
  expect(sample(0, 124)).toBeGreaterThan(0);
  expect(sample(124, 124)).toBeLessThan(124);
  expect(sample(62, 124)).toBe(62 + FLOOR_DELTA * 124 * z);
  expect(sample(0, 1e8)).toBe(FLOOR_DELTA * 1e8 * Math.abs(z));
});
