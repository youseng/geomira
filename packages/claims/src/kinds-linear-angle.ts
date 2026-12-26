/** ADR-0301. ∠ABC = k ∠DEF + θ, in ordinary degrees with no folding. */
import { isInexact, type Field, type Inexact } from '@geomira/num/field';
import type { ToleranceContext } from '@geomira/num/tolerance';
import { abs } from '@geomira/kernel/geom';
import { undef, type Vec } from '@geomira/kernel/value';
import { armsDistinct, sixPoints, undirectedResidual, zOf } from './kinds-angles';
import { badClaim, litAt, type ClaimKindSpec } from './kind';

function ordinary<T>(F: Field<T>, z: Vec<T>, ctx: ToleranceContext): T | Inexact {
  // A coincident arm is classified by the distinctness conditions. Never
  // ask the field to take atan2 of the zero vector.
  if (F.eq(z.x, F.zero) && F.eq(z.y, F.zero)) return F.zero;
  const y = abs(F, z.y, 'area', ctx);
  return isInexact(y) ? y : F.atan2(y, z.x);
}

export const LINEAR_ANGLE: ClaimKindSpec = {
  name: 'angle_linear',
  params: ['point', 'point', 'point', 'point', 'point', 'point', 'number', 'number'],
  polynomial: false,
  test: 'floor',
  doc: 'angle_linear(A, B, C, D, E, F, k, θ): ∠ABC = k·∠DEF + θ° (ordinary angles, k nonzero).',
  algebra: (F, args, ctx) => {
    const pts = sixPoints(args, 0);
    const k = args[6],
      t = args[7];
    if (!pts || k?.kind !== 'number' || t?.kind !== 'number' || !litAt(args, 6) || !litAt(args, 7))
      return badClaim('angle_linear');
    if (k.exact?.num === 0n) return undef('angle_linear: the coefficient cannot be zero');
    const a = zOf(F, pts, 0),
      b = zOf(F, pts, 3);
    if (!a || !b) return badClaim('angle_linear');
    const x = ordinary(F, a, ctx);
    if (isInexact(x)) return x;
    const y = ordinary(F, b, ctx);
    if (isInexact(y)) return y;
    return {
      conditions: [F.sub(F.sub(x, F.mul(k.v, y)), t.v)],
      ndg: armsDistinct(pts, 0),
      order: [],
    };
  },
  residual: (args) => {
    const k = args[6],
      t = args[7];
    return k?.kind === 'number' && t?.kind === 'number'
      ? undirectedResidual(args, -k.v, t.v)
      : Infinity;
  },
};
