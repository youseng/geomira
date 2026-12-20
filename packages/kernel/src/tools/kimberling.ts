import { inexact, isInexact, type Field } from '@geomira/num/field';
import { fromNumber } from '@geomira/num/rational';
import { EPS } from '@geomira/num/tolerance';
import { encloseCenter } from '../kimberling/enclose';
import { triangleWeights } from '../kimberling/evaluate';
import type { ToolSpec, EvalContext } from '../tool';
import { type Value, pointOf, undef } from '../value';
import { badArgs, numAt } from './args';
import { triangle, centroid, circumcenter, orthocenter, type Triangle } from './triangle';
import { incenter } from './incircle';
import { ninepointCenter } from './circles';
import { symmedianPoint } from './conjugates';

const classicalCenters: readonly ToolSpec['compute'][] = [
  incenter,
  centroid,
  circumcenter,
  orthocenter,
  ninepointCenter,
  symmedianPoint,
];

function location<T>(F: Field<T>, t: Triangle<T>, i: number): Value<T> {
  const ux = F.toNumber(t.u.x),
    uy = F.toNumber(t.u.y);
  const vx = F.toNumber(t.v.x),
    vy = F.toNumber(t.v.y);
  const weights = triangleWeights(i, ux, uy, vx, vy);
  const singular = () => undef(`X(${String(i)}) is undefined for this triangle`);
  if (!weights) return singular();
  const [a, b, c] = weights;
  const total = a + b + c;
  const dx = b * ux + c * vx,
    dy = b * uy + c * vy;
  const ideal = i === 30 || Math.abs(total) <= 32 * Number.EPSILON;
  if (!ideal && Math.abs(total) <= EPS)
    return undef(`X(${String(i)}) is too close to infinity to locate reliably`);
  const length = Math.hypot(dx, dy);
  if (ideal && !(length > 0)) return singular();
  const sign = dx < 0 || (dx === 0 && dy < 0) ? -1 : 1;
  const x = ideal ? (sign * dx) / length : F.toNumber(t.a.x) + dx / total;
  const y = ideal ? (sign * dy) / length : F.toNumber(t.a.y) + dy / total;
  if (!Number.isFinite(x) || !Number.isFinite(y)) return singular();
  const fx = F.fromRational(fromNumber(x)),
    fy = F.fromRational(fromNumber(y));
  if (isInexact(fx)) return fx;
  if (isInexact(fy)) return fy;
  return ideal ? { kind: 'ideal_point', d: { x: fx, y: fy }, chiral: false } : pointOf(fx, fy);
}

/** Three distinct, noncollinear vertices and an integer in the supported range.
 * Indeterminate homogeneous weights give Undefined; a zero sum gives an ideal point. */
function kimberling<T>(F: Field<T>, args: readonly Value<T>[], ctx: EvalContext): Value<T> {
  const n = numAt(args, 3);
  if (!n || args.length !== 4) return badArgs('kimberling');
  const i =
    n.exact === undefined ? F.toNumber(n.v) : n.exact.den === 1n ? Number(n.exact.num) : NaN;
  if (!Number.isInteger(i) || i < 1 || i > 200)
    return undef('The Kimberling index must be an integer from 1 to 200');
  // ADR-0189. A rounded double is only a proposed discrete index.
  // An interval that merely contains that integer cannot select a center.
  if (F.kind === 'interval' && n.exact === undefined) {
    const k = F.fromRational(fromNumber(i));
    if (isInexact(k) || !F.eq(n.v, k)) return inexact('Unresolved Kimberling index');
  }
  const vertices = args.slice(0, 3);
  const t = triangle(F, vertices, ctx, 'kimberling');
  if ('kind' in t) return t;
  const classical = classicalCenters[i - 1];
  if (classical) return classical(F, vertices, ctx);
  if (F.kind === 'interval') return encloseCenter(F, t, i, ctx);
  if (F.kind !== 'float')
    return inexact('This Kimberling center uses numerical barycentric coordinates');
  return location(F, t, i);
}

export const KIMBERLING_TOOL: ToolSpec = {
  id: 'kimberling',
  name: 'kimberling',
  family: 'points',
  signatures: [
    {
      params: ['point', 'point', 'point', 'number'],
      radical: true,
      symmetry: [{ kind: 'permute', positions: [0, 1, 2], same: 'value' }],
    },
  ],
  outputKinds: ['point', 'ideal_point'],
  compute: kimberling,
  export: 'numeric',
  degenerate: [
    'invalid index → Undefined',
    'coincident or collinear vertices → Undefined',
    'indeterminate coordinates → Undefined',
    'point at infinity → IdealPoint',
  ],
  doc: 'Kimberling triangle center X(n) of ABC, for integer n from 1 to 200. A center at infinity has a direction.',
  examples: [
    { args: [['0', '0'], ['4', '0'], ['1', '3'], '2'] },
    { args: [['0', '0'], ['4', '0'], ['1', '3'], '200'] },
  ],
};
