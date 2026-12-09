/**
 * Fixtures of the condition tools' degenerate cases (ADR-0087), used by degenerate-conditions.ts.
 * Degenerate cases of the condition tools (ADR-0087), spread into degenerate.test.ts. Each tool
 * has a fixture: arguments after the carrier, a carrier line `two` that meets the locus twice
 * (both solutions on the full line, exact over Q), the selectors that name one of them, a
 * segment `short` of that line that misses both, and a segment `edge` that ends within the band
 * of one solution.
 */
import type { Field } from '@geomira/num/field';
import { call, type Expr, type Selector } from '../../src/expr';
import type { Value } from '../../src/value';
import { line, seg } from './degenerate';
import { circ } from './degenerate-circles';
import { Builder, evalDoc, num, pt, valueOf } from './doc';

export const O = pt(0, 0);
export const A4 = pt(4, 0);
export const XAXIS = line(O, pt(1, 0));
export const YAXIS = line(O, pt(0, 1));
export const vline = (x: number): Expr => line(pt(x, -9), pt(x, 9));
export const hline = (y: number | string): Expr => line(pt(-9, y), pt(9, y));

/** The value of tool(args…, selectors) in F. */
export function sel<T>(F: Field<T>, tool: string, args: Expr[], s: Selector[] = []): Value<T> {
  const b = new Builder();
  b.add('x', call(tool, args, s));
  return valueOf(b.doc, evalDoc(b.doc, F), 'x');
}

export const OR = (sign: 1 | -1): Selector => ({ kind: 'orient', sign });
export const AL = (sign: 1 | -1): Selector => ({ kind: 'along', sign });

export interface Fixture {
  readonly args: Expr[];
  /** A carrier that meets the locus twice, the two selections and their points. */
  readonly two: Expr;
  readonly pick: readonly [Selector[], Selector[]];
  readonly points: readonly [[number, number], [number, number]];
  /** A segment (or circle) of `two`'s kind that contains neither solution. */
  readonly short: Expr;
  /** A segment ending within the band of a solution, and the selectors that name it. */
  readonly edge: readonly [Expr, Selector[]];
  /** The selectors of the locus call (no carrier) whose curve is a piece. */
  readonly piece: readonly Selector[];
}

/** A segment in the direction (dx, dy) that stops 10⁻⁸ before (x, y): within the band. */
const nearEnd = (x: number, y: number, dx: number, dy: number): Expr =>
  seg(pt(x - dx, y - dy), pt(x - 1e-8 * dx, y - 1e-8 * dy));

export const FIXTURES: Record<string, Fixture> = {
  equidistant: {
    args: [O, A4],
    two: circ(pt(2, 0), num(1)),
    pick: [[AL(1)], [AL(-1)]],
    points: [
      [2, 1],
      [2, -1],
    ],
    short: circ(pt(9, 9), num(1)),
    edge: [nearEnd(2, 5, 1, 0), []],
    piece: [],
  },
  at_distance: {
    args: [O, num(5)],
    two: hline(3),
    pick: [[AL(1)], [AL(-1)]],
    points: [
      [4, 3],
      [-4, 3],
    ],
    short: seg(pt(-1, 3), pt(1, 3)),
    edge: [nearEnd(4, 3, 1, 0), [AL(1)]],
    piece: [],
  },
  sees: {
    args: [O, A4, num(90)],
    two: hline('8/5'),
    pick: [
      [OR(1), AL(1)],
      [OR(1), AL(-1)],
    ],
    points: [
      [3.2, 1.6],
      [0.8, 1.6],
    ],
    short: seg(pt(-9, '8/5'), pt(0, '8/5')),
    edge: [nearEnd(3.2, 1.6, 1, 0), [OR(1), AL(1)]],
    piece: [OR(1)],
  },
  dsees: {
    args: [O, A4, num(45)],
    two: hline(4),
    pick: [[AL(1)], [AL(-1)]],
    points: [
      [4, 4],
      [0, 4],
    ],
    short: seg(pt(1, 4), pt(3, 4)),
    edge: [nearEnd(4, 4, 1, 0), [AL(1)]],
    piece: [],
  },
  angle_from: {
    args: [O, A4, num(45)],
    two: vline(2),
    pick: [[OR(1)], [OR(-1)]],
    points: [
      [2, 2],
      [2, -2],
    ],
    short: seg(pt(2, 3), pt(2, 9)),
    edge: [nearEnd(2, 2, 0, 1), [OR(1)]],
    piece: [OR(1)],
  },
  in_ratio: {
    args: [O, pt(3, 0), num(2)],
    two: XAXIS,
    pick: [[AL(1)], [AL(-1)]],
    points: [
      [6, 0],
      [2, 0],
    ],
    short: seg(pt(3, 0), pt(5, 0)),
    edge: [nearEnd(6, 0, 1, 0), [AL(1)]],
    piece: [],
  },
  dist_line: {
    args: [XAXIS, num(2)],
    two: vline(1),
    pick: [[OR(1)], [OR(-1)]],
    points: [
      [1, 2],
      [1, -2],
    ],
    short: seg(pt(1, -1), pt(1, 1)),
    edge: [nearEnd(1, 2, 0, 1), [OR(1)]],
    piece: [OR(1)],
  },
  equidistant_lines: {
    args: [XAXIS, YAXIS],
    two: vline(2),
    pick: [[OR(1)], [OR(-1)]],
    points: [
      [2, -2],
      [2, 2],
    ],
    short: seg(pt(2, -1), pt(2, 1)),
    edge: [nearEnd(2, -2, 0, 1), [OR(1)]],
    piece: [OR(1)],
  },
  area_point: {
    args: [O, A4, num(4)],
    two: vline(1),
    pick: [[OR(1)], [OR(-1)]],
    points: [
      [1, 2],
      [1, -2],
    ],
    short: seg(pt(1, -1), pt(1, 1)),
    edge: [nearEnd(1, 2, 0, 1), [OR(1)]],
    piece: [OR(1)],
  },
  sq_sum: {
    args: [O, A4, num(26)],
    two: XAXIS,
    pick: [[AL(1)], [AL(-1)]],
    points: [
      [5, 0],
      [-1, 0],
    ],
    short: seg(pt(0, 0), pt(4, 0)),
    edge: [nearEnd(5, 0, 1, 0), [AL(1)]],
    piece: [],
  },
  sq_diff: {
    args: [O, A4, num(8)],
    two: circ(pt(3, 0), num(1)),
    pick: [[AL(1)], [AL(-1)]],
    points: [
      [3, 1],
      [3, -1],
    ],
    short: circ(pt(9, 9), num(1)),
    edge: [nearEnd(3, 5, 1, 0), []],
    piece: [],
  },
  equal_power: {
    args: [circ(O, num(1)), circ(A4, num(1))],
    two: circ(pt(2, 0), num(1)),
    pick: [[AL(1)], [AL(-1)]],
    points: [
      [2, 1],
      [2, -1],
    ],
    short: circ(pt(9, 9), num(1)),
    edge: [nearEnd(2, 5, 1, 0), []],
    piece: [],
  },
  at_power: {
    args: [circ(O, num(1)), num(3)],
    two: XAXIS,
    pick: [[AL(1)], [AL(-1)]],
    points: [
      [2, 0],
      [-2, 0],
    ],
    short: seg(pt(-1, 0), pt(1, 0)),
    edge: [nearEnd(2, 0, 1, 0), [AL(1)]],
    piece: [],
  },
};

export function fix(tool: string): Fixture {
  const f = FIXTURES[tool];
  if (f === undefined) throw new Error(`no fixture for ${tool}`);
  return f;
}
