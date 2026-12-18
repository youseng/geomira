/** Additional checks for configurations where a different branch or rounding matters. */
import { expect, it } from 'vitest';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { currentClaims } from '../src/claim-current';
import { ISL_EXAMPLES } from '../src/examples';
import { registry } from './helpers';

function source(code: string) {
  const entry = ISL_EXAMPLES.find((item) => item.title === 'ISL ' + code);
  if (!entry) throw new Error('Missing ' + code);
  return entry.text;
}
function results(text: string) {
  const { doc, diagnostics } = parsePortable(text, registry);
  expect(diagnostics).toEqual([]);
  return [...currentClaims(doc, registry).values()];
}

it.each([
  ['2007 G3', ['∠AQD = ∠CQB']],
  ['2009 G2', ['tangent(l, k)', 'A, B, Q collinear']],
  ['2014 G6', ['F_1 on b', 'K_1 on w_1', 'F_2 on b', 'K_2 on w_2']],
  ['2020 G1', ['CA = CB', 'E on z']],
] as const)('%s satisfies the placement conditions and conclusion exactly', (id, conditions) => {
  const extra = conditions.map((c) => 'claim ' + c).join('\n');
  const actual = results(source(id) + '\n' + extra);
  expect(actual).toHaveLength(conditions.length + 1);
  for (const check of actual) expect(check).toEqual({ value: 'true', rung: 'exact over Q' });
  const { doc } = parsePortable(source(id), registry);
  expect(printPortable(doc)).toMatch(/^# .*rounding.*False.*\n# Move /imu);
  expect(doc.writeUp).not.toContain('rounding');
});

it('2023 G5 keeps the relevant intersection when the triangle is reflected', () => {
  const text = source('2023 G5');
  const reflected = text.replace(/^A = .+$/mu, 'A = (-1.6, -6)');
  expect(reflected).not.toBe(text);
  expect(results(reflected).map((r) => r.value)).toEqual(['true']);
});

it('2023 G8 needs two distinct points on the third circle', () => {
  const claim = source('2023 G8')
    .split('\n')
    .filter((s) => s.startsWith('claim '))
    .join('\n');
  // The same tangent point occurs with both orientation signs.
  const tangent = [
    '@version 1',
    'a = circle((0, 0), 1)',
    'b = circle((2, 0), 1)',
    'C = (3, 0)',
    'C_1 = (2, 1)',
    'C_2 = (2, -1)',
    claim,
  ];
  expect(results(tangent.join('\n')).map((r) => r.value)).toEqual(['undefined']);
  // Only (0, 4) from the pair (0, ±4) lies on the circle through C, C_1, C_2.
  const one = [
    '@version 1',
    'a = circle((-3, 0), 5)',
    'b = circle((3, 0), 5)',
    'C = (-1, 3)',
    'C_1 = (0, 2)',
    'C_2 = (1, 3)',
    claim,
  ];
  expect(results(one.join('\n')).map((r) => r.value)).toEqual(['false']);
});
