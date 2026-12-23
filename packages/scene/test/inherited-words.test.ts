import { describe, expect, it } from 'vitest';
import { parseLabel } from '../src/label-text';
import { plainMath } from '../src/text-box';

/** Words every JavaScript object inherits: they are not entries of the symbol tables. */
const INHERITED = ['constructor', 'toString', 'valueOf', 'hasOwnProperty', 'isPrototypeOf'];

describe('words inherited from Object.prototype are ordinary text (ADR-0273)', () => {
  it('a label reads them literally, alone, after text and as a subscript', () => {
    for (const w of INHERITED) {
      expect(parseLabel(`\\${w}`)).toEqual([{ text: `\\${w}`, pos: 'base' }]);
      expect(parseLabel(`x\\${w}`)).toEqual([{ text: `x\\${w}`, pos: 'base' }]);
      expect(parseLabel(`A_\\${w}`)).toEqual([
        { text: 'A', pos: 'base' },
        { text: `\\${w}`, pos: 'sub' },
      ]);
    }
  });

  it('a formula keeps their name, as for every unknown command', () => {
    for (const w of INHERITED) expect(plainMath(`\\${w}`)).toBe(w);
  });
});

describe('deeply nested formulas (ADR-0273)', () => {
  it('nested roots are read once each', () => {
    const n = 40;
    const tex = '\\sqrt{'.repeat(n) + 'x' + '}'.repeat(n);
    expect(plainMath(tex)).toBe('√(' + '√('.repeat(n - 2) + '√x' + ')'.repeat(n - 1));
  });

  it('nesting beyond the limit does not overflow the stack', () => {
    for (const open of ['^{', '\\sqrt{', '\\frac{', '\\overline{'])
      expect(typeof plainMath(open.repeat(20_000))).toBe('string');
  });
});
