/** Actual figures from the manual. A hyperbola must not be joined across the gap. */
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { toAsymptote } from '../src/asy';
import { toSvg } from '../src/svg';
import { toTikz } from '../src/tikz';
import { frameOf, REGISTRY } from './helpers/figure';

const example = (name: string) => frameOf(readFileSync('examples/manual/' + name + '.geo', 'utf8'));
const group = (svg: string, name: string) =>
  svg.split('<g data-id=').find((g) => g.includes('data-name="' + name + '"')) ?? '';
function lines(src: string, header: string, prefix: string) {
  const all = src.split('\n');
  const start = all.indexOf(header + ' h');
  if (start < 0) throw new Error('missing h');
  const rest = all.slice(start + 1);
  const end = rest.findIndex((line) => line.startsWith(header + ' '));
  return (end < 0 ? rest : rest.slice(0, end)).filter((l) => l.startsWith(prefix));
}

it('the focal hyperbola has two drawn branches in SVG, TeX and both Asymptote dialects', () => {
  const frame = example('confocal');
  const svg = toSvg(frame).text;
  const branches = group(svg, 'h').match(/<polyline /gu);
  expect(branches).toHaveLength(2);
  expect(group(svg, 'e').match(/<polygon /gu)).toHaveLength(1);
  const tex = toTikz(frame).text;
  expect(lines(tex, '%', '\\draw')).toHaveLength(2);
  for (const target of ['standalone', 'aops'] as const) {
    const asy = toAsymptote(frame, REGISTRY, target).text;
    expect(lines(asy, '//', 'draw(')).toHaveLength(2);
    expect(asy).not.toMatch(/NaN|Infinity/u);
  }
  expect(svg + tex).not.toMatch(/NaN|Infinity/u);
});

it('a parabola remains a single open curve and the circular midpoints are distinct', () => {
  const q = group(toSvg(example('parabola')).text, 'q');
  expect(q.match(/<polyline /gu)).toHaveLength(1);
  const arcs = toSvg(example('arc-halves')).text;
  for (const name of ['M', 'N']) expect(group(arcs, name)).toContain('<circle ');
  expect(group(arcs, 'M')).not.toEqual(group(arcs, 'N'));
});
