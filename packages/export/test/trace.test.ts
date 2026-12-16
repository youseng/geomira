import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { toSvg } from '../src/svg';
import { toAsymptote } from '../src/asy';
import { toTikz } from '../src/tikz';
import { frameOf, REGISTRY } from './helpers/figure';

const demo = readFileSync('tests/fixtures/export-trace/trace.geo', 'utf8');

it('retains the envelope, circular motion and stationary dot in all diagram formats', () => {
  const f = frameOf(demo);
  const items = f.display.items.filter((o) => o.kind === 'trace');
  expect(items.map((o) => o.name).sort()).toEqual(['envelope', 'fixed', 'path_M']);
  const dot = items.find((o) => o.name === 'fixed');
  expect(dot?.paths).toMatchObject([{ kind: 'dot' }]);
  const p = items.find((o) => o.name === 'envelope');
  expect(p?.paths.some((s) => s.kind === 'poly' && s.pts.length > 45)).toBe(true);
  const svg = toSvg(f),
    tikz = toTikz(f),
    asy = toAsymptote(f, REGISTRY, 'standalone');
  for (const format of [svg, tikz, asy]) {
    for (const item of items) expect(format.drawn).toContain(item.id);
    expect(format.text).not.toMatch(/Infinity|NaN|undefined/u);
    expect(format.text).toMatch(/2563c4/iu);
    expect(format.text).toMatch(/c24a23/iu);
  }
  expect(svg.text).toMatch(/<polyline [^>]+stroke="#c24a23"[^>]+stroke-dasharray/iu);
  expect(tikz.text).toContain('% envelope\n\\draw');
  expect(asy.text).toContain('// envelope\ndraw(');
  expect(asy.text).toContain('// fixed\ngm_dot(');
});

it('exports two separate runs across a pole, and respects hidden styles', () => {
  const diagram = 'A=(-2,0)\nB=(2,0)\nD=on(segment(A,B),1/4)\nO=(0,0)\nX=(1/dist(D,O),2)\n';
  const f = frameOf(diagram + 'k=trace(X,D) [color="#1177CC"]');
  const k = f.display.items.find((item) => item.name === 'k');
  expect(k?.paths.length).toBeGreaterThanOrEqual(2);
  const lines = toSvg(f).text.match(/<polyline [^>]+stroke="#1177CC"/giu);
  expect(lines?.length).toBe(k?.paths.length);
  const hidden = frameOf(diagram + 'k=trace(X,D) [hidden, color="#1177CC"]');
  expect(toSvg(hidden).text).not.toMatch(/1177CC/iu);
});
