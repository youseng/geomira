/** Exports of a figure with commands (ADR-0279): what a command makes is drawn and constructed. */
import { describe, expect, it } from 'vitest';
import { documentStyles } from '@geomira/scene/style';
import { toAsymptote } from '../src/asy';
import { toSvg } from '../src/svg';
import { toTikz } from '../src/tikz';
import { figure, frameOf, REGISTRY } from './helpers/figure';

const HEAD = '@version 1\n';
const COMMAND = `command round(A: point, B: point, C: point)
  O = circumcenter(A, B, C)
  result w = circle(O, A)
end
`;
const TRIANGLE = 'A = (0, 0)\nB = (4, 0)\nC = (1, 3)\n';
const used = frameOf(`${HEAD}${COMMAND}${TRIANGLE}w = round(A, B, C)\n`);
const plain = frameOf(`${HEAD}${TRIANGLE}O = circumcenter(A, B, C) [hidden]\nw = circle(O, A)\n`);

describe('a figure that uses a command exports like the figure it stands for', () => {
  it('SVG and TikZ are the same drawing', () => {
    // An object's id is its own: the helper of `plain` takes one more.
    expect(toSvg(used).text).toBe(toSvg(plain).text.replace('data-id="5"', 'data-id="4"'));
    expect(toTikz(used).text).toBe(toTikz(plain).text);
  });

  it('Asymptote constructs the helpers under names of their own', () => {
    const t = toAsymptote(used, REGISTRY, 'standalone').text;
    expect(t).toBe(toAsymptote(plain, REGISTRY, 'standalone').text);
    expect(t).toMatch(/^pair O = gm_circumcenter\(A, B, C\);$/mu);
  });
});

const RINGS = `@version 1
command ring(A: point, r: number)
  O = midpoint(A, A)
  result c = circle(A, r) [color=red, width=3, hidden]
end
A = (0, 0)
c = ring(A, 2)
d = ring(A, 3) [color=blue]
P = ring.O(A, 1)
`;

describe('style of an object made by a command', () => {
  const { doc } = figure(RINGS);
  const style = (name: string) => {
    const o = doc.objects.find((x) => x.name === name);
    if (o === undefined) throw new Error(name);
    return documentStyles(doc).effective(o);
  };

  it('is the style of its step, its own fields first, and never hidden by it', () => {
    expect(style('c')).toEqual({ color: 'red', width: 3 });
    expect(style('d')).toEqual({ color: 'blue', width: 3 });
    expect(style('P')).toEqual({});
  });
});
