import { expect, it } from 'vitest';
import { createRegistry } from '../../packages/kernel/src/registry';
import { readFigure } from '../discovery-benchmark/measure';
import { inspectLink } from './precision';

const registry = createRegistry();
function inspect(text: string, statement: string) {
  const { doc, goals } = readFigure(text + '\nclaim ' + statement, registry);
  const g = goals[0];
  if (!g) throw new Error('missing fixture');
  return inspectLink(
    doc,
    registry,
    { kind: g.kind, objects: [], key: '', args: [], expressions: g.args },
    1,
  );
}
const circle = 'O=(0,0)\nA=on(circle(O,1),60)\n';
it('checks the drawing and the same 50 independent successful samples', () => {
  const r = inspect(circle + 'B=on(circle(O,1),75)', 'length(O,A,O,B,1)');
  expect(r.failure).toBeUndefined();
  expect(r.tally).toEqual({ consistent: 51, unavailable: 0, undefined: 0, excluded: 0 });
});
it('distinguishes ordinary success from an interval conflict', () => {
  const r = inspect(circle + 'B=on(circle(O,1.000000000001),75)', 'length(O,A,O,B,1)');
  expect(r.failure).toBeUndefined();
  expect(r.tally.excluded).toBe(51);
});
it('keeps an ordinary failure even when no audit samples qualify', () => {
  const r = inspect('A=(0,0)\nB=(2,0)\nC=(0,4)', 'length(A,B,A,C,1)');
  expect(r.failure).toContain('current false');
  expect(r.tally.consistent).toBe(0);
});
