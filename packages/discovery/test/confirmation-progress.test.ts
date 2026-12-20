/** ADR-0253. Never present an interrupted local test as complete. */
import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { Figure, REGISTRY as registry } from '../../claims/test/helpers/build';
import { makeCandidate } from '../src/candidates';
import { confirmUnits } from '../src/confirm';
import { runFind } from '../src/find';

function stopAt(index: number) {
  const { doc } = new Figure()
    .point('A', 0, 0)
    .point('B', 4, 0)
    .point('C', 1, 3)
    .def('H', 'orthocenter', 'A', 'B', 'C')
    .def('G', 'centroid', 'A', 'B', 'C')
    .def('O', 'circumcenter', 'A', 'B', 'C');
  const job = runFind({ kind: 'find', doc, seed: 12 }, { registry });
  let r = job.next();
  while (!r.done) {
    if (r.value.phase.startsWith('testing ') && r.value.done === index) {
      const end = job.next('stop');
      if (!end.done || end.value.kind !== 'found') throw Error('Expected the partial result');
      return end.value;
    }
    r = job.next();
  }
  throw Error('No such local check');
}

it('only counts tests completed before a stop, even when the stop is in the first test', () => {
  for (const i of [0, 1]) {
    const r = stopAt(i);
    expect(r.stopped).toBe(true);
    expect(r.testsRun).toBe(i);
    expect(r.untested).toBeGreaterThan(0);
    expect(r.caps).toContain(
      'tested ' + String(i) + ' of ' + String(i + r.untested) + ' facts: time budget',
    );
    if (i === 0) {
      expect(r.facts).toHaveLength(0);
      expect(r.unconfirmed).toHaveLength(0);
    }
  }
}, 60000);

it('expands the progress total for individual retries up to the test budget', () => {
  const f = new Figure().point('A', 0, 0).point('B', 2, 0).point('C', 3, 0).point('D', 4, 0);
  const kinds = claimKindRegistry();
  const spec = kinds.get('collinear');
  if (!spec) throw Error('Missing collinearity');
  const make = (s: string) =>
    makeCandidate(
      spec,
      Array.from(s, (p) => ({ id: f.id(p) })),
    );
  const parts = ['ABC', 'ABD', 'ACD', 'BCD'].map(make);
  const group = { ...make('ABCD'), parts, construction: false };
  for (const tests of [3, 5, 8]) {
    const job = confirmUnits(
      {
        job: { kind: 'find', doc: f.doc, seed: 12 },
        env: { registry },
        kinds,
        n: 200,
        tests,
        tag: () => undefined,
        regroup: () => [],
      },
      [group],
    );
    const totals = new Map<number, number>();
    let r = job.next();
    while (!r.done) {
      const p = r.value;
      if (p.phase.startsWith('testing ')) totals.set(p.done, p.total);
      r = job.next();
    }
    const count = Math.min(5, tests);
    expect(r.value.runs).toBe(count);
    expect(r.value.retriesUntested).toBe(5 - count);
    expect(totals.get(0)).toBe(1);
    for (let i = 1; i < count; i++) expect(totals.get(i)).toBe(count);
  }
});
