/**
 * The condition of a such-that statement (ADR-0087) as a PLAN: which condition tool solves it
 * and with which arguments (after the carrier), or which curve the carrier meets (intersect),
 * read from the claim notation's sides with the unknown point P:
 *   PA = PE → equidistant(A, E) · PA = r, PA = BC, PA = k·BC → at_distance ·
 *   PA = k·PB, PA/PB = k, PA/PB = CD/EF → in_ratio (k = 1: equidistant) ·
 *   ∠APB = θ | ∠XYZ → sees · ∠PAB = θ | ∠XYZ → angle_from · ∠PAB = ∠PBA → equidistant(A, B) ·
 *   ∡APB = θ | ∡XYZ → dsees · ∡PAB = ∡PCD (P first in both, or last in both) →
 *   dsees(A, C, line(A, B), line(C, D)) · dist(P, ℓ) = r → dist_line ·
 *   dist(P, ℓ) = dist(P, m) → equidistant_lines · area(P, A, B) = k → area_point ·
 *   power(P, ω) = power(P, γ) → equal_power · power(P, ω) = k → at_power ·
 *   PA ⟂ PB → sees(A, B, 90) · PA ⟂ ℓ, PA ∥ ℓ → the perpendicular / parallel through A ·
 *   A, P, X collinear → line AX · P, A, B, C concyclic → circle ABC · PA tangent ω →
 *   tangent_from(A, ω) (two tangents).
 * Sides of one relation may come in either order. Anything else is not one of these forms
 * (the universal solver, solve, then takes it: build-such-that.ts).
 */
import type { Condition, ExprNode } from './ast';
import type { Side } from './parse-notation';
import type { SuchCondition } from './ast';

export type Plan =
  /** tool(carrier, args…): `exclude` names the points where the condition is undefined. */
  | {
      readonly kind: 'tool';
      readonly tool: string;
      readonly args: readonly ExprNode[];
      readonly exclude: readonly string[];
    }
  /** intersect(carrier, curve), or one curve per entry (two tangents). */
  | {
      readonly kind: 'curves';
      readonly curves: readonly ExprNode[];
      readonly through: readonly string[];
    };

/** What the classifier needs to know about names: the unknown and the kinds of objects. */
export interface Names {
  readonly unknown: string;
  kindOf(name: string): 'point' | 'line' | 'circle' | 'other' | undefined;
}

/** Calls that make a line (the short notation's `AE` inside dist(P, AE) is line(A, E)). */
const LINE_CALLS: readonly string[] = Object.freeze([
  'line',
  'segment',
  'ray',
  'perp',
  'parallel',
  'perp_bisector',
  'bisector',
  'ext_bisector',
  'tangent',
  'polar',
  'radical_axis',
]);

/** Whether an expression is a line: a line call, or the name of a line object. */
function isLine(e: ExprNode, n: Names): boolean {
  if (e.kind === 'call') return LINE_CALLS.includes(e.tool);
  return e.kind === 'name' && n.kindOf(e.name) === 'line';
}

const isName = (e: ExprNode | undefined, n: string): boolean => e?.kind === 'name' && e.name === n;
const nameOf = (e: ExprNode | undefined): string | undefined =>
  e?.kind === 'name' ? e.name : undefined;

/** Whether the unknown occurs in an expression. */
export function mentions(e: ExprNode, p: string): boolean {
  switch (e.kind) {
    case 'name':
      return e.name === p;
    case 'num':
    case 'str':
      return false;
    case 'call':
      return (
        e.args.some((a) => mentions(a, p)) ||
        e.selectors.some((s) => 'args' in s && s.args.some((a) => mentions(a, p)))
      );
    case 'pair':
      return mentions(e.x, p) || mentions(e.y, p);
    case 'binary':
      return mentions(e.left, p) || mentions(e.right, p);
    case 'neg':
      return mentions(e.operand, p);
    default:
      return false;
  }
}

function sideMentions(s: Side, p: string): boolean {
  return 'pts' in s
    ? s.pts.some((x) => mentions(x, p)) ||
        ('k' in s && mentions(s.k, p)) ||
        ('n' in s && mentions(s.n, p))
    : mentions(s.e, p);
}

const call = (tool: string, args: readonly ExprNode[], span: ExprNode['span']): ExprNode => ({
  kind: 'call',
  tool,
  args,
  selectors: [],
  span,
});

/** The other end of a segment [P, X] or [X, P]; undefined unless exactly one end is P. */
function otherEnd(pts: readonly ExprNode[], p: string): ExprNode | undefined {
  const [a, b] = pts;
  if (pts.length !== 2 || a === undefined || b === undefined) return undefined;
  if (isName(a, p) && !mentions(b, p)) return b;
  if (isName(b, p) && !mentions(a, p)) return a;
  return undefined;
}

/** A number side (no P): its expression; an angle of three points is not one. */
function numberOf(s: Side, p: string): ExprNode | undefined {
  if ((s.t === 'num' || s.t === 'expr') && !mentions(s.e, p)) return s.e;
  return undefined;
}

/** The angle value of a side for an angle condition: a number, or ∠XYZ / ∡XYZ (no P). */
function angleValue(s: Side, p: string, directed: boolean): readonly ExprNode[] | undefined {
  const n = numberOf(s, p);
  if (n !== undefined) return [n];
  if (sideMentions(s, p)) return undefined;
  if (!directed && s.t === 'angle' && s.pts.length === 3) return s.pts;
  // ∠APB = k·∠XYZ: θ = k·∠XYZ as a number (no solution when it is not below 180°).
  if (!directed && s.t === 'kangle' && s.pts.length === 3)
    return [call('mul', [s.k, call('angle', s.pts, s.span)], s.span)];
  if (directed && s.t === 'dangle' && s.n === undefined && s.pts.length === 3) return s.pts;
  return undefined;
}

const tool = (
  t: string,
  args: readonly ExprNode[],
  exclude: readonly (string | undefined)[] = [],
): Plan => ({
  kind: 'tool',
  tool: t,
  args,
  exclude: exclude.flatMap((x) => (x === undefined ? [] : [x])),
});

function segmentPlan(l: Side, r: Side, n: Names, span: ExprNode['span']): Plan | undefined {
  if (l.t !== 'seg') return undefined;
  const p = n.unknown;
  const A = otherEnd(l.pts, p);
  if (A === undefined) return undefined;
  const lineA = isLine(A, n);
  if (r.t === 'seg') {
    const B = otherEnd(r.pts, p);
    if (B !== undefined) {
      const lineB = isLine(B, n);
      if (lineA && lineB) return tool('equidistant_lines', [A, B]);
      return lineA || lineB ? undefined : tool('equidistant', [A, B]);
    }
    if (!sideMentions(r, p) && !lineA) return tool('at_distance', [A, ...r.pts]);
    return undefined;
  }
  if (r.t === 'scaled' && !lineA) {
    const B = otherEnd(r.pts, p);
    if (B !== undefined && !mentions(r.k, p))
      return r.k.kind === 'num' && r.k.text === '1'
        ? tool('equidistant', [A, B])
        : tool('in_ratio', [A, B, r.k]);
    if (!sideMentions(r, p))
      return tool('at_distance', [A, call('mul', [r.k, call('dist', r.pts, span)], span)]);
    return undefined;
  }
  const k = numberOf(r, p);
  if (k === undefined) return undefined;
  return lineA ? tool('dist_line', [A, k]) : tool('at_distance', [A, k]);
}

function ratioPlan(l: Side, r: Side, p: string, span: ExprNode['span']): Plan | undefined {
  if (l.t !== 'ratio' || l.pts.length !== 4) return undefined;
  const [A, B] = [otherEnd(l.pts.slice(0, 2), p), otherEnd(l.pts.slice(2), p)];
  if (A === undefined || B === undefined) return undefined;
  const k = numberOf(r, p);
  if (k !== undefined) return tool('in_ratio', [A, B, k]);
  if (r.t === 'ratio' && r.pts.length === 4 && !sideMentions(r, p))
    return tool('in_ratio', [
      A,
      B,
      call(
        'div',
        [call('dist', r.pts.slice(0, 2), span), call('dist', r.pts.slice(2), span)],
        span,
      ),
    ]);
  return undefined;
}

function anglePlan(l: Side, r: Side, p: string): Plan | undefined {
  if (l.t !== 'angle' || l.pts.length !== 3) return undefined;
  const [X, V, Y] = l.pts;
  if (X === undefined || V === undefined || Y === undefined) return undefined;
  if (isName(V, p) && !mentions(X, p) && !mentions(Y, p)) {
    const v = angleValue(r, p, false);
    return v === undefined ? undefined : tool('sees', [X, Y, ...v], [nameOf(X), nameOf(Y)]);
  }
  const end = isName(X, p) ? Y : isName(Y, p) ? X : undefined;
  if (end === undefined || mentions(V, p) || mentions(end, p)) return undefined;
  // ∠PAB = ∠PBA (vertex A, then vertex B): PA = PB.
  if (r.t === 'angle' && r.pts.length === 3) {
    const [X2, V2, Y2] = r.pts;
    const end2 = isName(X2, p) ? Y2 : isName(Y2, p) ? X2 : undefined;
    if (nameOf(V2) === nameOf(end) && nameOf(end2) === nameOf(V))
      return tool('equidistant', [V, end]);
  }
  const v = angleValue(r, p, false);
  return v === undefined ? undefined : tool('angle_from', [V, end, ...v], [nameOf(V)]);
}

/** ∡: P the vertex (dsees with a value), or P first (last) in both angles (a circle through both vertices). */
function danglePlan(l: Side, r: Side, p: string, span: ExprNode['span']): Plan | undefined {
  if (l.t !== 'dangle' || l.n !== undefined || l.pts.length !== 3) return undefined;
  const [X, V, Y] = l.pts;
  if (X === undefined || V === undefined || Y === undefined) return undefined;
  if (isName(V, p) && !mentions(X, p) && !mentions(Y, p)) {
    const v = angleValue(r, p, true);
    return v === undefined ? undefined : tool('dsees', [X, Y, ...v], [nameOf(X), nameOf(Y)]);
  }
  if (r.t !== 'dangle' || r.n !== undefined || r.pts.length !== 3) return undefined;
  const [X2, V2, Y2] = r.pts;
  if (X2 === undefined || V2 === undefined || Y2 === undefined) return undefined;
  const first = isName(X, p) && isName(X2, p);
  const last = isName(Y, p) && isName(Y2, p);
  if (!first && !last) return undefined;
  const [B, D] = first ? [Y, Y2] : [X, X2];
  if ([V, V2, B, D].some((e) => mentions(e, p))) return undefined;
  return tool(
    'dsees',
    [V, V2, call('line', [V, B], span), call('line', [V2, D], span)],
    [nameOf(V), nameOf(V2)],
  );
}

/** A call side of tool `t` (aliases resolved by `canon`) with P among its arguments. */
function callOf(s: Side, t: string, canon: (n: string) => string): ExprNode[] | undefined {
  if (s.t !== 'expr' || s.e.kind !== 'call' || canon(s.e.tool) !== t) return undefined;
  return [...s.e.args];
}

function callPlan(l: Side, r: Side, p: string, canon: (n: string) => string): Plan | undefined {
  const area = callOf(l, 'area', canon);
  if (area !== undefined && area.length === 3 && area.filter((a) => isName(a, p)).length === 1) {
    const [A, B] = area.filter((a) => !isName(a, p));
    const k = numberOf(r, p);
    if (A !== undefined && B !== undefined && k !== undefined && !mentions(A, p) && !mentions(B, p))
      return tool('area_point', [A, B, k]);
  }
  const pow = callOf(l, 'power', canon);
  if (
    pow !== undefined &&
    pow.length === 2 &&
    isName(pow[0], p) &&
    pow[1] !== undefined &&
    !mentions(pow[1], p)
  ) {
    const other = callOf(r, 'power', canon);
    if (
      other !== undefined &&
      other.length === 2 &&
      isName(other[0], p) &&
      other[1] !== undefined &&
      !mentions(other[1], p)
    )
      return tool('equal_power', [pow[1], other[1]]);
    const k = numberOf(r, p);
    if (k !== undefined) return tool('at_power', [pow[1], k]);
  }
  return undefined;
}

function sidesPlan(
  l: Side,
  r: Side,
  n: Names,
  canon: (t: string) => string,
  span: ExprNode['span'],
): Plan | undefined {
  const p = n.unknown;
  return (
    segmentPlan(l, r, n, span) ??
    ratioPlan(l, r, p, span) ??
    anglePlan(l, r, p) ??
    danglePlan(l, r, p, span) ??
    callPlan(l, r, p, canon)
  );
}

/** PA as a line: the point A of the glued line(P, A) (or line(A, P)). */
function armOf(e: ExprNode | undefined, p: string): ExprNode | undefined {
  if (e?.kind !== 'call' || e.tool !== 'line' || e.args.length !== 2) return undefined;
  return otherEnd(e.args, p);
}

function claimPlan(c: Condition, p: string): Plan | undefined {
  const [a, b] = c.args;
  const span = c.span;
  switch (c.kind) {
    case 'perpendicular':
    case 'parallel': {
      const [A, B] = [armOf(a, p), armOf(b, p)];
      if (A !== undefined && B !== undefined && c.kind === 'perpendicular')
        return tool('sees', [A, B, { kind: 'num', text: '90', span }], [nameOf(A), nameOf(B)]);
      const [arm, l] = A !== undefined ? [A, b] : [armOf(b, p), a];
      if (arm === undefined || l === undefined || mentions(l, p)) return undefined;
      const curve = call(c.kind === 'perpendicular' ? 'perp' : 'parallel', [arm, l], span);
      return { kind: 'curves', curves: [curve], through: [nameOf(arm) ?? ''] };
    }
    case 'collinear':
    case 'concyclic': {
      const rest = c.args.filter((x) => !isName(x, p));
      if (rest.length !== c.args.length - 1 || rest.some((x) => mentions(x, p))) return undefined;
      const want = c.kind === 'collinear' ? 2 : 3;
      if (rest.length !== want) return undefined;
      const curve = call(c.kind === 'collinear' ? 'line' : 'circle', rest, span);
      return { kind: 'curves', curves: [curve], through: rest.flatMap((x) => nameOf(x) ?? []) };
    }
    case 'tangent': {
      const A = armOf(a, p);
      if (A === undefined || b === undefined || mentions(b, p)) return undefined;
      const t = (sign: 1 | -1): ExprNode => ({
        kind: 'call',
        tool: 'tangent_from',
        args: [A, b],
        selectors: [{ kind: 'orient', sign, span }],
        span,
      });
      return { kind: 'curves', curves: [t(1), t(-1)], through: [nameOf(A) ?? ''] };
    }
    default:
      return undefined;
  }
}

/** The plan of a condition, or undefined when it is not one of the solved forms. */
export function planOf(
  cond: SuchCondition,
  n: Names,
  canon: (t: string) => string,
): Plan | undefined {
  if (cond.kind === 'claim') return claimPlan(cond.claim, n.unknown);
  const { l, r, span } = cond;
  const lp = sideMentions(l, n.unknown);
  const rp = sideMentions(r, n.unknown);
  if (!lp && !rp) return undefined;
  const nodeSpan = { line: span.line, column: span.column, endColumn: span.endColumn };
  return (
    (lp ? sidesPlan(l, r, n, canon, nodeSpan) : undefined) ??
    (rp ? sidesPlan(r, l, n, canon, nodeSpan) : undefined)
  );
}

export { sideMentions };
