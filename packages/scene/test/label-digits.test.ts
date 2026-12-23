import { describe, expect, it } from 'vitest';
import { labelOf } from '../src/style';
import { parseLabel } from '../src/label-text';

const base = (text: string) => ({ text, pos: 'base' });
const sub = (text: string) => ({ text, pos: 'sub' });

describe('subscripts of several digits (ADR-0273)', () => {
  it('a name with an index above 9 has its whole index as the subscript', () => {
    expect(labelOf('X_200', {}, 'point')?.runs).toEqual([base('X'), sub('200')]);
    expect(parseLabel('V_11')).toEqual([base('V'), sub('11')]);
    expect(parseLabel("A_12'")).toEqual([base('A'), sub('12'), base('′')]);
    expect(parseLabel('ω_10')).toEqual([base('ω'), sub('10')]);
    expect(parseLabel('A_12B_3')).toEqual([base('A'), sub('12'), base('B'), sub('3')]);
  });

  it('braces, letters and separated digits read as before', () => {
    expect(parseLabel('X_{200}')).toEqual([base('X'), sub('200')]);
    expect(parseLabel('X_{2}00')).toEqual([base('X'), sub('2'), base('00')]);
    expect(parseLabel('M_ab')).toEqual([base('M'), sub('a'), base('b')]);
    expect(parseLabel('A_1 2')).toEqual([base('A'), sub('1'), base(' 2')]);
    expect(parseLabel('x^10')).toEqual([base('x'), { text: '1', pos: 'sup' }, base('0')]);
  });
});
