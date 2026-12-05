import { describe, expect, it } from 'vitest';
import { frameOf, REGISTRY } from './helpers/figure';
import { toSvg } from '../src/svg';
import { toTikz } from '../src/tikz';
import { toAsymptote } from '../src/asy';
import { pngPlan } from '../src/png';

describe('export a lecture figure with only annotations', () => {
  const frame = frameOf('@version 1\n@stroke "#be4362" 5 -1 2 0 3 2 1\n@stroke "#2468ad" 1 1 1');
  it('keeps both the line and a fine dot in SVG and the PNG display list', () => {
    const svg = toSvg(frame).text;
    expect(svg).toMatch(/<polyline [^>]*stroke="#BE4362"[^>]*stroke-width="5"/u);
    expect(svg).toMatch(/<circle [^>]*r="0.5" fill="#2468AD"[^>]*stroke="none"/u);
    expect(pngPlan(frame).drawn).toEqual([-1, -2]);
  });
  it('writes a numeric path and filled dot to both typesetting formats', () => {
    const tikz = toTikz(frame).text;
    expect(tikz).toContain('line width=3.75bp');
    expect(tikz).toContain('circle[radius=0.375bp]');
    const asy = toAsymptote(frame, REGISTRY, 'standalone').text;
    expect(asy).toContain('linewidth(3.75)');
    expect(asy).toContain('fill(circle(');
  });
});
