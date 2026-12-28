import { expect, it } from 'vitest';
import { toAsymptote } from '../src/asy';
import { toSvg } from '../src/svg';
import { toTikz } from '../src/tikz';
import { frameOf, REGISTRY } from './helpers/figure';

it('exports each swapped label once while retaining the construction identities', () => {
  const f = frameOf(`@version 1
@layer image = image(f, main)
A = (-1, 3)
B = (-4, -1)
C = (3, -1)
f = sqrt_bc(A,B,C)`);
  const svg = toSvg(f).text;
  expect(svg).toContain('data-name="C*"');
  expect(svg.match(/<text\b/gu)).toHaveLength(3);
  expect(svg.match(/<tspan [^>]*dy="-[^"]+">\*<\/tspan>/gu)).toHaveLength(2);
  for (const [base, other] of [
    ['B', 'C'],
    ['C', 'B'],
  ] as const) {
    expect(svg.split(base + '/' + other + '</tspan><tspan')).toHaveLength(2);
    for (const target of [toTikz(f), toAsymptote(f, REGISTRY, 'standalone')]) {
      expect(target.text.split('$' + base + '/' + other + '^{*}$')).toHaveLength(2);
    }
  }
});
