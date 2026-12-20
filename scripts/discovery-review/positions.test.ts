/** A special position is a single placement. Reopen the actual decimal document. */
import { expect, it } from 'vitest';
import { createRegistry } from '../../packages/kernel/src/registry';
import { hunt } from '../../packages/discovery/src/hunt';
import { readFigure } from '../discovery-benchmark/measure';
import { checkPosition, positionCounts } from './positions';

const registry = createRegistry();
const { doc } = readFigure(
  `A=(1,5)
B=(-3,0)
C=(4,1)
O=circumcenter(A,B,C)
H=orthocenter(A,B,C)
M=midpoint(B,C)`,
  registry,
);
function first() {
  const result = hunt({ kind: 'hunt', doc, seed: 12035 }, { registry });
  if (result.kind !== 'positions' || !result.positions[0]) throw Error('missing position');
  return result.positions[0];
}

it('validates each claim in a position again after a document round trip', () => {
  const p = first();
  expect(checkPosition(registry, doc, p)).toEqual([]);
  expect(checkPosition(registry, p.doc, p)).toContain('already true or undefined');
  expect(checkPosition(registry, doc, { ...p, doc })).toContain('new relation did not survive');
  const counts = positionCounts(doc, registry);
  expect(counts.positions).toBeGreaterThan(0);
  expect(counts.facts).toBeGreaterThanOrEqual(counts.positions);
  expect(counts.failures).toEqual([]);
});

it('rejects an incorrect evidence label and a missing target', () => {
  const p = first();
  expect(checkPosition(registry, doc, { ...p, facts: [] })).toContain('missing target');
  const facts = p.facts.map((f) => ({ ...f, rung: 'other' }));
  expect(checkPosition(registry, doc, { ...p, facts })).toContain('wrong evidence');
});

it('reports an assumption dropped from the placement and a missing object', () => {
  const p = first();
  const original = readFigure(
    'A=(1,5)\nB=(-3,0)\nC=(4,1)\nO=circumcenter(A,B,C)\nH=orthocenter(A,B,C)\nM=midpoint(B,C)\nG=centroid(A,B,C)\nassume acute(A,B,C)',
    registry,
  );
  const errors = checkPosition(registry, original.doc, p);
  expect(errors).toContain('lost object');
  expect(errors).toContain('lost hypothesis');
});

it('counts an empty result without awarding a relation', () => {
  const empty = readFigure('A=(0,0)', registry);
  expect(positionCounts(empty.doc, registry)).toEqual({
    targets: 0,
    positions: 0,
    facts: 0,
    failures: [],
  });
});
