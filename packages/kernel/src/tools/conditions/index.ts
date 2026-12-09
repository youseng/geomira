/**
 * The condition tools (ADR-0087): "P on <carrier> such that <condition>" as one tool per
 * condition family, built by factory.ts from the loci of loci-angles.ts and loci-lengths.ts.
 * Rows of ADR-0087's table that existing tools already solve (collinear, concyclic, parallel,
 * perpendicular, tangent through a point) are written with intersect by the language.
 */
import type { ExampleArg, ToolSpec } from '../../tool';
import { conditionTool, type Family } from './factory';
import { angleFromLocus, dseesLocus, seesLocus } from './loci-angles';
import {
  areaLocus,
  atDistanceLocus,
  atPowerLocus,
  distLineLocus,
  equalPowerLocus,
  equidistantLinesLocus,
  equidistantLocus,
  inRatioLocus,
  sqDiffLocus,
  sqSumLocus,
} from './loci-lengths';

const SEG: ExampleArg = {
  through: [
    ['-4', '-1'],
    ['6', '-1'],
  ],
  as: 'segment',
};
const LINE: ExampleArg = {
  through: [
    ['-4', '-1'],
    ['6', '-1'],
  ],
  as: 'line',
};
const LINE3: ExampleArg = {
  through: [
    ['-4', '3'],
    ['6', '3'],
  ],
  as: 'line',
};
const CIRC: ExampleArg = { call: 'circle', args: [['0', '0'], '5'] };
const A: ExampleArg = ['0', '3'];
const B: ExampleArg = ['4', '3'];

const CARRIER_ALL = [
  'a carrier line with no direction or a circle with no positive radius → Undefined',
  'the carrier shares a stretch with a piece of the locus → Undefined (infinitely many, only the slot of that piece; ranges that meet only at an end are not a stretch)',
  'no candidate satisfies the selectors → Undefined: the reason of the branch they name (outside the segment, ray or arc; its own side left; at an excluded point; does not meet)',
  'two or more solutions and no selector that singles one out → Undefined (ambiguous: add a selector)',
  'a candidate within the band of an end of a segment, ray or arc, or of its side → that candidate Undefined (ambiguous)',
  'a locus call (no carrier) of two pieces without orient(±) → Undefined (ambiguous)',
];

/** The carrier cases of a family whose locus has one piece. */
const CARRIER = CARRIER_ALL.filter((d) => !d.startsWith('a locus call'));
/** … and of a family with two (orient(±) names the piece of a locus call). */
const CARRIER2 = CARRIER_ALL;

const ANGLES = [
  'A = B → Undefined',
  'θ a number outside (0°, 180°) → Undefined',
  'an angle of three points with coincident points, or flat → Undefined',
  'cot θ not representable (θ not 45°, 90° or 135° as a number, over Q and mod p) → Inexact',
];

const POS = 'along(±) on a carrier line, orient(±) or along(±) on a carrier circle (as intersect)';

const FAMILIES: readonly Family[] = [
  {
    id: 'equidistant',
    params: [['point', 'point']],
    pieces: 'line',
    locus: equidistantLocus,
    condition: 'PA = PB',
    doc: `equidistant(carrier, A, B, selectors): the point P of the carrier with PA = PB (the perpendicular bisector of AB meets it: once on a line, ${POS} on a circle). equidistant(A, B): that locus, the perpendicular bisector.`,
    degenerate: ['A = B → Undefined', ...CARRIER],
    examples: [{ args: [SEG, A, B] }, { args: [A, B] }],
  },
  {
    id: 'at_distance',
    params: [
      ['point', 'number'],
      ['point', 'point', 'point'],
    ],
    pieces: 'circle',
    absolute: [2],
    locus: atDistanceLocus,
    condition: 'PA = r',
    doc: `at_distance(carrier, A, r, selectors) / at_distance(carrier, A, B, C, selectors): the point P of the carrier with PA = r, or PA = BC (exact: r² = |BC|²); ${POS}. at_distance(A, r): that circle.`,
    degenerate: ['r ≤ 0, or B = C → Undefined', ...CARRIER],
    examples: [
      { args: [SEG, A, '5'], selectors: [{ kind: 'along', sign: 1 }] },
      { args: [A, '5'] },
    ],
  },
  {
    id: 'sees',
    params: [
      ['point', 'point', 'number'],
      ['point', 'point', 'point', 'point', 'point'],
    ],
    pieces: 'circles',
    radical: 'number',
    locus: seesLocus,
    condition: '∠APB = θ',
    doc: '∠APB = θ, undirected (0° < θ < 180°), θ in degrees or the angle ∠XYZ of three points. sees(carrier, A, B, θ, selectors): a point P of the carrier; the locus is two arcs through A and B, mirror images in AB: orient(+) names the arc on the left of A → B, along(±) the position on it (on a carrier line, further along its direction). A and B themselves are never solutions; when the carrier passes through one, the other common point comes from Vieta (exact). sees(A, B, θ, orient(±)): that arc.',
    degenerate: [
      ...ANGLES,
      'P = A or P = B (the angle is undefined there) → not a solution',
      ...CARRIER2,
    ],
    examples: [
      {
        args: [SEG, A, B, '45'],
        selectors: [
          { kind: 'orient', sign: -1 },
          { kind: 'along', sign: 1 },
        ],
      },
      { args: [A, B, '45'], selectors: [{ kind: 'orient', sign: 1 }] },
    ],
  },
  {
    id: 'dsees',
    params: [
      ['point', 'point', 'number'],
      ['point', 'point', 'point', 'point', 'point'],
      ['point', 'point', 'linear', 'linear'],
    ],
    pieces: 'circle',
    radical: 'number',
    locus: dseesLocus,
    condition: '∡APB = θ',
    doc: `∡APB = θ, directed mod 180° (counter-clockwise from line PA to line PB), θ in degrees, the directed angle ∡XYZ of three points, or the angle from line l to line m (∡PAB = ∡PCD is ∡APC = ∡(AB, CD)). dsees(carrier, A, B, θ, selectors): a point P of the carrier on the circle through A and B of that angle; ${POS}. A and B are never solutions (Vieta gives the other point when the carrier passes through one). dsees(A, B, θ): that circle.`,
    degenerate: [
      ...ANGLES.filter((d) => !d.startsWith('θ a number')),
      'θ ≡ 0° (mod 180°), or parallel lines l, m → Undefined (P on line AB)',
      'P = A or P = B → not a solution',
      ...CARRIER,
    ],
    examples: [
      { args: [LINE, A, B, '135'], selectors: [{ kind: 'along', sign: 1 }] },
      { args: [A, B, '135'] },
    ],
  },
  {
    id: 'angle_from',
    params: [
      ['point', 'point', 'number'],
      ['point', 'point', 'point', 'point', 'point'],
    ],
    pieces: 'lines',
    radical: 'number',
    locus: angleFromLocus,
    condition: '∠PAB = θ',
    doc: `∠PAB = θ (vertex A, undirected, 0° < θ < 180°), θ in degrees or ∠XYZ. angle_from(carrier, A, B, θ, selectors): a point P of the carrier on one of the two rays from A that make the angle θ with ray AB; orient(+) names the ray on the left of A → B, along(±) the position on a carrier circle. A is never a solution. angle_from(A, B, θ, orient(±)): that ray.`,
    degenerate: [...ANGLES, 'P = A → not a solution', ...CARRIER2],
    examples: [
      { args: [LINE, A, B, '45'], selectors: [{ kind: 'orient', sign: -1 }] },
      { args: [A, B, '45'], selectors: [{ kind: 'orient', sign: 1 }] },
    ],
  },
  {
    id: 'in_ratio',
    params: [['point', 'point', 'number']],
    pieces: 'circle',
    locus: inRatioLocus,
    condition: 'PA = k·PB',
    doc: `in_ratio(carrier, A, B, k, selectors): the point P of the carrier with PA = k·PB (k > 0, k ≠ 1), on the Apollonius circle of A, B and k; ${POS}. in_ratio(A, B, k): that circle.`,
    degenerate: ['A = B, k ≤ 0 → Undefined', 'k = 1 → Undefined (use equidistant)', ...CARRIER],
    examples: [
      { args: [LINE3, A, B, '2'], selectors: [{ kind: 'along', sign: 1 }] },
      { args: [A, B, '2'] },
    ],
  },
  {
    id: 'dist_line',
    params: [['linear', 'number']],
    pieces: 'lines',
    radical: 'all',
    absolute: [2],
    locus: distLineLocus,
    condition: 'dist(P, ℓ) = r',
    doc: 'dist_line(carrier, ℓ, r, selectors): the point P of the carrier at distance r > 0 from line ℓ, on one of the two parallels: orient(+) on the left of ℓ’s direction, along(±) the position on a carrier circle. dist_line(ℓ, r, orient(±)): that parallel.',
    degenerate: [
      'ℓ with no direction, r ≤ 0 → Undefined',
      'the unit normal not representable → Inexact',
      ...CARRIER2,
    ],
    examples: [
      {
        args: [CIRC, LINE, '2'],
        selectors: [
          { kind: 'orient', sign: 1 },
          { kind: 'along', sign: 1 },
        ],
      },
      { args: [LINE, '2'], selectors: [{ kind: 'orient', sign: 1 }] },
    ],
  },
  {
    id: 'equidistant_lines',
    params: [['linear', 'linear']],
    pieces: 'lines',
    radical: 'all',
    locus: equidistantLinesLocus,
    condition: 'dist(P, ℓ) = dist(P, m)',
    doc: 'equidistant_lines(carrier, ℓ, m, selectors): the point P of the carrier as far from line ℓ as from line m, on one of the two angle bisectors: orient(+) where the signed distances (along the unit normals rot90(d)/|d|) are equal, orient(−) where they are opposite; parallel lines: the midline alone, orient(+). equidistant_lines(ℓ, m, orient(±)): that bisector.',
    degenerate: [
      'ℓ = m → Undefined (every point)',
      'a unit normal not representable → Inexact',
      ...CARRIER2,
    ],
    examples: [
      {
        args: [
          CIRC,
          LINE,
          {
            through: [
              ['0', '0'],
              ['0', '1'],
            ],
            as: 'line',
          },
        ],
        selectors: [
          { kind: 'orient', sign: 1 },
          { kind: 'along', sign: 1 },
        ],
      },
      {
        args: [
          LINE,
          {
            through: [
              ['0', '0'],
              ['0', '1'],
            ],
            as: 'line',
          },
        ],
        selectors: [{ kind: 'orient', sign: 1 }],
      },
    ],
  },
  {
    id: 'area_point',
    params: [['point', 'point', 'number']],
    pieces: 'lines',
    absolute: [3],
    locus: areaLocus,
    condition: '[PAB] = k',
    doc: 'area_point(carrier, A, B, k, selectors): the point P of the carrier with [PAB] = k > 0 (unsigned area), on one of the two parallels to AB: orient(+) on the left of A → B, along(±) the position on a carrier circle. area_point(A, B, k, orient(±)): that parallel.',
    degenerate: ['A = B, k ≤ 0 → Undefined', ...CARRIER2],
    examples: [
      {
        args: [
          {
            through: [
              ['0', '-6'],
              ['0', '6'],
            ],
            as: 'segment',
          },
          A,
          B,
          '4',
        ],
        selectors: [{ kind: 'orient', sign: 1 }],
      },
      { args: [A, B, '4'], selectors: [{ kind: 'orient', sign: 1 }] },
    ],
  },
  {
    id: 'sq_sum',
    params: [['point', 'point', 'number']],
    pieces: 'circle',
    absolute: [3],
    locus: sqSumLocus,
    condition: 'PA² + PB² = k',
    doc: `sq_sum(carrier, A, B, k, selectors): the point P of the carrier with PA² + PB² = k, on the circle centred at the midpoint of AB; ${POS}. sq_sum(A, B, k): that circle.`,
    degenerate: ['k ≤ AB²/2 → Undefined (no point, or the midpoint alone)', ...CARRIER],
    examples: [
      { args: [LINE, A, B, '58'], selectors: [{ kind: 'along', sign: 1 }] },
      { args: [A, B, '58'] },
    ],
  },
  {
    id: 'sq_diff',
    params: [['point', 'point', 'number']],
    pieces: 'line',
    absolute: [3],
    locus: sqDiffLocus,
    condition: 'PA² − PB² = k',
    doc: `sq_diff(carrier, A, B, k, selectors): the point P of the carrier with PA² − PB² = k, on a line perpendicular to AB; ${POS}. sq_diff(A, B, k): that line.`,
    degenerate: ['A = B → Undefined', ...CARRIER],
    examples: [{ args: [LINE, A, B, '8'] }, { args: [A, B, '8'] }],
  },
  {
    id: 'equal_power',
    params: [['round', 'round']],
    pieces: 'line',
    locus: equalPowerLocus,
    condition: 'pow(P, ω) = pow(P, γ)',
    doc: `equal_power(carrier, ω, γ, selectors): the point P of the carrier with equal powers with respect to ω and γ, on their radical axis; ${POS}. equal_power(ω, γ): the radical axis.`,
    degenerate: ['concentric circles → Undefined', ...CARRIER],
    examples: [
      { args: [LINE, CIRC, { call: 'circle', args: [['6', '0'], '3'] }] },
      { args: [CIRC, { call: 'circle', args: [['6', '0'], '3'] }] },
    ],
  },
  {
    id: 'at_power',
    params: [['round', 'number']],
    pieces: 'circle',
    absolute: [2],
    locus: atPowerLocus,
    condition: 'pow(P, ω) = k',
    doc: `at_power(carrier, ω, k, selectors): the point P of the carrier whose power with respect to ω is k, on the circle concentric with ω of radius² r² + k; ${POS}. at_power(ω, k): that circle.`,
    degenerate: ['r² + k ≤ 0 → Undefined', ...CARRIER],
    examples: [
      { args: [LINE, CIRC, '11'], selectors: [{ kind: 'along', sign: 1 }] },
      { args: [CIRC, '11'] },
    ],
  },
];

export const CONDITION_TOOLS: readonly ToolSpec[] = FAMILIES.map(conditionTool);
