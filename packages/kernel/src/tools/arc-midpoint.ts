/** ADR-0307. The midpoint of a circular arc, without angles or an angle branch cut. */
import { inexact, isInexact, type Field } from '@geomira/num/field';
import { isZeroVec, signNormalized, vAdd, vDot, vRot90, vScale, vSub } from '../geom';
import { requireOnCircle } from '../incidence';
import type { EvalContext, ToolSpec } from '../tool';
import { pointOf, undef, type Circle, type Value, type Vec } from '../value';
import { badArgs, circleAt, degenerateCircle, pointAt, pointsOf } from './args';
import { arc } from './arc';

/**
 * The clockwise normal to AB points at the midpoint of the counter-clockwise
 * arc from A to B. For a minor arc take the side away from the centre. With a
 * witness take its side instead. The side of a diameter needs a witness.
 */
function bisect<T>(
  F: Field<T>,
  c: Circle<T>,
  A: Vec<T>,
  B: Vec<T>,
  ctx: EvalContext,
  choice: 'ccw' | 'short' | Vec<T>,
): Value<T> {
  const n = vRot90(F, vSub(F, A, B)),
    nn = vDot(F, n, n);
  if (isZeroVec(F, n, ctx) || F.eq(nn, F.zero))
    return undef('arc_midpoint needs distinct endpoints');
  let opposite = false;
  if (choice !== 'ccw') {
    const toward = choice === 'short' ? vSub(F, A, c.c) : vSub(F, choice, A);
    const side = signNormalized(F, vDot(F, n, toward), nn, 'length', ctx);
    if (side === 'none') return inexact('choosing a circular arc needs an order');
    if (side === 0 || side === 'ambiguous')
      return undef(
        choice === 'short'
          ? 'a diameter has two semicircles. Use arc_midpoint(c, A, B, P) with P on one of them'
          : 'choose a point on the arc away from both endpoints',
      );
    opposite = side === -1;
  }
  const scale = F.sqrt(F.div(c.r2, nn));
  if (isInexact(scale)) return scale;
  const m = vAdd(F, c.c, vScale(F, n, opposite ? F.neg(scale) : scale));
  if (
    F.kind === 'float' &&
    (!Number.isFinite(F.toNumber(m.x)) || !Number.isFinite(F.toNumber(m.y)))
  )
    return inexact('the arc midpoint is beyond the numeric range');
  return pointOf(m.x, m.y);
}

/**
 * Respect stored arc endpoints and direction. Three points stand for arc(A,P,B).
 * Explicit endpoints use a full circle. Off-circle points, coincident ends,
 * a missing arc and ambiguous side choices are Undefined.
 */
function midpoint<T>(F: Field<T>, args: readonly Value<T>[], ctx: EvalContext): Value<T> {
  const c = circleAt(args, 0);
  if (c === undefined) {
    if (!pointsOf(args, 3)) return badArgs('arc_midpoint');
    const a = arc(F, args, ctx);
    if (a.kind !== 'circle') return a;
    return midpoint(F, [a], ctx);
  }
  if (args.length === 1) {
    const bad = degenerateCircle(F, c, ctx);
    if (bad !== undefined) return bad;
    if (c.arc === null) return undef('choose an arc or give two endpoints on the circle');
    return bisect(F, c, c.arc.from, c.arc.to, ctx, 'ccw');
  }
  const A = pointAt(args, 1),
    B = pointAt(args, 2),
    P = pointAt(args, 3);
  if (
    A === undefined ||
    B === undefined ||
    !(args.length === 3 || (args.length === 4 && P !== undefined))
  )
    return badArgs('arc_midpoint');
  const bad = degenerateCircle(F, c, ctx);
  if (bad !== undefined) return bad;
  if (c.arc !== null) return undef('use arc_midpoint(a) for a circular arc with its own endpoints');
  for (const x of [A, B, P]) {
    if (x === undefined) continue;
    const off = requireOnCircle(F, x, c, ctx, 'arc_midpoint needs all its points on the circle');
    if (off !== undefined) return off;
  }
  return bisect(F, c, A, B, ctx, P ?? 'short');
}

const CIRCLE = {
  call: 'circle',
  args: [
    ['0', '0'],
    ['5', '0'],
  ],
} as const;
const ENDPOINTS = [{ kind: 'permute', positions: [1, 2], same: 'value' }] as const;

export const ARC_MIDPOINT: ToolSpec = {
  id: 'arc_midpoint',
  name: 'arc_midpoint',
  family: 'points',
  signatures: [
    { params: ['round'], radical: true },
    {
      params: ['point', 'point', 'point'],
      radical: true,
      symmetry: [{ kind: 'permute', positions: [0, 2], same: 'value' }],
    },
    { params: ['round', 'point', 'point'], radical: true, symmetry: ENDPOINTS },
    { params: ['round', 'point', 'point', 'point'], radical: true, symmetry: ENDPOINTS },
  ],
  outputKinds: ['point'],
  compute: midpoint,
  degenerate: [
    'a full circle without two endpoints → Undefined',
    'coincident endpoints or a point off the circle → Undefined',
    'a diameter without a point choosing the semicircle → Undefined',
    'a witness at an endpoint → Undefined',
    'three collinear points → Undefined',
    'an unavailable square root or order → Inexact',
  ],
  export: 'numeric',
  doc: 'arc_midpoint(a) bisects a circular arc, including a major arc. arc_midpoint(c, A, B) takes the shorter arc of circle c. Add P as a fourth argument to take the arc through P, including a semicircle. arc_midpoint(A, P, B) abbreviates arc_midpoint(arc(A, P, B)).',
  examples: [
    {
      args: [
        {
          call: 'arc',
          args: [
            ['3', '-4'],
            ['-4', '3'],
            ['3', '4'],
          ],
        },
      ],
    },
    { args: [CIRCLE, ['3', '-4'], ['3', '4']] },
    { args: [CIRCLE, ['5', '0'], ['-5', '0'], ['3', '4']] },
    {
      args: [
        ['3', '-4'],
        ['-4', '3'],
        ['3', '4'],
      ],
    },
  ],
};
