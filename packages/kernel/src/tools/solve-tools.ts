/**
 * solve (ADR-0087 decision 5): a point of a line, segment, ray, circle or arc where
 * a condition lhs = rhs holds, the root nearest a stored hint (the carrier parameter of the
 * solution when it was placed, updated by the editor during drags). unknown() is solve's bound
 * placeholder, not a tool: the evaluator evaluates lhs and rhs with unknown() bound to each
 * trial point (evaluate.ts), and unknown() anywhere else is Undefined. A call whose sides are
 * already numbers (compute) is the constant condition: infinitely many solutions or none.
 */
import type { Field } from '@geomira/num/field';
import type { EvalContext, Signature, ToolSpec } from '../tool';
import { undef, type Capability, type Value } from '../value';
import { badArgs } from './args';
import { solveNear, type Residual, type SolveMode } from './solve';

/** solve's bound placeholder unknown() (not a tool: a point inside solve, Undefined elsewhere). */
export const UNKNOWN = 'unknown';

const ON: readonly Capability[] = ['linear', 'round'];
const SIGNATURES: readonly Signature[] = ON.flatMap((on) => [
  { params: [on, 'number', 'number', 'number'] },
  { params: [on, 'number', 'number', 'number', 'number'] },
]);

function modeOf<T>(F: Field<T>, v: Value<T> | undefined): SolveMode | undefined {
  if (v === undefined) return 0;
  if (v.kind !== 'number') return undefined;
  const m = F.toNumber(v.v);
  return m === 0 ? 0 : m === 1 ? 1 : undefined;
}

/** solve(object, hint, lhs, rhs[, mode]) with the sides given as values. */
export function solveValues<T>(
  F: Field<T>,
  args: readonly Value<T>[],
  ctx: EvalContext,
  sides: Residual<T>,
): Value<T> {
  const [carrier, hint, , , modeArg] = args;
  if (carrier?.kind !== 'line' && carrier?.kind !== 'circle')
    return undef('solve: the object must be a line, segment, ray, circle or arc');
  if (hint?.kind !== 'number') return undef('solve: the hint must be a number');
  const mode = modeOf(F, modeArg);
  if (mode === undefined) return undef('solve: the mode must be 0 (=) or 1 (≡ mod 180°)');
  return solveNear(F, carrier, F.toNumber(hint.v), sides, mode, ctx);
}

/** Whether args match solve(object, number, number, number[, number]). */
function accepts<T>(args: readonly Value<T>[]): boolean {
  const [on, ...rest] = args;
  return (
    (on?.kind === 'line' || on?.kind === 'circle') &&
    (rest.length === 3 || rest.length === 4) &&
    rest.every((a) => a.kind === 'number')
  );
}

function computeSolve<T>(F: Field<T>, args: readonly Value<T>[], ctx: EvalContext): Value<T> {
  if (!accepts(args)) return badArgs('solve');
  const [, , l, r] = args;
  return solveValues(F, args, ctx, () =>
    l?.kind === 'number' && r?.kind === 'number'
      ? { l: l.v, r: r.v }
      : undef('solve: the sides must be numbers'),
  );
}

const SEG = {
  through: [
    ['-4', '-1'],
    ['6', '-1'],
  ],
  as: 'segment',
} as const;
const U = { call: 'unknown', args: [] } as const;

export const SOLVE_TOOLS: readonly ToolSpec[] = [
  {
    id: 'solve',
    name: 'solve',
    family: 'points',
    signatures: SIGNATURES,
    outputKinds: ['point'],
    compute: computeSolve,
    degenerate: [
      'an exact field (Q, mod p) → Inexact (the roots are found numerically)',
      'a circle of radius 0 or a line without direction → Undefined',
      'the condition holds at every sampled point → Undefined (infinitely many)',
      'the condition holds on a whole stretch of the object → Undefined (infinitely many)',
      'no root → Undefined (no solution)',
      'two roots equally near the hint → Undefined (ambiguous)',
      'a side undefined at a trial point → that point is skipped',
      'mode other than 0 or 1 → Undefined',
      'unknown() outside solve(…) → Undefined',
    ],
    export: 'numeric',
    doc: 'solve(l, t, lhs, rhs) / solve(c, θ, lhs, rhs): the point P of the object where lhs = rhs, with unknown() standing for P in lhs and rhs, the root nearest the stored hint (the parameter t of p + t·d on a line, the angle θ in degrees on a circle); a fifth argument 1 compares mod 180° (directed angles). Found numerically.',
    examples: [
      {
        args: [
          SEG,
          '0.5',
          { call: 'dist', args: [U, ['0', '3']] },
          { call: 'dist', args: [U, ['4', '3']] },
        ],
      },
      {
        args: [
          { call: 'circle', args: [['0', '0'], '5'] },
          '30',
          { call: 'angle', args: [['-1', '0'], U, ['1', '0']] },
          '20',
        ],
      },
    ],
  },
];
