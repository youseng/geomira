import { expect, it } from 'vitest';
import { firstError, parseOk } from './helpers/lang';

const base = '@version 1\nA=(-1,0)\nB=(2,0)\nC=(0,2)\n';

it('a missing pair of parentheses preserves all the points, in a definition and at the prompt', () => {
  for (const input of ['H = orthocenter ABC', 'orthocenter ABC']) {
    const { hint } = firstError(base + input);
    expect(hint).toContain('orthocenter(ABC)');
    expect(hint).not.toContain('orthocenter(A)');
    expect(hint).not.toContain('orthocenter *');
    const repaired = hint.match(/orthocenter\([^)]*\)/u)?.[0];
    if (!repaired) throw new Error(hint);
    expect(parseOk(base + 'H = ' + repaired).objects.at(-1)?.name).toBe('H');
  }
});

it('a repair respects point subscripts, primes and the end of the argument run', () => {
  const prelude = "@version 1\nA_1=(-1,0)\nB'=(2,0)\nC=(0,2)\n";
  const { hint } = firstError(prelude + "O = circumcenter A_1B'C [color=red]");
  expect(hint).toContain("circumcenter(A_1B'C)");
  expect(hint).not.toContain('color');
  expect(firstError(base + 'M = midpoint AB').hint).toContain('midpoint(AB)');
  const prompt = firstError(base + 'orthocenter A B C').hint;
  expect(prompt).toBe('write H = orthocenter(A, B, C)');
  expect(parseOk(base + prompt.slice('write '.length)).objects.at(-1)?.name).toBe('H');
});
