/**
 * The v1 claim kinds' symmetries and finder hints (ADR-0035), as data attached to the kinds
 * (kinds.ts builds CLAIM_KINDS through `withHints`). A symmetry generator is a permutation of
 * the argument positions that gives the same claim; a measure lets the finder pair argument
 * groups by sorting a float measure. Tests check every generator against the claims' own
 * evaluation and every measure against the claim's residual (kind-hints.test.ts).
 */
import { rational, type Rational } from '@geomira/num/rational';
import type { Vec } from '@geomira/kernel/value';
import type { ClaimKindSpec, ClaimSymmetry, FinderHints, MeasureHint } from './kind';

type V = Vec<number>;

function is(lits: readonly Rational[], i: number, n: bigint): boolean {
  const x = lits[i];
  return x !== undefined && x.num === n && x.den === 1n;
}

/** Adjacent transpositions of positions 0..n − 1: every order of n arguments. */
function anyOrder(n: number): ClaimSymmetry[] {
  return Array.from({ length: n - 1 }, (_, i) => ({
    perm: Array.from({ length: n }, (_, j) => (j === i ? i + 1 : j === i + 1 ? i : j)),
  }));
}

function dist(p: V, q: V): number | undefined {
  const d = Math.hypot(p.x - q.x, p.y - q.y);
  return Number.isFinite(d) ? d : undefined;
}

/** ∡ABC (from line BA to line BC) in [0, π), or undefined for a coincident arm. */
function directed(a: V, b: V, c: V): number | undefined {
  const [ux, uy, vx, vy] = [a.x - b.x, a.y - b.y, c.x - b.x, c.y - b.y];
  if ((ux === 0 && uy === 0) || (vx === 0 && vy === 0)) return undefined;
  const t = Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
  const m = t < 0 ? t + Math.PI : t;
  return Number.isFinite(m) && m < Math.PI ? m : 0;
}

/** ∠ABC in [0, π], or undefined for a coincident arm. */
function undirected(a: V, b: V, c: V): number | undefined {
  const [ux, uy, vx, vy] = [a.x - b.x, a.y - b.y, c.x - b.x, c.y - b.y];
  if ((ux === 0 && uy === 0) || (vx === 0 && vy === 0)) return undefined;
  const t = Math.abs(Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy));
  return Number.isFinite(t) ? t : undefined;
}

function three(f: (a: V, b: V, c: V) => number | undefined) {
  return (pts: readonly V[]): number | undefined => {
    const [a, b, c] = pts;
    return a === undefined || b === undefined || c === undefined ? undefined : f(a, b, c);
  };
}

const deg = (x: Rational | undefined): number =>
  x === undefined ? NaN : ((Number(x.num) / Number(x.den)) * Math.PI) / 180;

const LENGTH: MeasureHint = {
  groups: [
    [0, 1],
    [2, 3],
  ],
  measure: (pts) => {
    const [p, q] = pts;
    return p === undefined || q === undefined ? undefined : dist(p, q);
  },
  target: (m, lits) => {
    const k = lits[0];
    return k === undefined ? NaN : (m * Number(k.num)) / Number(k.den);
  },
  unit: 'length',
  trivialAt: [0],
  groupSymmetry: [[1, 0]],
};

const angleGroups: readonly [readonly number[], readonly number[]] = [
  [0, 1, 2],
  [3, 4, 5],
];

/** The v1 kinds' data, by kind name. */
const HINTS: Readonly<Record<string, Pick<ClaimKindSpec, 'symmetry' | 'finder'>>> = {
  collinear: { symmetry: anyOrder(3), finder: { arity: 3 } },
  concyclic: { symmetry: anyOrder(4), finder: { arity: 4 } },
  concurrent: { symmetry: anyOrder(3), finder: { arity: 3 } },
  parallel: { symmetry: anyOrder(2), finder: {} },
  perpendicular: { symmetry: anyOrder(2), finder: {} },
  equal: { symmetry: anyOrder(2), finder: {} },
  on: { symmetry: [], finder: {} },
  tangent: { symmetry: anyOrder(2), finder: {} },
  // ADR-0042: the determinant condition vanishes for any order of the six points.
  conconic: { symmetry: anyOrder(6), finder: {} },
  length: {
    symmetry: [
      { perm: [1, 0, 2, 3, 4] },
      { perm: [0, 1, 3, 2, 4] },
      { perm: [2, 3, 0, 1, 4], when: (lits) => is(lits, 0, 1n) },
    ],
    finder: {
      literals: [[rational(1n)], [rational(2n)]],
      measure: LENGTH,
    },
  },
  ratio: {
    symmetry: [
      { perm: [4, 5, 6, 7, 0, 1, 2, 3] },
      { perm: [1, 0, 2, 3, 4, 5, 6, 7] },
      { perm: [0, 1, 3, 2, 4, 5, 6, 7] },
      { perm: [0, 1, 2, 3, 5, 4, 6, 7] },
      { perm: [0, 1, 2, 3, 4, 5, 7, 6] },
    ],
    finder: { notSearched: 'eight points: too many tuples to search in v1' },
  },
  ratio_value: {
    symmetry: [{ perm: [1, 0, 2, 3, 4] }, { perm: [0, 1, 3, 2, 4] }],
    finder: { notSearched: 'the same facts as length (AB = k·CD)' },
  },
  dangle: {
    symmetry: [
      { perm: [0, 3, 2, 1, 6, 5, 4] },
      { perm: [0, 4, 5, 6, 1, 2, 3], when: (lits) => is(lits, 0, 1n) },
    ],
    finder: {
      literals: [[rational(1n)]],
      measure: {
        groups: [
          [1, 2, 3],
          [4, 5, 6],
        ],
        measure: three(directed),
        // n = 1, the only literal searched: ∡ABC = ∡DEF (mod π).
        target: (m) => m,
        unit: 'angle',
        period: Math.PI,
        trivialAt: [0, Math.PI],
      },
    },
  },
  dangle_lines: {
    symmetry: [],
    finder: { literals: [30n, 45n, 60n, 120n, 135n, 150n].map((d) => [rational(d)]) },
  },
  angle_eq: {
    symmetry: [
      { perm: [2, 1, 0, 3, 4, 5] },
      { perm: [0, 1, 2, 5, 4, 3] },
      { perm: [3, 4, 5, 0, 1, 2] },
    ],
    finder: {
      measure: {
        groups: angleGroups,
        measure: three(undirected),
        target: (m) => m,
        unit: 'angle',
        trivialAt: [0, Math.PI],
        groupSymmetry: [[2, 1, 0]],
      },
    },
  },
  angle_sum: {
    symmetry: [
      { perm: [2, 1, 0, 3, 4, 5, 6] },
      { perm: [0, 1, 2, 5, 4, 3, 6] },
      { perm: [3, 4, 5, 0, 1, 2, 6] },
    ],
    finder: {
      literals: [[rational(90n)], [rational(180n)]],
      measure: {
        groups: angleGroups,
        measure: three(undirected),
        target: (m, lits) => deg(lits[0]) - m,
        unit: 'angle',
        trivialAt: [0, Math.PI],
        groupSymmetry: [[2, 1, 0]],
      },
    },
  },
  angle_linear: {
    symmetry: [{ perm: [2, 1, 0, 3, 4, 5, 6, 7] }, { perm: [0, 1, 2, 5, 4, 3, 6, 7] }],
    finder: { notSearched: 'specify the angle factor and degree offset in a claim' },
  },
  angle_diff: {
    symmetry: [{ perm: [2, 1, 0, 3, 4, 5, 6] }, { perm: [0, 1, 2, 5, 4, 3, 6] }],
    finder: {
      literals: [[rational(90n)]],
      measure: {
        groups: angleGroups,
        measure: three(undirected),
        target: (m, lits) => deg(lits[0]) + m,
        unit: 'angle',
        trivialAt: [0, Math.PI],
        groupSymmetry: [[2, 1, 0]],
      },
    },
  },
};

/** (A, B; C, D) = (B, A; D, C) = (C, D; A, B), the literal k (position 4) fixed (ADR-0040). */
const CROSS_RATIO: Pick<ClaimKindSpec, 'symmetry' | 'finder'> = {
  symmetry: [{ perm: [1, 0, 3, 2, 4] }, { perm: [2, 3, 0, 1, 4] }],
  finder: { notSearched: 'the value k is not searched (harmonic quadruples are)' },
};

/** A harmonic quadruple also keeps A ↔ B and C ↔ D: (B, A; C, D) = 1/(−1) = −1. */
const HARMONIC: Pick<ClaimKindSpec, 'symmetry' | 'finder'> = {
  symmetry: [{ perm: [1, 0, 2, 3] }, { perm: [0, 1, 3, 2] }, { perm: [2, 3, 0, 1] }],
  finder: { arity: 4 },
};

/** The kinds of Run 16a (ADR-0040): cross ratios and harmonic quadruples. */
const PROJECTIVE_HINTS: Readonly<Record<string, Pick<ClaimKindSpec, 'symmetry' | 'finder'>>> = {
  cross_ratio: CROSS_RATIO,
  harmonic: HARMONIC,
  cross_ratio_lines: CROSS_RATIO,
  harmonic_lines: HARMONIC,
};

/**
 * Triangles (ADR-0051): the same permutation of both triangles' vertices (A ↔ B with D ↔ E; the
 * cycle A → B → C with D → E → F) and the swap of the two triangles keep every similarity and
 * congruence of either orientation. Not searched: similar triangles that hold by construction
 * (a homothety, the medial triangle, a map's image) would flood "What is special?" while the
 * closure knows no rule that hides them.
 */
const TRIANGLE: Pick<ClaimKindSpec, 'symmetry' | 'finder'> = {
  symmetry: [
    { perm: [1, 0, 2, 4, 3, 5] },
    { perm: [1, 2, 0, 4, 5, 3] },
    { perm: [3, 4, 5, 0, 1, 2] },
  ],
  finder: {
    notSearched:
      'triangles: those similar by construction would flood the result (no rule hides them yet)',
  },
};

/** The kinds of ADR-0051: triangles, AB·CD = EF·GH, AB + CD = EF. */
const LENGTH_HINTS: Readonly<Record<string, Pick<ClaimKindSpec, 'symmetry' | 'finder'>>> = {
  similar: TRIANGLE,
  similar_direct: TRIANGLE,
  similar_opposite: TRIANGLE,
  congruent: TRIANGLE,
  congruent_direct: TRIANGLE,
  congruent_opposite: TRIANGLE,
  length_product: {
    symmetry: [
      { perm: [1, 0, 2, 3, 4, 5, 6, 7] },
      { perm: [2, 3, 0, 1, 4, 5, 6, 7] },
      { perm: [4, 5, 6, 7, 0, 1, 2, 3] },
    ],
    finder: { notSearched: 'eight points: too many tuples to search (as ratio)' },
  },
  length_sum: {
    symmetry: [
      { perm: [1, 0, 2, 3, 4, 5] },
      { perm: [2, 3, 0, 1, 4, 5] },
      { perm: [0, 1, 2, 3, 5, 4] },
    ],
    finder: { notSearched: 'a sum of lengths is not a measure the finder pairs (numeric facts)' },
  },
};

/** The names the hints table covers (a test checks it against the kinds). */
export const HINTED_KINDS: readonly string[] = Object.freeze([
  ...Object.keys(HINTS),
  ...Object.keys(PROJECTIVE_HINTS),
  ...Object.keys(LENGTH_HINTS),
]);

function hintOf(name: string): Pick<ClaimKindSpec, 'symmetry' | 'finder'> | undefined {
  return HINTS[name] ?? PROJECTIVE_HINTS[name] ?? LENGTH_HINTS[name];
}

/** The kind with its symmetries and finder hints attached (unchanged when the table has none). */
export function withHints(spec: ClaimKindSpec): ClaimKindSpec {
  const h = hintOf(spec.name);
  return h === undefined ? spec : { ...spec, ...h };
}

/** For tests: a hint's finder data, or undefined. */
export function hintsOf(name: string): FinderHints | undefined {
  return hintOf(name)?.finder;
}
