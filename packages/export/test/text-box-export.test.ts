/**
 * Text boxes in the exports (ADR-0085): TikZ and Asymptote write the prose escaped and the
 * formulas as math (only formulas surely valid TeX: any other is written as its plain reading),
 * line by line, with the box's font, size, colours and width; SVG writes the plain lines over
 * the background. Plain texts are exported as before.
 */
import { describe, expect, it } from 'vitest';
import { toAsymptote } from '../src/asy';
import { boxTex, safeFormula } from '../src/box-tex';
import { toSvg } from '../src/svg';
import { toTikz } from '../src/tikz';
import { frameOf, REGISTRY } from './helpers/figure';

const DOC = `@version 1
A = (0, 0)
B = (4, 0)
t = text((-2, 2), "Area = $$\\\\pi r^2$$\\n[1] half: $$\\\\frac{1}{") [color=blue, box, font=serif, size=20, fill=yellow, box_width=180]
u = text((1, -1), "plain M_a")
`;

describe('safeFormula and boxTex', () => {
  it('accepts formulas of the listed characters and commands', () => {
    for (const f of [
      '\\pi r^2',
      'a_1 + a_{12}',
      "x'^2",
      '\\frac{a+b}{2}',
      '\\sqrt{2}',
      '\\angle ABC = 90^\\circ',
      '{}^2',
      '\\mathbb{R}',
      '\\{x\\}',
    ])
      expect(safeFormula(f), f).toBe(true);
  });

  it('refuses anything not surely valid', () => {
    for (const f of [
      '',
      ' ',
      'x^^2',
      'x^2^3',
      "x^2'",
      'x_1_2',
      "x'_1'",
      "x_2'",
      '\\frac{1}',
      '\\frac{1}{',
      '{',
      '}',
      'x^',
      '\\unknown',
      '\\left( x \\right)',
      '#',
      '%',
      '&',
      '$',
      '~',
      '\\text{a}',
      '\\\\',
      'a\nb',
      '\\degree',
    ])
      expect(safeFormula(f), f).toBe(false);
  });

  it('writes prose escaped, safe formulas as math, unsafe ones as their plain reading', () => {
    expect(boxTex('Area = $$\\pi r^2$$').lines).toEqual(['Area = $\\pi r^2$']);
    expect(boxTex('a\nb').lines).toEqual(['a', 'b']);
    expect(boxTex('').lines).toEqual(['']);
    expect(boxTex('x = $$\\frac{1}{').lines).toEqual(['x = \\$\\$\\textbackslash{}frac\\{1\\}\\{']);
    const unsafe = boxTex('$$x^^2$$');
    expect(unsafe.lines.join('')).not.toContain('$x^^2$');
    expect(unsafe.lines.join('')).toContain('x');
  });
});

describe('a text box in TikZ, Asymptote and SVG', () => {
  it('TikZ: a node hanging from its corner, font, width, fill, lines broken with \\\\{}', () => {
    const t = toTikz(frameOf(DOC)).text;
    const line = t.split('\n').find((l) => l.endsWith('% text box t')) ?? '';
    expect(line).toMatch(
      /^\\node\[anchor=north west, inner sep=[0-9.]+bp, align=left, text width=135bp, fill=gmc\d+, font=\\rmfamily\\fontsize\{15\}\{19\.5\}\\selectfont, text=gmc\d+\] at /u,
    );
    expect(line).toContain('{Area = $\\pi r^2$\\\\{}[1] half: ');
    expect(t).toMatch(/\{plain M\\textsubscript\{a\}\}; % label of u$/mu);
  });

  it('TikZ: an empty line is \\mbox{}, never a line break with no line to end (pdflatex refuses)', () => {
    const doc = `@version 1
v = text((0, 0), "one\\n\\ntwo\\n") [box]
`;
    const line =
      toTikz(frameOf(doc))
        .text.split('\n')
        .find((l) => l.endsWith('% text box v')) ?? '';
    expect(line).toContain('{one\\\\{}\\mbox{}\\\\{}two\\\\{}\\mbox{}}');
    expect(line).not.toMatch(/\\\\\{\}\\\\/u);
  });

  it('Asymptote: a minipage label with its fill', () => {
    const a = toAsymptote(frameOf(DOC), REGISTRY, 'standalone').text;
    const line = a.split('\n').find((l) => l.endsWith('// text box t')) ?? '';
    expect(line).toMatch(
      /^label\(minipage\("\\rmfamily\\fontsize\{15\}\{19\.5\}\\selectfont\\mbox\{\}Area = \$\\pi r\^2\$\\newline\\mbox\{\}\[1\] half: /u,
    );
    expect(line).toMatch(
      /, 135bp\), \([-0-9., ]+\), \(1, -1\), gmc\d+, Fill\([0-9.]+bp, [0-9.]+bp, gmc\d+\)\); \/\/ text box t$/u,
    );
  });

  it('SVG: the background and the plain lines, upright, in the box font', () => {
    const s = toSvg(frameOf(DOC)).text;
    expect(s).toMatch(
      /<g data-id="\d+" font-family="serif" font-size="20" font-style="normal"><rect [^>]*fill="#[0-9A-Fa-f]{6}"/u,
    );
    expect(s).toContain('>Area = π r²</tspan>');
    // 180 px at 20 px: 16 estimated characters a line, wrapped at spaces.
    expect(s).toContain('>[1] half:</tspan>');
    expect(s).toContain('>$$\\frac{1}{</tspan>');
  });

  it('warns about characters TeX cannot write, as for any label', () => {
    const doc = `@version 1\nt = text((0, 0), "café") [box]\n`;
    const w = toTikz(frameOf(doc)).warnings;
    expect(w).toContainEqual({ kind: 'character', object: 't', char: 'é', codePoint: 0xe9 });
  });
});
