import { describe, expect, it } from 'vitest';
import { boxTex, safeFormula } from '../src/box-tex';
import { toAsymptote } from '../src/asy';
import { frameOf, REGISTRY } from './helpers/figure';

describe('commands as bare scripts (ADR-0273)', () => {
  it('a command that TeX reads as several tokens needs braces', () => {
    const several = ['ldots', 'dots', 'cdots', 'cong', 'notin', 'int', 'iff', 'quad', 'qquad'];
    for (const c of [...several, ',', ';', ':', '!']) {
      expect(safeFormula(`x^\\${c}`)).toBe(false);
      expect(safeFormula(`x_\\${c}`)).toBe(false);
      expect(safeFormula(`x^{\\${c}}`)).toBe(true);
      expect(safeFormula(`x \\${c} y`)).toBe(true);
    }
    for (const f of ['x^\\sqrt{2}', 'x_\\overline{AB}', 'x^\\frac{1}{2}'])
      expect(safeFormula(f)).toBe(false);
  });

  it('single symbols and groups stay as they were', () => {
    for (const f of ['90^\\circ', 'x_\\alpha', 'x^\\prime', "x'^\\infty", 'x^{\\sqrt{2}}', 'x^2'])
      expect(safeFormula(f)).toBe(true);
  });

  it('deep nesting falls back to text without a stack overflow', () => {
    const tex = '{'.repeat(20_000) + 'x' + '}'.repeat(20_000);
    expect(safeFormula(tex)).toBe(false);
    expect(boxTex(`$$${tex}$$`).lines).toHaveLength(1);
  });
});

describe('Asymptote loop over dashed edges (ADR-0273)', () => {
  const loopOf = (name: string) => {
    const f = frameOf(
      `@version 1\nA = (0, 0)\nB = (3, 0)\nC = (0, 2)\n${name} = polygon(A, B, C) [dash=dashed]\n`,
    );
    return toAsymptote(f, REGISTRY, 'standalone').text;
  };
  it('its variable does not hide a polygon named i', () => {
    expect(loopOf('i')).toContain(
      'for (int gm_i = 0; gm_i < length(i); ++gm_i) draw(subpath(i, gm_i,',
    );
    expect(loopOf('p')).toContain('for (int i = 0; i < length(p); ++i) draw(subpath(p, i,');
  });
});
