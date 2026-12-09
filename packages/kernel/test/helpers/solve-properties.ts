/**
 * Property tests of solve and unknown (ADR-0087), spread into tools.property.test.ts: solve
 * agrees with the condition tools where both apply, and every root it returns satisfies its
 * condition (also for cubic conditions no condition tool covers). FloatField only: solve is
 * Inexact over Q by design.
 */
import type { Field } from '@geomira/num/field';
import { FloatField } from '@geomira/num/float-field';
import { call, type Expr } from '../../src/expr';
import { num } from './doc';
import { asNum, samePoints, type Figure } from './figure';
import type { V11Property } from './v11-properties';

const FLOAT = [FloatField] as Field<unknown>[];
const U = call('unknown', []);

/** Two named numbers agree (relative 1e-6: the angles of a numerically found root). */
function sameNum<T>(f: Figure<T>, a: string, b: string, mod180 = false): boolean {
  const [x, y] = [f.F.toNumber(asNum(f.get(a))), f.F.toNumber(asNum(f.get(b)))];
  const d = mod180 ? Math.abs(Math.sin(((x - y) * Math.PI) / 180)) : Math.abs(x - y);
  return d <= 1e-6 * Math.max(1, Math.abs(x), Math.abs(y));
}

const angle = (a: Expr, b: Expr, c: Expr): Expr => call('angle', [a, b, c]);

export const SOLVE_PROPERTIES: readonly V11Property[] = [
  {
    tools: ['solve', 'unknown', 'equidistant'],
    name: 'solve(line CD, t, PA, PB) is equidistant(line(C, D), A, B)',
    build: (b, [A, B, C, D]) => {
      const l = call('line', [C, D]);
      b.add('P', call('solve', [l, num(0), call('dist', [U, A]), call('dist', [U, B])]));
      b.add('Q', call('equidistant', [l, A, B]));
    },
    required: ['P', 'Q'],
    check: (f) => samePoints(f, 'P', 'Q'),
    fields: FLOAT,
  },
  {
    tools: ['solve', 'unknown', 'sees'],
    name: 'solve(line through C and the midpoint of AB, t, ∠APB, 60) is the sees solution near it, and ∠APB = 60°',
    build: (b, [A, B, C]) => {
      const s = call('line', [C, call('midpoint', [A, B])]);
      b.add('P', call('solve', [s, num('1/2'), angle(A, U, B), num(60)]));
      b.add('Q', call('sees', [s, A, B, num(60)], [{ kind: 'near', p: b.ref('P') }]));
      b.add('a', angle(A, b.ref('P'), B));
      b.add('k', num(60));
    },
    required: ['P', 'Q'],
    check: (f) => samePoints(f, 'P', 'Q') && sameNum(f, 'a', 'k'),
    fields: FLOAT,
  },
  {
    tools: ['solve', 'unknown'],
    name: 'a cubic condition ∠APB = ∠BPE on line CD (E: A reflected in CB, so C is a root): the root satisfies it',
    build: (b, [A, B, C, D]) => {
      const l = call('line', [C, D]);
      const E = b.add('E', call('reflect', [A, call('line', [C, B])]));
      b.add('P', call('solve', [l, num(0), angle(A, U, B), angle(B, U, E)]));
      b.add('a', angle(A, b.ref('P'), B));
      b.add('c', angle(B, b.ref('P'), E));
    },
    required: ['P', 'a', 'c'],
    check: (f) => sameNum(f, 'a', 'c'),
    fields: FLOAT,
  },
  {
    tools: ['solve', 'unknown'],
    name: 'directed: solve(circle(A, B), θ, ∡APC, ∡CPD, 1) satisfies ∡APC ≡ ∡CPD (mod 180°)',
    build: (b, [A, B, C, D]) => {
      const c = call('circle', [A, B]);
      const dangle = (x: Expr, y: Expr, z: Expr): Expr => call('dangle', [x, y, z]);
      b.add('P', call('solve', [c, num(30), dangle(A, U, C), dangle(C, U, D), num(1)]));
      b.add('a', dangle(A, b.ref('P'), C));
      b.add('d', dangle(C, b.ref('P'), D));
    },
    required: ['P', 'a', 'd'],
    check: (f) => sameNum(f, 'a', 'd', true),
    fields: FLOAT,
  },
];
