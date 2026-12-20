import { expect, it } from 'vitest';
import { createRegistry } from '../../packages/kernel/src/registry';
import type { Derivation } from '../../packages/discovery/src/types';
import { readFigure, run } from '../discovery-benchmark/measure';
import { directChecks } from './direct';
import { auditReasons, checkSteps } from './explanations';

const registry = createRegistry();
const cyclic = 'O=(1,0)\nA=(2,0)\nw=circle(O,A)\nB=on(w,69)\nC=on(w,180)\nD=on(w,235)\n';
const free = 'A=(2,0)\nB=(1,1)\nC=(0,0)\nD=(1,-1)\n';

function scan(source: string, claims: string[]) {
  const { doc, goals } = readFigure(
    source + claims.map((x) => 'claim ' + x + '\n').join(''),
    registry,
  );
  const check = directChecks(doc);
  return goals.map((g) => check({ kind: g.kind, args: [], expressions: g.args }));
}

it('flags the direct consequences in either order, including a reversed chord', () => {
  expect(
    scan(cyclic + 'M=midpoint(A,B)\n', [
      'length(B,M,M,A,1)',
      'collinear(B,A,M)',
      'length(O,B,D,O,1)',
      'concyclic(D,C,B,A)',
      'angle_sum(A,B,C,C,D,A,180)',
      'angle_sum(A,B,C,A,D,C,180)',
      'angle_sum(A,B,C,D,C,A,180)',
      'angle_sum(A,B,C,C,D,A,90)',
      'length(B,M,M,A,2)',
    ]),
  ).toEqual([
    'halves',
    'midline',
    'radii',
    'circle',
    'supplement',
    'supplement',
    undefined,
    undefined,
    undefined,
  ]);
});

it('does not infer prior cyclicity from the coordinates or use a later statement', () => {
  const sum = 'angle_sum(A,B,C,C,D,A,180)';
  expect(scan(free, [sum, 'concyclic(A,B,C,D)', sum])).toEqual([
    undefined,
    undefined,
    'supplement',
  ]);
});

it('requires a replay in dependency order with all and only the stated parents', () => {
  const available = new Set(['a', 'b']);
  const x = { rule: 'step', inputs: ['a'], output: 'x' };
  const y = { rule: 'step', inputs: ['x'], output: 'goal' };
  const valid: Derivation = { rule: 'incidence', parents: ['a'], cost: 2, steps: [x, y] };
  const check = (d: Partial<Derivation>) => checkSteps('goal', { ...valid, ...d }, available);
  expect(check({})).toBeUndefined();
  expect(check({ steps: [y] })).toMatch(/input/);
  expect(check({ steps: [x, x, y] })).toMatch(/repeated/);
  expect(check({ steps: [x] })).toMatch(/conclusion/);
  expect(check({ parents: ['gone'] })).toMatch(/missing/);
  expect(check({ parents: ['a', 'b'] })).toMatch(/unused/);
});

it('replays later pages and detects a truncated construction list', () => {
  const { doc } = readFigure(cyclic, registry);
  const result = run(doc, registry).result;
  const report = auditReasons(doc, registry, result);
  expect(report.checked).toBeGreaterThan(0);
  expect(report.errors).toEqual([]);
  expect(report.groups.upper.supplement).toBe(0);
  expect(report.groups.hidden.supplement).toBeGreaterThan(0);
  const broken = { ...result, construction: { ...result.construction, shown: [] } };
  expect(auditReasons(doc, registry, broken).errors).toContain('missing hidden entries');
}, 60000);
