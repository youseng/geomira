import { EPS, zeroThreshold } from '@geomira/num/tolerance';
import { tryToNumber } from '@geomira/num/rational';
import type { EvalContext } from '../tool';
import type { Num } from '../value';
import { ratioEquation } from './ratio';
import {
  circle,
  at,
  parameter,
  sameCarrier,
  type Curve,
  type RatioEquation,
  distance,
  line,
  minus,
  norm,
  plus,
  point,
  rot,
  times,
  type Track,
  type V,
} from './geometry';

export type Locus = {
  readonly parts: readonly Track[];
  readonly plane?: true;
  readonly onHost?: true;
  readonly exclude?: V;
  readonly problem?: string;
  readonly oversizedRatio?: RatioEquation;
};
export type ConditionKind =
  | 'equal'
  | 'radius'
  | 'ratio'
  | 'quotient'
  | 'angle'
  | 'shared-angle'
  | 'vertex'
  | 'parallel'
  | 'perpendicular'
  | 'collinear';
export function knownKind(s: string): s is ConditionKind {
  return [
    'equal',
    'radius',
    'ratio',
    'quotient',
    'angle',
    'shared-angle',
    'vertex',
    'parallel',
    'perpendicular',
    'collinear',
  ].includes(s);
}
/** At a zero radius the locus is a point. A repeated focus may give the entire plane,
 * one point, or a punctured plane. Division always excludes its denominator's zero. */
function lengths(
  kind: ConditionKind,
  a: V,
  b: V,
  value: Num<number>,
  same: boolean,
  hosted: boolean,
): Locus {
  const k = value.v;
  if (kind === 'radius') return { parts: k < 0 ? [] : [k === 0 ? point(a) : circle(a, k)] };
  const ratio = kind === 'equal' ? 1 : value.exact ? tryToNumber(value.exact) : k,
    quotient = kind === 'quotient';
  if (ratio === undefined)
    return { parts: [], problem: 'The ratio exceeds the supported numerical range.' };
  // The external division point would divide by the roundoff in a measured
  // unit ratio. Include the loss of precision of short translated segments,
  // capped at the kernel's zero threshold. Keep exact literals distinct.
  const uncertainty = Math.max(32 * Number.EPSILON, Math.min(EPS, value.measurementError ?? 0));
  const unit =
    kind === 'equal' ||
    (value.exact ? value.exact.num === value.exact.den : Math.abs(ratio - 1) <= uncertainty);
  if (same && unit) return { parts: [], plane: true, ...(quotient ? { exclude: b } : {}) };
  if (same) return { parts: quotient ? [] : [point(a)] };
  if (ratio < 0) return { parts: [] };
  if (ratio === 0) return { parts: [point(a)] };
  const d = minus(b, a);
  if (unit) return { parts: [line(plus(a, times(d, 0.5)), rot(d))] };
  const q = ratioEquation(a, b, ratio, value.exact);
  if (q.h === 0) return { parts: [], problem: 'The ratio exceeds the supported numerical range.' };
  if (!q.nearUnit) {
    const den = (1 - ratio) * (1 + ratio);
    const ordinary = circle(plus(b, times(d, -1 / den)), (ratio * norm(d)) / Math.abs(den));
    return { parts: [hosted || !Number.isFinite(q.rate) ? ordinary : { ...ordinary, ratio: q }] };
  }
  const radius = norm(q.g) / Math.abs(q.h);
  if (radius > Math.sqrt(Number.MAX_VALUE)) return { parts: [], oversizedRatio: q };
  return {
    parts: [{ ...circle(minus(q.origin, { x: q.g.x / q.h, y: q.g.y / q.h }), radius), ratio: q }],
  };
}
/** For an unknown vertex use the two open inscribed-angle arcs. At 0 and 180
 * degrees they become two exterior rays and the open chord, respectively. */
function angle(a: V, b: V, k: number, same: boolean): Locus {
  if (k < 0 || k > 180) return { parts: [] };
  if (same) return k === 0 ? { parts: [], plane: true, exclude: a } : { parts: [] };
  const d = minus(b, a),
    excluded = [a, b];
  if (k === 180) return { parts: [{ ...line(a, d, 0, 1), excluded }] };
  if (k === 0)
    return {
      parts: [
        { ...line(a, times(d, -1), 0), excluded },
        { ...line(b, d, 0), excluded },
      ],
    };
  const mid = plus(a, times(d, 0.5)),
    rad = (k * Math.PI) / 180;
  const shift = k === 90 ? 0 : 0.5 / Math.tan(rad);
  return {
    parts: [1, -1].map((sign) => {
      const center = plus(mid, times(rot(d), sign * shift));
      return {
        ...circle(center, distance(center, a)),
        arc: sign === 1 ? { from: b, to: a } : { from: a, to: b },
        excluded,
      };
    }),
  };
}
export const sharedAngleHost =
  'Use a segment, ray or line along the two unshared endpoints of these angles.';

/** On BC the rays PB and PC either coincide, or are opposite and PA must be perpendicular. */
function sharedAngle(
  a: V,
  b: V,
  c: V | undefined,
  host: Curve | undefined,
  ctx: EvalContext,
): Locus {
  if (!host || host.kind !== 'line' || !c) return { parts: [], problem: sharedAngleHost };
  const eps = zeroThreshold('length', ctx);
  if (distance(b, c) === 0)
    return { parts: [{ ...host, componentKey: 3, excluded: [a, b, c] }], onHost: true };
  if (distance(b, c) <= eps)
    return { parts: [], problem: 'The unshared endpoints are too close to determine their line.' };
  const d = minus(c, b),
    axis = line(b, d);
  if (!sameCarrier(host, axis)) return { parts: [], problem: sharedAngleHost };
  const excluded = [a, b, c];
  const parts: Track[] = [
    { ...line(b, times(d, -1), 0), excluded, componentKey: 0 },
    { ...line(c, d, 0), excluded, componentKey: 1 },
  ];
  const t = parameter(axis, a),
    foot = at(axis, t);
  if (t > 0 && t < 1 && excluded.every((p) => distance(foot, p) > eps))
    parts.push({ ...point(foot), componentKey: 2 });
  return { parts, onHost: true };
}
export function makeLocus(
  kind: ConditionKind,
  a: V,
  b: V,
  value: Num<number>,
  third: V | undefined,
  ctx: EvalContext,
  host?: Curve,
): Locus {
  const k = value.v;
  const d = minus(b, a),
    same = norm(d) <= zeroThreshold('length', ctx);
  if (kind === 'shared-angle') return sharedAngle(a, b, third, host, ctx);
  if (kind === 'angle') return angle(a, b, k, same);
  if (kind === 'vertex') {
    if (same) return { parts: [], problem: 'The reference ray of the angle is undefined.' };
    if (k < 0 || k > 180) return { parts: [] };
    const rad = (k * Math.PI) / 180,
      cs = Math.cos(rad),
      sn = k === 180 ? 0 : Math.sin(rad);
    return {
      parts: (sn === 0 ? [1] : [1, -1]).map((sign) => ({
        ...line(a, plus(times(d, cs), times(rot(d), sign * sn)), 0),
        excluded: [a],
      })),
    };
  }
  if (kind === 'parallel' || kind === 'perpendicular') {
    if (!third || distance(b, third) <= zeroThreshold('length', ctx))
      return { parts: [], problem: 'The reference line is undefined.' };
    const v = minus(third, b);
    return { parts: [{ ...line(a, kind === 'parallel' ? v : rot(v)), excluded: [a] }] };
  }
  if (kind === 'collinear') return same ? { parts: [], plane: true } : { parts: [line(a, d)] };
  return lengths(kind, a, b, value, same, host !== undefined);
}
