/** ADR-0131. Derived values can switch a local identity without an explicit selector. */
import { testClaim } from '@geomira/claims/job';
import { expect, it } from 'vitest';
import { Figure, c, n } from '../../claims/test/helpers/build';
import { find } from '../src/find';
import { withFact } from '../src/local-check';
import { REGISTRY as registry, show } from './helpers';

function reported(f: Figure) {
  const r = find({ kind: 'find', doc: f.doc, seed: 265 }, { registry });
  if (r.kind !== 'found') throw new Error(r.kind);
  const links = r.facts.flatMap((x) => x.chain ?? [x]);
  const lists = [
    r.construction,
    ...r.facts.flatMap((x) => (x.consequences ? [x.consequences] : [])),
  ];
  return [...links, ...lists.flatMap((x) => [...x.shown, ...(x.remaining ?? [])])].map((x) =>
    show(f.doc, x),
  );
}

function audit(f: Figure, kind: string, labels: string, seed: number) {
  const data = { kind, args: Array.from(labels, (k) => ({ id: f.id(k) })) };
  const { doc, id } = withFact(f.doc, data);
  const outcome = testClaim(
    { kind: 'testClaim', regime: 'local', doc, claim: id, n: 50, seed },
    { registry },
  );
  if (outcome.kind !== 'verdict') throw new Error(outcome.kind);
  return outcome.verdict.tally;
}

function rotation(y: string) {
  return new Figure()
    .point('A', 0, 0)
    .point('B', 1, 0)
    .point('C', '0.5', y)
    .def('X', 'rotate', 'B', 'A', c('angle', 'B', 'A', 'C'));
}

it('an unsigned angle in a rotation can change the direction of the image', () => {
  const f = rotation('0.075');
  expect(audit(f, 'collinear', 'ACX', 18)).toMatchObject({ true: 48, false: 2 });
  expect(reported(f)).not.toContain('collinear(A, C, X)');
});
it('guards the same rotation even when the proposed conclusion is a directed angle', () => {
  const found = reported(rotation('0.07'));
  expect(found).not.toContain('dangle(1, B, A, X, B, A, C)');
  expect(found).toContain('dangle(1, A, B, X, B, X, A)');
});
it('a glider can leave its clamped endpoint even after 200 successes in exact arithmetic', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 1, 0)
    .def('X', 'on', c('segment', 'A', 'B'), n('-0.06'));
  expect(audit(f, 'equal', 'AX', 19)).toMatchObject({ true: 49, false: 1 });
  const found = reported(f);
  expect(found).not.toContain('equal(A, X)');
  expect(found.filter((x) => x.startsWith('length('))).toEqual([]);
});
it('still accepts a direction constructed using a fixed rotation of the right sign', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 1, 0)
    .def('Y', 'rotate', 'B', 'A', n(30))
    .def('X', 'rotate', 'B', 'A', c('angle', 'B', 'A', 'Y'));
  expect(reported(f)).toContain('equal(Y, X)');
});
