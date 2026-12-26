/** ADR-0307. Metric definitions produce ordinary conics with an anchor for gliders. */
import { inexact, isInexact, type Field } from '@geomira/num/field';
import { makeConic, conicType, type Coeffs, type ConicType } from '../conic';
import { translateCoeffs } from '../conic-around';
import {
  half,
  isZeroNormalized,
  isZeroVec,
  vAdd,
  vCross,
  vDot,
  vRot90,
  vScale,
  vSub,
} from '../geom';
import type { EvalContext, ToolSpec } from '../tool';
import { undef, type Value, type Vec } from '../value';
import { badArgs, degenerateLine, lineAt, pointAt, pointsOf } from './args';

/**
 * A centred equation avoids losing the constant in a large translation. Keep the
 * local chart for floats, and translate directly in exact fields. As in conic(),
 * a singular equation is Undefined and an unavailable normal form is Inexact.
 */
function atOrigin<T>(
  F: Field<T>,
  kind: ConicType,
  local: Coeffs<T>,
  origin: Vec<T>,
  anchor: Vec<T>,
  ctx: EvalContext,
): Value<T> {
  const world = translateCoeffs(F, local, vScale(F, origin, F.neg(F.one)));
  const q = F.kind === 'float' ? Object.assign(world, { chart: { origin, q: local } }) : world;
  const k = makeConic(F, q, { x: anchor.x, y: anchor.y }, ctx);
  if (F.kind !== 'float' || k.kind !== 'conic') return k;
  const type = conicType(F, k, ctx);
  if (typeof type !== 'string') return type;
  return type === kind ? k : undef('ambiguous: the focal conic is too close to a different type');
}

/**
 * Signed b² = (u·v ± |u||v|)/2. Rationalize the difference with the squared
 * cross product so that an almost axial P does not collapse to the axis.
 */
function transverse<T>(
  F: Field<T>,
  u: Vec<T>,
  v: Vec<T>,
  t: T,
  ellipse: boolean,
  ctx: EvalContext,
): T {
  const dot = vDot(F, u, v);
  const root = ellipse ? t : F.neg(t);
  const conjugate = F.sub(root, dot);
  if (F.sign(dot, 'area', ctx) === (ellipse ? -1 : 1) && !F.eq(conjugate, F.zero)) {
    const cross = vCross(F, u, v);
    // Measure the height from the focal line before squaring it. A rotation
    // can leave a tiny nonzero determinant for an exactly collapsed locus.
    const d = vSub(F, u, v);
    if (isZeroNormalized(F, cross, vDot(F, d, d), 'length', ctx)) return F.zero;
    return F.mul(half(F), F.div(F.mul(cross, cross), conjugate));
  }
  return F.mul(half(F), F.add(dot, root));
}

/**
 * u=F−P and v=G−P. Squaring the sum/difference once needs only √(u²v²),
 * which may be rational even when both lengths are irrational. For the hyperbola
 * use (u²−v²)²/(|u|+|v|)² to avoid cancellation. In coordinates centred between
 * the foci with half-separation h, Q(x) = a²|x|² − (h·x)² − a²b².
 * Zero a or b gives a collapsed locus. Unavailable square roots give Inexact.
 */
function central<T>(
  F: Field<T>,
  args: readonly Value<T>[],
  ctx: EvalContext,
  kind: 'ellipse' | 'hyperbola',
): Value<T> {
  const [X, Y, P] = pointsOf(args, 3) ?? [];
  if (X === undefined || Y === undefined || P === undefined) return badArgs(kind);
  const u = vSub(F, X, P),
    v = vSub(F, Y, P);
  if (isZeroVec(F, u, ctx) || isZeroVec(F, v, ctx))
    return undef('the through point must differ from both foci');
  const uu = vDot(F, u, u),
    vv = vDot(F, v, v);
  const t = F.sqrt(F.mul(uu, vv));
  if (isInexact(t)) return t;
  const sum = F.add(F.add(uu, vv), F.add(t, t));
  if (F.eq(sum, F.zero)) return undef('the sum of focal distances vanishes');
  const d = vSub(F, Y, X),
    h = vScale(F, d, half(F));
  const centre = vAdd(F, X, h);
  const diff = vDot(F, d, vAdd(F, u, v));
  const ellipse = kind === 'ellipse';
  const a2 = F.mul(F.mul(half(F), half(F)), ellipse ? sum : F.div(F.mul(diff, diff), sum));
  if (!ellipse && (F.eq(a2, F.zero) || isZeroNormalized(F, diff, sum, 'length', ctx)))
    return undef('a hyperbola needs unequal focal distances');
  const b2 = transverse(F, u, v, t, ellipse, ctx);
  if (F.eq(b2, F.zero))
    return undef(
      ellipse
        ? 'the through point lies between the foci'
        : 'the through point lies on an exterior focal ray',
    );
  const q: Coeffs<T> = [
    F.add(b2, F.mul(h.y, h.y)),
    F.neg(F.mul(h.x, h.y)),
    F.add(b2, F.mul(h.x, h.x)),
    F.zero,
    F.zero,
    F.neg(F.mul(a2, b2)),
  ];
  return atOrigin(F, kind, q, centre, P, ctx);
}

/**
 * m is the vector from the foot of the focus to the focus. At the vertex
 * halfway along m, equal distances give (d·x)²/|d|² = 2m·x. A zero direction
 * or focus on the directrix gives Undefined. No square root is needed.
 */
function parabola<T>(F: Field<T>, args: readonly Value<T>[], ctx: EvalContext): Value<T> {
  const X = pointAt(args, 0),
    l = lineAt(args, 1);
  if (args.length !== 2 || X === undefined || l === undefined) return badArgs('parabola');
  const bad = degenerateLine(F, l, ctx);
  if (bad !== undefined) return bad;
  const d = l.d,
    n = vRot90(F, d),
    dd = vDot(F, d, d);
  if (F.eq(dd, F.zero)) return inexact('the directrix has no representable squared direction');
  const m = vScale(F, n, F.div(vDot(F, n, vSub(F, X, l.p)), dd));
  if (isZeroVec(F, m, ctx)) return undef('the focus lies on the directrix');
  const V = vSub(F, X, vScale(F, m, half(F)));
  const q: Coeffs<T> = [
    F.div(F.mul(d.x, d.x), dd),
    F.div(F.mul(d.x, d.y), dd),
    F.div(F.mul(d.y, d.y), dd),
    F.neg(m.x),
    F.neg(m.y),
    F.zero,
  ];
  return atOrigin(F, 'parabola', q, V, V, ctx);
}

const TWO_FOCI = {
  family: 'circles',
  signatures: [
    {
      params: ['point', 'point', 'point'],
      radical: true,
      symmetry: [{ kind: 'permute', positions: [0, 1], same: 'value' }],
    },
  ],
  outputKinds: ['conic'],
  export: 'numeric',
} as const;

export const FOCAL_CONICS: readonly ToolSpec[] = [
  {
    ...TWO_FOCI,
    id: 'ellipse',
    name: 'ellipse',
    compute: (F, args, ctx) => central(F, args, ctx, 'ellipse'),
    degenerate: [
      'P on the closed focal segment → Undefined',
      'an unavailable square root → Inexact',
    ],
    doc: 'ellipse(F, G, P) constructs the ellipse through P with foci F and G. Every point X satisfies XF + XG = PF + PG. Coincident foci give a circular conic. P is its anchor.',
    examples: [
      {
        args: [
          ['-4', '0'],
          ['4', '0'],
          ['0', '3'],
        ],
      },
      {
        args: [
          ['0', '-3'],
          ['0', '3'],
          ['0', '5'],
        ],
      },
    ],
  },
  {
    ...TWO_FOCI,
    id: 'hyperbola',
    name: 'hyperbola',
    compute: (F, args, ctx) => central(F, args, ctx, 'hyperbola'),
    degenerate: [
      'equal focal distances → Undefined',
      'P at a focus or on an exterior focal ray → Undefined',
      'an unavailable square root → Inexact',
    ],
    doc: 'hyperbola(F, G, P) constructs both branches through the distance condition |XF − XG| = |PF − PG|, with foci F and G. P is its anchor.',
    examples: [
      {
        args: [
          ['-5', '0'],
          ['5', '0'],
          ['3', '0'],
        ],
      },
      {
        args: [
          ['0', '-5'],
          ['0', '5'],
          ['3', '-15/4'],
        ],
      },
    ],
  },
  {
    id: 'parabola',
    name: 'parabola',
    family: 'circles',
    signatures: [{ params: ['point', 'linear'] }],
    outputKinds: ['conic'],
    compute: parabola,
    degenerate: [
      'a directrix without a direction → Undefined',
      'the focus on the directrix → Undefined',
    ],
    export: 'numeric',
    doc: 'parabola(F, l) constructs the points equidistant from focus F and directrix l. A segment or ray supplies its entire supporting line. The vertex is the anchor.',
    examples: [
      {
        args: [
          ['0', '1'],
          {
            call: 'line',
            args: [
              ['-2', '-1'],
              ['2', '-1'],
            ],
          },
        ],
      },
      {
        args: [
          ['2', '0'],
          {
            call: 'line',
            args: [
              ['-2', '0'],
              ['-2', '1'],
            ],
          },
        ],
      },
    ],
  },
];
