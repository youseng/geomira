/** One degree of freedom, independent of canvas zoom and the current sample (ADR-0100). */
import { FloatField } from '@geomira/num/float-field';
import { allowed, componentAt, type Track } from './condition/geometry';
import { member } from './condition/member';
import type { DocObject, Document } from './document';
import { exprEquals, type CallExpr, type Expr } from './expr';
import { gliderPoint } from './glider';
import { exprDepth, FLOAT_ARG_LIMIT, MAX_EXPR_DEPTH } from './limits';
import { tracePoint } from './trace-tool';
import type { EvalContext } from './tool';
import { pointOf, type Line, type Point, type Value } from './value';

export type Motion = (t: number) => Point<number> | undefined;

/** Keeping an explicit finite range prevents one asymptote from swallowing Fit.
 * A full line spans five defining vectors, a ray four. Segment and arc endpoints
 * are both included. The two rays outside an interval have a break at 1/2. */
function lineParameter(line: Line<number>, t: number): number | undefined {
  const { lo, hi } = line;
  if (lo === null && hi === null) return 5 * t - 2;
  if (lo === null) return (hi ?? 0) - 4 * (1 - t);
  if (hi === null) return lo + 4 * t;
  if (!line.outside) return lo + (hi - lo) * t;
  if (t === 0.5) return undefined;
  // Put the finite endpoints at 0 and 1 so neither is lost at the break.
  return t < 0.5 ? lo - 8 * t : hi + 8 * (1 - t);
}

function pathPosition(host: Value<number>, t: number, ctx: EvalContext): Point<number> | undefined {
  if (t < 0 || t > 1 || !Number.isFinite(t)) return undefined;
  if (host.kind === 'trace') {
    const v = tracePoint(FloatField, host, t);
    return v.kind === 'point' ? v : undefined;
  }
  if (host.kind === 'conic') {
    const v = gliderPoint(
      FloatField,
      host,
      { form: 'stereo', u: Math.cos(Math.PI * t), v: Math.sin(Math.PI * t) },
      ctx,
    );
    return v.kind === 'point' ? v : undefined;
  }
  if (host.kind === 'line') {
    const u = lineParameter(host, t);
    if (u === undefined) return undefined;
    const v = pointOf(host.p.x + u * host.d.x, host.p.y + u * host.d.y);
    return Math.max(Math.abs(v.x), Math.abs(v.y)) <= FLOAT_ARG_LIMIT ? v : undefined;
  }
  if (host.kind !== 'circle') return undefined;
  const v = member(host, t, ctx);
  return typeof v === 'object' && v.kind === 'point' ? v : undefined;
}

function conditional(
  track: Track | undefined,
  key: Expr | undefined,
  ctx: EvalContext,
): Motion | string {
  const s =
    key?.kind === 'str' && key.value !== 'ratio' && track
      ? componentAt(track.components ?? [track], Number(key.value))
      : track;
  if (!s || s.kind === 'point') return 'Choose a moving point on a continuous path.';
  return (t) => {
    const p = pathPosition(s, t, ctx);
    return p && (s.kind !== 'line' || allowed(s, p, ctx)) ? p : undefined;
  };
}

/** Literal parameters are necessary: a computed glider must keep its defining constraint. */
export function driverKind(o: DocObject | undefined): 'free' | 'glider' | undefined {
  if (!o || o.managedBy !== undefined) return undefined;
  const d = o.def;
  if (d.kind !== 'call' || d.selectors.length) return undefined;
  if (d.tool === 'point' && d.args.length === 2 && d.args.every((a) => a.kind === 'lit'))
    return 'free';
  if (
    d.tool === 'on' &&
    (d.args.length === 2 || d.args.length === 3) &&
    d.args.slice(1).every((a) => a.kind === 'lit')
  )
    return 'glider';
  if (
    d.tool === 'condition_member' &&
    d.args[1]?.kind === 'lit' &&
    (d.args.length === 2 ||
      (d.args.length === 3 && d.args[2]?.kind === 'str' && d.args[2].value !== 'choose'))
  )
    return 'glider';
  return undefined;
}

/** A parameter edit may rebuild its inline carrier. Compare the whole recipe, including
 * selectors and the chosen component of a conditional glider, not just referenced IDs. */
function sameMotion(before: DocObject, after: DocObject): boolean {
  const a = before.def,
    b = after.def;
  if (
    !driverKind(before) ||
    !driverKind(after) ||
    a.kind !== 'call' ||
    b.kind !== 'call' ||
    a.tool !== b.tool ||
    a.args.length !== b.args.length
  )
    return false;
  if (a.tool === 'point') return true;
  if (exprDepth(a) > MAX_EXPR_DEPTH || exprDepth(b) > MAX_EXPR_DEPTH) return false;
  const first = a.args[0],
    next = b.args[0];
  if (!first || !next || !exprEquals(first, next)) return false;
  const k = a.args[2],
    j = b.args[2];
  return a.tool !== 'condition_member' || (!k && !j) || !!(k && j && exprEquals(k, j));
}

/** Only one literal position may have changed. Replacements, graph changes and callers
 * without the original document always take the ordinary reevaluation path. */
export function movedDriver(
  before: Document,
  after: Document,
  changed: ReadonlySet<number>,
): number | undefined {
  if (changed.size !== 1 || before.objects.length !== after.objects.length) return undefined;
  let driver: number | undefined;
  for (const [i, b] of after.objects.entries()) {
    const a = before.objects[i];
    if (a === b) continue;
    if (!a || a.id !== b.id || a.name !== b.name || a.managedBy !== b.managedBy) return undefined;
    if (a.def === b.def) continue;
    if (driver !== undefined || !changed.has(b.id) || !sameMotion(a, b)) return undefined;
    driver = b.id;
  }
  return driver;
}

/** A regular glider can sit at a pole or a missing piece; malformations of its definition
 * must still be rejected, including a stereographic pair with no projective direction. */
function gliderProblem(
  d: CallExpr,
  host: Value<number>,
  read: (a: Expr) => Value<number>,
  ctx: EvalContext,
): string | undefined {
  const pair = d.tool === 'on' && d.args.length === 3;
  if ((host.kind === 'line' || host.kind === 'trace') && pair)
    return 'This path needs one parameter.';
  if (host.kind === 'conic' && !pair) return 'A conic glider needs two parameters.';
  if (host.kind === 'circle' && pair && !host.anchor)
    return 'Use one angle parameter on a circle without an anchor.';
  const params = d.args.slice(1, pair ? 3 : 2).map(read);
  if (params.some((p) => p.kind !== 'number' || !(Math.abs(p.v) <= FLOAT_ARG_LIMIT)))
    return 'The glider parameters are outside the supported range.';
  if (
    pair &&
    params.every((p) => p.kind === 'number' && FloatField.isZero(p.v, 'dimensionless', ctx))
  )
    return 'A glider needs a parameter pair other than (0, 0).';
  return undefined;
}

/** The free point's virtual path does not replace its definition. Missing paths, changing
 * carriers and dependent inputs are refused before taking any samples. */
export function motionOf(
  driver: DocObject,
  explicit: Expr | undefined,
  read: (a: Expr) => Value<number>,
  ctx: EvalContext,
): Motion | string {
  const d = driver.def,
    kind = driverKind(driver);
  if (!kind || d.kind !== 'call') return 'Choose a glider or a free point as the moving point.';
  if (kind === 'free' && !explicit)
    return 'Choose a path for the free point, for example trace(X, P, segment(A, B)).';
  if (kind === 'glider' && explicit) return 'A glider already has a path. Omit the extra path.';
  const expr = explicit ?? d.args[0];
  if (!expr) return 'The moving point has no path.';
  const host = read(expr);
  if (kind === 'glider') {
    const bad = gliderProblem(d, host, read, ctx);
    if (bad) return bad;
  }
  if (d.tool === 'condition_member') {
    const track =
      host.kind === 'point' || host.kind === 'line' || host.kind === 'circle' ? host : undefined;
    return conditional(track, d.args[2], ctx);
  }
  if (
    host.kind !== 'line' &&
    host.kind !== 'circle' &&
    host.kind !== 'conic' &&
    host.kind !== 'trace'
  )
    return 'The moving point needs a defined line, segment, ray, circle, arc or conic.';
  if (host.kind === 'conic' && !host.anchor) return 'Choose a conic with a known point.';
  return (t) => pathPosition(host, t, ctx);
}
