import { expect, it } from 'vitest';
import { boxTex, safeFormula } from '../src/box-tex';
import { exportAs, warningMessages } from '../src/formats';
import { frameOf, REGISTRY } from './helpers/figure';

function outputs(tex: string) {
  const f = frameOf('t = text((0, 0), ' + JSON.stringify('$$' + tex + '$$') + ') [box]');
  return {
    svg: exportAs(f, { format: 'svg' }, REGISTRY),
    png: exportAs(f, { format: 'png', pixelRatio: 2 }, REGISTRY),
    tikz: exportAs(f, { format: 'tikz', standalone: true }, REGISTRY),
    asy: exportAs(f, { format: 'asy', dialect: 'standalone' }, REGISTRY),
    aops: exportAs(f, { format: 'asy', dialect: 'aops' }, REGISTRY),
  };
}

it('keeps valid spaces in TeX fractions and reads them in both image formats', () => {
  const tex = '\\frac {1} {2}';
  const { svg, png, tikz, asy, aops } = outputs(tex);
  expect(safeFormula(tex)).toBe(true);
  expect(safeFormula('\\sqrt {x + y}')).toBe(true);
  expect(boxTex('$$' + tex + '$$').lines).toEqual(['$' + tex + '$']);
  for (const out of [tikz, asy, aops]) {
    expect(out.kind === 'text' && out.text).toContain('$' + tex + '$');
    expect(warningMessages(out)).toEqual([]);
  }
  expect(svg.kind === 'text' && svg.text).toContain('>1/2</tspan>');
  expect(png.kind === 'png' && png.plan.display.labels[0]?.box?.lines).toEqual(['1/2']);
  for (const out of [svg, png])
    expect(warningMessages(out)).toEqual([expect.stringContaining('plain text')]);
});

it.each(['x^2 ^3', 'A_1 _2', "x' ^2", "x'_1^2", 'x^{2}  _1 ^3', 'x^2\t^3', '\\vec{AB}'])(
  'reports a plain reading instead of unsafe TeX for %s',
  (tex) => {
    expect(safeFormula(tex)).toBe(false);
    for (const out of Object.values(outputs(tex))) {
      expect(warningMessages(out)).toContainEqual(expect.stringContaining('plain text'));
      if (out.kind === 'text') expect(out.text).not.toContain('$' + tex + '$');
    }
  },
);
