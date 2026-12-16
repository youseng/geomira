/** The numerical locus constructors (ADR-0100). Only trace itself binds a document input.
 * Its non-constant case is evaluated with the dependency graph, in trace-eval.ts. */
import { fromNumber } from '@geomira/num/rational';
import { isInexact, type Field } from '@geomira/num/field';
import type { ExampleArg, ToolSpec } from './tool';
import { badArgs } from './tools/args';
import { pointOf, undef, type Locus, type Value, type Vec } from './value';

/**
 * A target independent of the input is exactly stationary, including in the rational
 * fields. No single envelope is distinguished by repetitions of the same line.
 */
export function stationaryTrace<T>(target: Value<T>): Value<T> {
  if (target.kind !== 'point') return undef('A fixed line has no unique envelope.');
  return {
    kind: 'trace',
    paths: [[{ x: target.x, y: target.y, t: 0 }]],
    fit: { kind: 'point', point: target, maxError: 0 },
    envelope: false,
    truncated: false,
    evaluations: 1,
  };
}

function independent<T>(F: Field<T>, args: readonly Value<T>[]): Value<T> {
  const [target, driver, host] = args;
  if (
    (target?.kind !== 'point' && target?.kind !== 'line') ||
    driver?.kind !== 'point' ||
    !(
      args.length === 2 ||
      (args.length === 3 &&
        (host?.kind === 'circle' || host?.kind === 'line' || host?.kind === 'conic'))
    )
  )
    return badArgs('trace');
  if (!host) return undef('Use a named glider, or specify a path for a free point.');
  if (
    (host.kind === 'line' && F.eq(host.d.x, F.zero) && F.eq(host.d.y, F.zero)) ||
    (host.kind === 'circle' && (F.eq(host.r2, F.zero) || F.toNumber(host.r2) < 0))
  )
    return undef('The moving point needs a nondegenerate path.');
  return stationaryTrace(target);
}

/** A requested shape must still match. An absent or different fit gives Undefined,
 * so downstream objects keep their original branch and argument contracts. */
function support<T>(args: readonly Value<T>[]): Value<T> {
  const [locus, shape] = args;
  if (
    locus?.kind !== 'trace' ||
    !(args.length === 1 || (args.length === 2 && shape?.kind === 'string'))
  )
    return badArgs('trace_fit');
  const fit = locus.fit;
  if (shape?.kind === 'string' && shape.s !== fit.kind)
    return undef(
      'The trace does not have the requested fit. Choose point, line, circle, ellipse, parabola or hyperbola.',
    );
  switch (fit.kind) {
    case 'point':
      return fit.point;
    case 'line':
      return fit.line;
    case 'circle':
      return fit.circle;
    case 'ellipse':
    case 'hyperbola':
    case 'parabola':
      return fit.conic;
    case 'unclassified':
      return undef('The samples have no reliable point, line, circle or conic fit.');
  }
}

/** A glider on the drawn polyline, parameterized by the source fraction (never across a gap). */
export function tracePoint<T>(F: Field<T>, locus: Locus<T>, s: T): Value<T> {
  if (locus.fit.kind === 'point' && locus.evaluations === 1) return locus.fit.point;
  const t = Math.max(0, Math.min(1, F.toNumber(s)));
  for (const path of locus.paths) {
    for (const [i, b] of path.entries()) {
      if (t === b.t) return pointOf(b.x, b.y);
      const a = path[i - 1];
      if (!a || a.t >= t || b.t <= t) continue;
      const k = F.fromRational(fromNumber((t - a.t) / (b.t - a.t)));
      if (isInexact(k)) return k;
      return pointOf(F.add(a.x, F.mul(k, F.sub(b.x, a.x))), F.add(a.y, F.mul(k, F.sub(b.y, a.y))));
    }
  }
  return undef('No traced point at this position. The path has a gap.');
}

/** Nearest visible stroke, retaining its parameter. Separate paths are never joined. */
export function nearestTrace(
  locus: Locus,
  at: Vec<number>,
): { t: number; gap: number; lo: number; hi: number } | undefined {
  let best: { t: number; gap: number; lo: number; hi: number } | undefined;
  for (const path of locus.paths) {
    for (const [i, b] of path.entries()) {
      if (i === 0 && path.length > 1) continue;
      const a = path[i - 1] ?? b,
        dx = b.x - a.x,
        dy = b.y - a.y;
      const dd = dx * dx + dy * dy;
      const k = dd > 0 ? Math.max(0, Math.min(1, ((at.x - a.x) * dx + (at.y - a.y) * dy) / dd)) : 0;
      const gap = Math.hypot(at.x - a.x - k * dx, at.y - a.y - k * dy);
      if (Number.isFinite(gap) && (!best || gap < best.gap)) {
        best = { t: a.t + k * (b.t - a.t), gap, lo: a.t, hi: b.t };
      }
    }
  }
  return best;
}

const fixed: readonly ExampleArg[] = [
  ['1', '2'],
  ['0', '0'],
  {
    through: [
      ['0', '0'],
      ['4', '0'],
    ],
    as: 'segment',
  },
];
export const TRACE_TOOLS: readonly ToolSpec[] = [
  {
    name: 'trace',
    id: 'trace',
    family: 'display',
    signatures: [
      { params: ['point', 'point'] },
      { params: ['linear', 'point'] },
      { params: ['point', 'point', 'curve'] },
      { params: ['linear', 'point', 'curve'] },
      { params: ['point', 'point', 'conic'] },
      { params: ['linear', 'point', 'conic'] },
    ],
    outputKinds: ['trace'],
    compute: independent,
    degenerate: ['no moving path → Undefined'],
    export: 'numeric',
    doc: 'trace(X, D) samples X as the named glider D moves. trace(X, P, c) moves free P virtually along an independent path c. A line target gives its envelope. Gaps remain separate. An independent point has a stationary trace. Only the stationary case is exact.',
    examples: [{ args: fixed }],
  },
  {
    name: 'trace_fit',
    id: 'trace_fit',
    family: 'display',
    signatures: [{ params: ['trace'] }, { params: ['trace', 'string'] }],
    outputKinds: ['point', 'line', 'circle', 'conic'],
    compute: (_F, args) => support(args),
    degenerate: ['unclassified trace → Undefined'],
    export: 'numeric',
    doc: 'Construct the full fitted figure, which can extend past the sampled portion. Use trace_fit(k, "line") to keep a line or become undefined if its shape changes. The other choices are point, circle, ellipse, parabola and hyperbola. Omit the shape to follow any recognised fit.',
    examples: [
      { args: [{ call: 'trace', args: fixed }] },
      { args: [{ call: 'trace', args: fixed }, { text: 'point' }] },
    ],
  },
];
