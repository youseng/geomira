import { describe, expect, it } from 'vitest';
import { findObjectByName } from '@geomira/kernel/document';
import { print } from '../src/print';
import { firstError, parseOk } from './helpers/lang';

/**
 * ADR-0085: a text box is a text with the style attributes `box` (a flag), `font` (sans, serif,
 * mono), `size` (px, 6 to 96), `fill` (a colour) and `box_width` (px, 40 to 2000); texts
 * without them read and print as before.
 */
describe('the text box style attributes (ADR-0085)', () => {
  it('parse on definitions and style lines and print back after digits', () => {
    const t = [
      '@version 1',
      'A = (0, 0)',
      't = text((1, 2), "Area = $$\\\\pi r^2$$\\nwhere r = 1") [color=blue, box, font=serif, size=20, fill="#ffffcc", box_width=180]',
      'u = text(A, "M_a")',
      'v = text((0, 1), "x")',
      'style v [box=false, font=mono]',
      '',
    ].join('\n');
    const doc = parseOk(t);
    expect(findObjectByName(doc, 't')?.style).toEqual({
      color: 'blue',
      box: true,
      font: 'serif',
      size: 20,
      fill: '#ffffcc',
      boxWidth: 180,
    });
    expect(findObjectByName(doc, 'u')?.style).toEqual({});
    expect(findObjectByName(doc, 'v')?.style).toEqual({ box: false, font: 'mono' });
    const printed = print(doc);
    expect(printed).toContain(
      't = text((1, 2), "Area = $$\\\\pi r^2$$\\nwhere r = 1") [color=blue, box, font=serif, size=20, fill="#ffffcc", box_width=180]',
    );
    expect(printed).toContain('u = text(A, "M_a")\n');
    expect(printed).toContain('v = text((0, 1), "x") [box=false, font=mono]');
    expect(print(parseOk(printed))).toBe(printed);
  });

  it('a named fill colour prints as a word', () => {
    const doc = parseOk('@version 1\nt = text((0, 0), "x") [box, fill=yellow]\n');
    expect(print(doc)).toContain('[box, fill=yellow]');
  });

  it('refuses an unknown font, a size or width out of range, with the reason', () => {
    expect(firstError('@version 1\nt = text((0, 0), "x") [font=comic]').message).toMatch(
      /font is sans, serif, mono/u,
    );
    expect(firstError('@version 1\nt = text((0, 0), "x") [size=200]').message).toMatch(/size/u);
    expect(firstError('@version 1\nt = text((0, 0), "x") [size=5]').message).toMatch(/size/u);
    expect(firstError('@version 1\nt = text((0, 0), "x") [box_width=10]').message).toMatch(
      /box_width/u,
    );
  });
});
