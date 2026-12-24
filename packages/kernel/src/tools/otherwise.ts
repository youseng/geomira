/**
 * otherwise(x, y) (ADR-0281): x while x is defined, else y. The one tool that reads an argument
 * that may be Undefined, so eval-expr.ts evaluates the arguments itself and calls `compute` only
 * when x is defined.
 *
 * A point at infinity counts as a missing point: `otherwise(intersect(l, m), P)` is P while l and
 * m are parallel.
 *
 * Degenerate cases:
 * - x defined, y Undefined or Inexact: x.
 * - x Undefined or at infinity, y defined: y.
 * - both Undefined: Undefined, with the reason of x.
 * - x and y defined but not a pair of the table below: Undefined.
 * - x Inexact: Inexact. Whether x exists is not known, so y must not stand in for it.
 */
import { hasCapability, type Capability, type Value, type ValueKind } from '../value';
import type { Signature, ToolSpec } from '../tool';
import { badArgs } from './args';

export const OTHERWISE = 'otherwise';

const CURVES: readonly (readonly [Capability, ValueKind])[] = [
  ['linear', 'line'],
  ['round', 'circle'],
  ['conic', 'conic'],
];

/** The same kind twice, or two kinds of curve: a circle may give way to its limit, a line. */
const SIGNATURES: readonly Signature[] = [
  { params: ['ppoint', 'point'], output: ['point'] },
  { params: ['ppoint', 'ppoint'], output: ['point', 'ideal_point'] },
  ...CURVES.flatMap(([a, x]) =>
    CURVES.map(([b, y]): Signature => ({ params: [a, b], output: x === y ? [x] : [x, y] })),
  ),
  { params: ['polygon', 'polygon'], output: ['polygon'] },
  { params: ['number', 'number'], output: ['number'] },
];

/** Whether two values are a pair one of the signatures takes. */
function fits<T>(x: Value<T>, y: Value<T>): boolean {
  return SIGNATURES.some(({ params: [a, b] }) => {
    if (a === undefined || b === undefined) return false;
    return hasCapability(x, a) && hasCapability(y, b);
  });
}

export const OTHERWISE_TOOL: ToolSpec = {
  id: OTHERWISE,
  name: OTHERWISE,
  family: 'arithmetic',
  signatures: SIGNATURES,
  outputKinds: ['point', 'line', 'circle', 'conic', 'polygon', 'number', 'ideal_point'],
  compute: (_F, [x, y, more]) => {
    if (x === undefined || y === undefined || more !== undefined || !fits(x, y))
      return badArgs(OTHERWISE);
    return x.kind === 'ideal_point' ? y : x;
  },
  degenerate: [
    'x Undefined → y',
    'x and y Undefined → Undefined, with the reason of x',
    'x Inexact → Inexact',
  ],
  export: 'numeric',
  doc: 'x while it exists, otherwise y. A point at infinity counts as missing.',
  examples: [{ args: ['2/3', '3/4'] }],
};
