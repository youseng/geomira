/**
 * Static kinds of a call (internal): which overloads a call's argument kinds can match, and
 * the kinds the result can then have. Shared by the selector checks (selector-check.ts
 * `staticKinds`) and the derived layers (derived.ts `exprKinds`), so both narrow a call to
 * the overloads its arguments can resolve to (ADR-0007 decisions 4 and 8): reflect(l) is a
 * transform, reflect(A, l) a point, and an image keeps its figure's kinds (Signature
 * `preserves`): reflect(l, k), apply(T, l) and a managed image l* are lines, never circles,
 * unless the map may be a Möbius map (ADR-0032 decision 13): a transform whose kinds include
 * the static kind 'mobius' (the inversion tools' output; compose and inverse of one) images a
 * line or a circle as a line or a circle.
 */
import type { Expr } from './expr';
import type { Signature, ToolSpec } from './tool';
import { capabilityKinds, type ValueKind } from './value';

/** The kinds of each argument (undefined: unknown, which may be anything). */
export type ArgKinds = readonly (readonly ValueKind[] | undefined)[];

/** Whether a signature takes these arguments, given the kinds each may have. */
export function fits(s: Signature, args: ArgKinds): boolean {
  if (args.length < s.params.length || (args.length > s.params.length && s.rest === undefined))
    return false;
  return args.every((k, i) => {
    const cap = s.params[i] ?? s.rest;
    if (cap === undefined) return false;
    const taken = capabilityKinds(cap);
    // ADR-0086 (Signature.certain): an unknown argument, or one that may be another kind,
    // does not match.
    if (s.certain === true) return k !== undefined && k.every((x) => taken.includes(x));
    return k === undefined || k.some((x) => taken.includes(x));
  });
}

/** Whether an argument of a 'transform' parameter of `s` may be a map of this static kind. */
function mapArg(s: Signature, args: ArgKinds, marker: 'mobius' | 'projective'): boolean {
  return args.some((k, i) => (s.params[i] ?? s.rest) === 'transform' && k?.includes(marker));
}

/**
 * A point or a point at infinity under a map that may be projective may be either (ADR-0040), and
 * the line at infinity's image may be a line (ADR-0086; a line sent to infinity is the exception,
 * as a point on the sent line is, and the static kinds keep it a line),
 * and a circle's image may be a conic (ADR-0042: a projective map never gives a circle).
 */
function exchangePoints(kinds: readonly ValueKind[]): readonly ValueKind[] {
  const pt = kinds.includes('point') || kinds.includes('ideal_point');
  const ln = kinds.includes('ideal_line');
  const withPoints = [
    ...new Set<ValueKind>([
      ...kinds,
      ...(pt ? (['point', 'ideal_point'] as const) : []),
      ...(ln ? (['line', 'ideal_line'] as const) : []),
    ]),
  ];
  return withPoints.includes('circle') && !withPoints.includes('conic')
    ? [...withPoints, 'conic']
    : withPoints;
}

/** A line or a circle under a map that may be Möbius may be either (ADR-0032). */
function exchangeCurves(kinds: readonly ValueKind[]): readonly ValueKind[] {
  const curve = kinds.includes('line') || kinds.includes('circle');
  return curve ? [...new Set<ValueKind>([...kinds, 'line', 'circle'])] : kinds;
}

/**
 * The kinds of an overload's result: the kinds of the preserved argument that its parameter
 * takes (an unknown argument: every kind of the parameter), lines and circles exchanged under
 * a map that may be Möbius, points and points at infinity under one that may be projective;
 * else `output` (with 'mobius' or 'projective' added to a transform computed from one), else
 * the tool's outputKinds.
 */
function overloadKinds(tool: ToolSpec, s: Signature, args: ArgKinds): readonly ValueKind[] {
  const cap = s.preserves === undefined ? undefined : s.params[s.preserves];
  const [mob, proj] = [mapArg(s, args, 'mobius'), mapArg(s, args, 'projective')];
  if (s.preserves === undefined || cap === undefined) {
    const out = s.output ?? tool.outputKinds;
    if (!out.includes('transform')) return out;
    const extra: ValueKind[] = [];
    if (mob && !out.includes('mobius')) extra.push('mobius');
    if (proj && !out.includes('projective')) extra.push('projective');
    return extra.length === 0 ? out : [...out, ...extra];
  }
  const taken = capabilityKinds(cap);
  const arg = args[s.preserves];
  const kept = arg === undefined ? taken : taken.filter((k) => arg.includes(k));
  const curves = mob ? exchangeCurves(kept) : kept;
  return proj ? exchangePoints(curves) : curves;
}

/**
 * The kinds a call of `tool` on arguments of these kinds can have: the union over the
 * overloads the arguments can match, or undefined when none can.
 */
export function callKinds(
  tool: ToolSpec,
  args: ArgKinds,
  expressions: readonly Expr[],
): readonly ValueKind[] | undefined {
  const sigs = tool.signatures.filter((s) => fits(s, args));
  if (sigs.length === 0) return undefined;
  // A requested fit is undefined if its shape changes. Only an explicit literal
  // narrows the possible kinds, never the figure at the time of parsing.
  const shape = expressions[1];
  if (tool.name === 'trace_fit' && shape?.kind === 'str') {
    const k = shape.value;
    if (k === 'line' || k === 'circle' || k === 'point') return [k];
    if (k === 'ellipse' || k === 'parabola' || k === 'hyperbola') return ['conic'];
  }
  return [...new Set(sigs.flatMap((s) => overloadKinds(tool, s, args)))];
}
