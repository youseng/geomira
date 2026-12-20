/** ADR-0154. A configured limit is distinct from a limit actually reached. */
import { expect, it } from 'vitest';
import { Figure, REGISTRY as registry } from '../../claims/test/helpers/build';
import { find, runFind } from '../src/find';
import { capLines } from '../src/text';
import { type FindOutcome } from '../src/types';

const { doc } = new Figure().point('A', 0, 0).point('B', 1, 0).point('C', 3, 4);
function read(r: FindOutcome) {
  if (r.kind !== 'found') throw Error(r.kind);
  const limits = r.limits;
  expect(limits).toBeInstanceOf(Array);
  return { text: limits?.join(' ') ?? '', caps: r.caps };
}
it('shows the actual first look, recognition, theorem, and auxiliary limits for this run', () => {
  const budget = {
    triangleLimit: 2,
    centerLimit: 20,
    matchLimit: 3,
    patternLimit: 67,
    factLimit: 12,
    probeLimit: 15,
    inlineLimit: 375,
    tests: 10,
    n: 8,
    results: 6,
  };
  const { text, caps } = read(find({ kind: 'find', doc, seed: 154, budget }, { registry }));
  for (const phrase of [
    'starting with 1,000',
    '2 base triangles',
    '256 candidate triples',
    '20 standard positions',
    '163 nearby points',
    '3 point matches',
    '67 patterns',
    '12 facts',
    '15 point pairs',
    '375 auxiliary candidates',
    '10 local tests',
    '8 samples',
    '6 results',
  ])
    expect(text).toContain(phrase);
  expect(caps).toContain('calculated 20 of 215 standard point positions (limit reached)');
  expect(caps.join(' ')).not.toContain('2 base triangles');
});
it('states the same defaults when interrupted, with no implied number of completed tests', () => {
  const job = runFind({ kind: 'find', doc, seed: 17 }, { registry });
  expect(job.next().done).toBe(false);
  const ended = job.next('stop');
  if (!ended.done) throw Error('still running');
  const { text, caps } = read(ended.value);
  for (const phrase of [
    '20,000 candidates',
    '2,000,000 tuples',
    '24 base triangles',
    '5,160 standard positions',
    '41,408 nearby points',
    '128 point matches',
    '4,000 patterns',
    '30 marks per circle for angles and additional parallel chords',
    '64 facts',
    '120 point pairs',
    '20,000 auxiliary candidates',
    '60 local tests',
    '200 samples',
    '30 tangents per circle',
    '900 line pairs per round for reflected tangents',
    '8 refinements per motion',
    '128 scales',
    '16 pairs',
    '64 bits',
    '50 results',
  ])
    expect(text).toContain(phrase);
  expect(caps).toEqual(['stopped at the time budget']);
});

it('reports the screened count without a spurious total if counting was interrupted', () => {
  const r = find({ kind: 'find', doc, seed: 254 }, { registry });
  if (r.kind !== 'found') throw Error(r.kind);
  const kinds = [0, 1000].map((checked) => ({
    kind: 'dangle',
    checked,
    total: 0,
    more: true,
    exact: false,
    stop: 'time' as const,
  }));
  const caps = capLines({ ...r, kinds, stopped: true });
  expect(caps).toContain('checked 0 dangle candidates (total unknown, time budget)');
  expect(caps).toContain('checked 1,000 dangle candidates (total unknown, time budget)');
  expect(caps.join(' ')).not.toContain('more than 0');
});
