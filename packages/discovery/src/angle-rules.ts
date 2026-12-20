/**
 * Direction variables and the angle rows of particular constructions (ADR-0039), for the angle
 * lattice of angles.ts: a direction is the parallel class of a known line, else its segment;
 * a midline MN (closure-mid.ts) is parallel to YZ; a bisector l of ∠PVQ (internal or external)
 * satisfies 2·d(l) ≡ d(VP) + d(VQ) (mod 180°), which holds in every case its tool defines,
 * the straight and the zero angle included; an isosceles triangle MXY has equal base angles,
 * d(MX) + d(MY) ≡ 2·d(XY).
 */
import { aliases, directionInputs, lineInputs, midKey } from './closure-reasons';
import type { Input } from './provenance';
import { midlines } from './closure-mid';
import type { ClosureState } from './closure-view';

/** A linear congruence Σ k·var ≡ value (mod 180°). */
export interface Linear {
  readonly terms: readonly (readonly [string, number])[];
  readonly value: number;
  readonly inputs: Input[];
  readonly rule: string;
}

/** Tools whose line l through V bisects ∠PVQ (args P, V, Q). */
const BISECTORS: readonly string[] = ['bisector', 'ext_bisector'];

/** The direction variable of the line through two apart points. */
export function pointDir(
  c: ClosureState,
  p: string,
  q: string,
  inputs?: Input[],
): string | undefined {
  if (!c.apart(p, q)) return undefined;
  const l = c.lineThrough(p, q);
  if (inputs !== undefined) {
    if (l === undefined) inputs.push(...aliases(c, [p, q]));
    else inputs.push(...lineInputs(c, p, q, l), ...directionInputs(c, l));
  }
  return l === undefined ? `S:${c.segment(p, q)}` : `P:${c.parallelClass(l)}`;
}

/** The direction variable of a line term. */
export function lineDir(c: ClosureState, l: string, inputs?: Input[]): string | undefined {
  inputs?.push(...directionInputs(c, l));
  return c.isLine(l) ? `P:${c.parallelClass(c.lines.find(l))}` : undefined;
}

export const MIDLINE_RULE = 'Triangle midline';
export const BISECTOR_RULE = 'Angle bisector';

/** d(MN) ≡ d(YZ) for each midline. */
function* midlineRows(c: ClosureState): Generator<Linear, void, unknown> {
  for (const [m, n, y, z, x] of midlines(c)) {
    const inputs: Input[] = [c.reasons?.get(midKey(m, x, y)), c.reasons?.get(midKey(n, x, z))];
    const [a, b] = [pointDir(c, m, n, inputs), pointDir(c, y, z, inputs)];
    if (a !== undefined && b !== undefined && a !== b)
      yield {
        rule: MIDLINE_RULE,
        inputs,
        terms: [
          [a, 1],
          [b, -1],
        ],
        value: 0,
      };
  }
}

/** 2·d(l) − d(VP) − d(VQ) ≡ 0 for each bisector term l of ∠PVQ. */
function* bisectorRows(c: ClosureState): Generator<Linear, void, unknown> {
  for (const [key, t] of c.terms.terms) {
    if (t.expr.kind !== 'call' || !BISECTORS.includes(t.expr.tool)) continue;
    const [p, v, q] = t.expr.args.map((a) => c.terms.exprKeys.get(a));
    if (p === undefined || v === undefined || q === undefined) continue;
    const inputs: Input[] = [];
    const [l, a, b] = [
      lineDir(c, key, inputs),
      pointDir(c, v, p, inputs),
      pointDir(c, v, q, inputs),
    ];
    if (l === undefined || a === undefined || b === undefined) continue;
    yield {
      rule: BISECTOR_RULE,
      inputs,
      terms: [
        [l, 2],
        [a, -1],
        [b, -1],
      ],
      value: 0,
    };
  }
}

/** d(MX) + d(MY) − 2·d(XY) ≡ 0 for each isosceles triangle MXY (MX = MY): its base angles. */
function* isoscelesRows(c: ClosureState): Generator<Linear, void, unknown> {
  for (const key of c.isosceles) {
    const [m, x, y] = key.split('|');
    if (m === undefined || x === undefined || y === undefined) continue;
    const inputs: Input[] = [c.lengths.why(c.segment(m, x), c.segment(m, y))];
    const [a, b, base] = [
      pointDir(c, m, x, inputs),
      pointDir(c, m, y, inputs),
      pointDir(c, x, y, inputs),
    ];
    if (a === undefined || b === undefined || base === undefined) continue;
    yield {
      rule: 'Isosceles base angles',
      inputs,
      terms: [
        [a, 1],
        [b, 1],
        [base, -2],
      ],
      value: 0,
    };
  }
}

/** The rows of the particular constructions above. */
export function* constructionRows(c: ClosureState): Generator<Linear, void, unknown> {
  yield* midlineRows(c);
  yield* bisectorRows(c);
  yield* isoscelesRows(c);
}
