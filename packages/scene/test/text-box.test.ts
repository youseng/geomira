/**
 * Text boxes (ADR-0085): the split into prose and `$$…$$` formulas (an incomplete formula
 * stays prose, never lost), the plain reading of a formula for surfaces without TeX, the
 * estimated wrapping, and the scene's placement of a box at its top-left corner.
 */
import { describe, expect, it } from 'vitest';
import { layout } from '../src/display';
import {
  boxExtent,
  boxSegments,
  plainBoxText,
  plainMath,
  textBoxStyle,
  wrapLines,
} from '../src/text-box';
import type { View } from '../src/viewport';
import { Doc } from './helpers/docs';

const view: View = { viewport: { cx: 0, cy: 0, zoom: 50 }, size: { width: 400, height: 300 } };

describe('boxSegments', () => {
  it('splits prose and formulas in order', () => {
    expect(boxSegments('Area = $$\\pi r^2$$ here')).toEqual([
      { kind: 'prose', text: 'Area = ' },
      { kind: 'math', tex: '\\pi r^2' },
      { kind: 'prose', text: ' here' },
    ]);
    expect(boxSegments('$$a$$$$b$$')).toEqual([
      { kind: 'math', tex: 'a' },
      { kind: 'math', tex: 'b' },
    ]);
  });

  it('an unclosed $$ is prose from there on, character for character', () => {
    const text = 'x = $$\\frac{1}{';
    expect(boxSegments(text)).toEqual([{ kind: 'prose', text }]);
    expect(plainBoxText(text)).toBe(text);
    expect(boxSegments('a $$b$$ c $$d')).toEqual([
      { kind: 'prose', text: 'a ' },
      { kind: 'math', tex: 'b' },
      { kind: 'prose', text: ' c $$d' },
    ]);
  });

  it('an empty formula is prose; the empty string has no segment', () => {
    expect(boxSegments('a $$ $$ b')).toEqual([{ kind: 'prose', text: 'a $$ $$ b' }]);
    expect(boxSegments('')).toEqual([]);
  });

  it('the segments always join back to the string (no text is lost)', () => {
    const cases = ['', '$$', '$$$', '$$$$', 'a$$b$$c', '$$x$$', 'line\n$$y^2$$\nend', '$$a$$ $$'];
    for (const t of cases) {
      const joined = boxSegments(t)
        .map((s) => (s.kind === 'prose' ? s.text : `$$${s.tex}$$`))
        .join('');
      expect(joined, t).toBe(t);
    }
  });
});

describe('plainMath', () => {
  it('reads commands, scripts, fractions and roots', () => {
    expect(plainMath('\\pi r^2')).toBe('π r²');
    expect(plainMath('a_1 + a_{12}')).toBe('a₁ + a₁₂');
    expect(plainMath('\\frac{a+b}{2}')).toBe('(a+b)/2');
    expect(plainMath('\\sqrt{2}')).toBe('√2');
    expect(plainMath('\\sqrt{x+1}')).toBe('√(x+1)');
    expect(plainMath('\\angle{ABC} = 90^\\circ')).toBe('∠ABC = 90°');
    expect(plainMath('x^{ab}')).toBe('x^(ab)');
    expect(plainMath('\\text{if} x \\le 1')).toBe('if x ≤ 1');
    expect(plainMath('\\unknown')).toBe('unknown');
  });

  it('is total on unbalanced input', () => {
    for (const t of ['{', '}', '\\', '^', '_', '\\frac{1}{', '\\sqrt']) {
      expect(typeof plainMath(t), t).toBe('string');
    }
  });
});

describe('wrapLines and boxExtent', () => {
  it('breaks at line breaks; wraps at spaces within the width; cuts a long word', () => {
    expect(wrapLines('a\nb', 16, null)).toEqual(['a', 'b']);
    // 16 px font: 8.8 px per character, 100 px → 11 characters.
    expect(wrapLines('hello there world', 16, 100)).toEqual(['hello there', 'world']);
    expect(wrapLines('abcdefghijklmnopqrstuvw', 16, 100)).toEqual([
      'abcdefghijk',
      'lmnopqrstuv',
      'w',
    ]);
    expect(wrapLines('x', 16, 1)).toEqual(['x']);
  });

  it('extent: the width when given, else the longest line; padding included', () => {
    const s = { font: 'sans', size: 10, fill: null, width: null } as const;
    const e = boxExtent(['abcd', 'ab'], s);
    expect(e.width).toBeCloseTo(4 * 5.5 + 6, 9);
    expect(e.height).toBeCloseTo(2 * 13 + 6, 9);
    expect(boxExtent(['a'], { ...s, width: 50 }).width).toBe(56);
  });

  it('textBoxStyle: null for a plain text; defaults for a box', () => {
    expect(textBoxStyle({})).toBeNull();
    expect(textBoxStyle({ box: false })).toBeNull();
    expect(textBoxStyle({ box: true })).toEqual({
      font: 'sans',
      size: 16,
      fill: null,
      width: null,
    });
    expect(
      textBoxStyle({ box: true, font: 'mono', size: 12, fill: 'yellow', boxWidth: 90 }),
    ).toEqual({ font: 'mono', size: 12, fill: 'yellow', width: 90 });
  });
});

describe('a text box in the scene', () => {
  const doc = (style: object) => {
    const t = new Doc().point('A', 0, 0);
    return t.add('t', t.call('text', 'A', { kind: 'str', value: 'Area = $$\\pi r^2$$' }), {
      style,
    });
  };

  it('is placed with its top-left corner at the anchor, its plain reading as runs', () => {
    const d = layout(doc({ box: true, boxWidth: 120 }).scene(), view);
    const t = d.items.find((i) => i.name === 't');
    const l = d.labels.find((x) => x.id === t?.id);
    expect(l?.at).toEqual({ x: 200, y: 150 });
    expect([l?.align, l?.baseline]).toEqual(['left', 'top']);
    expect(l?.text).toBe('Area = $$\\pi r^2$$');
    expect(l?.runs.map((r) => r.text).join('')).toBe('Area = π r²');
    expect(l?.box?.style).toEqual({ font: 'sans', size: 16, fill: null, width: 120 });
    expect(l?.box?.lines).toEqual(['Area = π r²']);
  });

  it('an empty box is listed, not drawn, as any empty text; a plain text does not change', () => {
    const t = new Doc().point('A', 0, 0);
    t.add('e', t.call('text', 'A', { kind: 'str', value: '' }), { style: { box: true } });
    t.add('p', t.call('text', 'A', { kind: 'str', value: 'M_a' }));
    const d = layout(t.scene(), view);
    const byName = (n: string) => d.labels.find((x) => x.id === t.id(n));
    expect(byName('e')).toBeUndefined();
    expect(t.scene().unavailable.find((u) => u.name === 'e')?.reason).toMatch(/empty/u);
    expect(byName('p')?.box).toBeUndefined();
    expect(byName('p')?.runs.map((r) => r.pos)).toEqual(['base', 'sub']);
  });
});

it('skips TeX spaces before mandatory arguments, including scripts and nested groups', () => {
  for (const tex of ['\\frac {1}{2}', '\\frac 1 2', '\\frac{1} {2}', '\\dfrac \t{1}\n{2}'])
    expect(plainMath(tex), tex).toBe('1/2');
  expect(plainMath('\\sqrt {x+1}')).toBe('√(x+1)');
  expect(plainMath('x^ {2} + y_ 1')).toBe('x² + y₁');
  expect(plainMath('\\frac {AB} {\\sqrt {x+y}}')).toBe('(AB)/(√(x+y))');
  expect(plainMath('\\text {if we know} x')).toBe('if we know x');
});
