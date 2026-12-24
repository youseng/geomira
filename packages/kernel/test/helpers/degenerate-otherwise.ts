import { FloatField } from '@geomira/num/float-field';
import { expect } from 'vitest';
import { call } from '../../src/expr';
import { num, pt } from './doc';
import { A, B, C, FIELDS, at, line, plain, reason } from './degenerate';

const missing = line(A, A);
const l = line(B, C);
/** The lines y = 0 and y = 1 meet at infinity. */
const far = call('intersect', [line(pt(0, 0), pt(1, 0)), line(pt(0, 1), pt(1, 1))]);

export const OTHERWISE_CASES = {
  otherwise: {
    'x Undefined → y': () => {
      for (const F of FIELDS) {
        expect(plain(F, at(F, 'otherwise', missing, l))).toEqual(plain(F, at(F, 'line', B, C)));
        expect(plain(F, at(F, 'otherwise', far, A))).toEqual(plain(F, at(F, 'otherwise', A, B)));
        expect(at(F, 'otherwise', A, far).kind).toBe('point');
      }
    },
    'x and y Undefined → Undefined, with the reason of x': () => {
      const both = at(FloatField, 'otherwise', missing, call('div', [num(1), num(0)]));
      expect(reason(both)).toBe(reason(at(FloatField, 'line', A, A)));
    },
    'x Inexact → Inexact': () => {
      const [exact] = FIELDS.filter((F) => F.kind !== 'float');
      if (exact === undefined) throw new Error('no exact field');
      const root = call('sqrt', [num(2)]);
      expect(at(exact, 'sqrt', num(2)).kind).toBe('inexact');
      expect(at(exact, 'otherwise', root, num(1)).kind).toBe('inexact');
    },
  },
};
