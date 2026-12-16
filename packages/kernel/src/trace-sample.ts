/**
 * Bounded numerical loci (ADR-0100). A vertex always represents an evaluated configuration.
 * Keep the driver parameter even when two vertices coincide: reversing the motion or retracing
 * a branch is meaningful. Never close a path by connecting t=1 back to t=0.
 */
import { BAND, MAX_SCALE } from '@geomira/num/tolerance';
import { FLOAT_ARG_LIMIT } from './limits';
import type { Line, Point, TracePaths, TraceVertex, Vec } from './value';

export type { TracePaths, TraceVertex } from './value';

type At = (t: number) => Point<number> | Line<number> | undefined;
interface Options {
  readonly scale: number;
  readonly envelope: boolean;
  readonly budget?: number;
}
interface Sample {
  readonly paths: TracePaths;
  readonly evaluations: number;
  readonly truncated: boolean;
}

function usable(p: Vec<number>): boolean {
  return Math.abs(p.x) <= FLOAT_ARG_LIMIT && Math.abs(p.y) <= FLOAT_ARG_LIMIT;
}

function direction(l: Line<number>): Vec<number> | undefined {
  if (!usable(l.p) || !usable(l.d)) return undefined;
  const n = Math.hypot(l.d.x, l.d.y);
  return n > 0 ? { x: l.d.x / n, y: l.d.y / n } : undefined;
}

/**
 * On the reference line X=p+s·d the neighbouring line equation is a+b·s=0. Work relative
 * to p to avoid subtracting large world offsets. Consistently orient the neighbouring line,
 * since two opposite directions describe the same infinite line. Reject sudden rotation.
 */
function relativeLine(l: ReturnType<At>, p: Vec<number>, d: Vec<number>): Vec<number> | undefined {
  if (l?.kind !== 'line') return undefined;
  const v = direction(l);
  if (!v) return undefined;
  const dot = v.x * d.x + v.y * d.y;
  if (Math.abs(dot) < Math.SQRT1_2) return undefined;
  const sign = Math.sign(dot);
  return {
    x: sign * (v.x * (p.y - l.p.y) - v.y * (p.x - l.p.x)),
    y: sign * (v.x * d.y - v.y * d.x),
  };
}

/**
 * Solve L(t)·X = L'(t)·X = 0 for the contact of a moving supporting line L. Use the
 * second-order centred difference in the interior, one-sided at the ends. The step balances
 * the quadratic truncation error with coordinate rounding amplified by division by the step.
 * Degenerate cases: missing lines, invalid directions, a jump, or zero angular speed (including
 * parallel translates) → no finite contact. Uses at most three evaluations, all within [0,1].
 */
export function traceContact(at: At, t: number, scale: number): Point<number> | undefined {
  if (!(t >= 0 && t <= 1 && scale >= 1 && scale <= MAX_SCALE)) return undefined;
  const l = at(t);
  if (l?.kind !== 'line') return undefined;
  const d = direction(l);
  if (!d) return undefined;
  const p = l.p;
  const resolution = Number.EPSILON * Math.max(1, Math.abs(p.x) / scale, Math.abs(p.y) / scale);
  const h = Math.min(1 / 128, Math.cbrt(resolution) / 4);
  const oneSided = t < h || t > 1 - h;
  const step = t > 1 - h ? -h : h;
  const u = relativeLine(at(t + step), p, d);
  const v = relativeLine(at(t + (oneSided ? 2 : -1) * step), p, d);
  if (!u || !v) return undefined;
  // Check the two first differences for consistency. A discontinuous change of branch
  // can otherwise masquerade as an enormous derivative and a spurious distant contact.
  const k = oneSided ? 2 : -1;
  const mismatch = Math.hypot((k * u.x - v.x) / scale, k * u.y - v.y);
  const total = Math.abs(k) * Math.hypot(u.x / scale, u.y) + Math.hypot(v.x / scale, v.y);
  if (mismatch > total / 4) return undefined;
  // L(t) vanishes on p+s·d, so its own coefficient in either stencil drops out.
  const factor = oneSided ? 4 : 1;
  const angular = factor * u.y - v.y;
  if (Math.abs(angular) <= 2 * h * BAND) return undefined;
  const s = (v.x - factor * u.x) / angular;
  const point: Point<number> = { kind: 'point', x: p.x + s * d.x, y: p.y + s * d.y };
  return usable(point) ? point : undefined;
}

interface Knot {
  readonly t: number;
  readonly p: TraceVertex | undefined;
}
interface Span {
  readonly a: Knot;
  readonly mid: Knot;
  readonly b: Knot;
  readonly depth: number;
  readonly priority: number;
  /** A suspect edge must be left open if the budget runs out before we can resolve it. */
  readonly gap: 'left' | 'right' | undefined;
}

/** Error of midpoint interpolation in t. Also refines turns and abrupt speed changes. */
function deviation(a: TraceVertex, m: TraceVertex, b: TraceVertex): number {
  return Math.hypot(m.x - a.x - (b.x - m.x), m.y - a.y - (b.y - m.y)) / 2;
}

/** Resolve gaps and suspect jumps ahead of ordinary bends. Depth limits also bound pole searches. */
function assess(a: Knot, mid: Knot, b: Knot, depth: number, goal: number): Span {
  const base = { a, mid, b, depth };
  const A = a.p,
    M = mid.p,
    B = b.p;
  if (!A || !M || !B) {
    const shared = Boolean(A || M || B);
    return { ...base, priority: shared && depth < 7 ? 6 - depth / 8 : 0, gap: undefined };
  }
  const left = Math.hypot(M.x - A.x, M.y - A.y);
  const right = Math.hypot(B.x - M.x, B.y - M.y);
  const large = Math.max(left, right);
  const backtrack = (M.x - A.x) * (B.x - M.x) + (M.y - A.y) * (B.y - M.y) < (-left * right) / 2;
  const spike = large > 8 * Math.min(left, right);
  // A true pole reverses progress or concentrates motion on one side. A continuous cusp
  // resolves once both halves are small. A genuine jump stays large under subdivision.
  const suspicious = (backtrack && large > goal) || (spike && large > goal / 16);
  // A coarse reversal alone can be a cusp. Only cut it if it persists on refinement
  // or is already large relative to the scale of the figure.
  const cut = suspicious && (spike || depth >= 2 || large > 256 * goal);
  const gap = cut ? (left > right ? 'left' : 'right') : undefined;
  const ratio = deviation(A, M, B) / goal;
  // At a quadratic turning point on the end of a span, its halves travel 3:1.
  // Refine a bend with stronger slowing before ordinary bends. Otherwise the
  // last subdivision may discover a spike without a probe left to resolve it.
  const slowing = large > 3 * Math.min(left, right);
  const bend = ratio <= 1 ? 0 : slowing ? 4 : 4 - 4 / (1 + ratio);
  const priority = suspicious ? 8 - depth / 8 : bend;
  return { ...base, priority: depth < 10 ? priority : 0, gap };
}

/**
 * Predict the velocity on BC from the adjacent two chords at their parameter midpoints.
 * This error is zero for quadratic motion. A step that partly cancels the bend of a smooth
 * arc can have little midpoint error but still stands out here. Use the shortest time span
 * so a neighbouring interval cannot inherit a high score from a much narrower jump.
 */
function chordError(a: Knot | undefined, b: Knot, c: Knot, d: Knot | undefined): number {
  const A = a?.p,
    B = b.p,
    C = c.p,
    D = d?.p;
  if (!A || !B || !C || !D) return 0;
  const l = B.t - A.t,
    h = C.t - B.t,
    r = D.t - C.t;
  const k = (h + r) / (l + 2 * h + r);
  const x = (C.x - B.x) / h - (k * (B.x - A.x)) / l - ((1 - k) * (D.x - C.x)) / r;
  const y = (C.y - B.y) / h - (k * (B.y - A.y)) / l - ((1 - k) * (D.y - C.y)) / r;
  return Math.min(l, h, r) * Math.hypot(x, y);
}

function checkJumps(spans: Span[], i: number, goal: number): void {
  const s = spans[i];
  if (!s || s.depth >= 10 || s.priority > 4) return;
  const left = chordError(spans[i - 1]?.mid, s.a, s.mid, s.b);
  const right = chordError(s.a, s.mid, s.b, spans[i + 1]?.mid);
  const error = Math.max(left, right) / goal;
  if (error > 1) spans[i] = { ...s, priority: Math.max(s.priority, 5 - 5 / (1 + error)) };
}

/** A small valid interval can fall entirely between the initial probes. Only
 * when every probe missed, queue at most one pass through the quarter points.
 * Spread a smaller allowance across the domain. Every real refinement has a
 * higher priority, so finding a branch immediately gives it the available budget. */
function searchEmpty(spans: Span[], remaining: number): void {
  const n = spans.length;
  const count = Math.min(n, Math.floor(remaining / 2));
  if (count < 1 || spans.some((s) => s.a.p || s.mid.p || s.b.p)) return;
  for (let k = 0; k < count; k++) {
    const i = Math.floor(((k + 0.5) * n) / count);
    const s = spans[i];
    if (s) spans[i] = { ...s, priority: Number.MIN_VALUE };
  }
}

function refine(spans: Span[], get: (t: number) => Knot, goal: number, limit: number): boolean {
  let remaining = limit - 2 * spans.length - 1;
  searchEmpty(spans, remaining);
  for (let i = 0; i < spans.length; i++) checkJumps(spans, i, goal);
  for (;;) {
    let best = 0;
    for (const [i, s] of spans.entries()) if (s.priority > (spans[best]?.priority ?? 0)) best = i;
    const s = spans[best];
    if (!s || s.priority === 0) return false;
    if (remaining < 2) return true;
    const { a, mid, b, depth } = s;
    const u = get((a.t + mid.t) / 2),
      v = get((mid.t + b.t) / 2);
    spans.splice(best, 1, assess(a, u, mid, depth + 1, goal), assess(mid, v, b, depth + 1, goal));
    checkJumps(spans, best, goal);
    checkJumps(spans, best + 1, goal);
    remaining -= 2;
  }
}

/**
 * Look across subdivision boundaries too. A pole approached from the same side on both branches
 * can put its largest sample at their shared endpoint. Do not draw either edge of such an
 * unresolved reversal, or leave a spurious isolated dot between them.
 */
function extremeTurn(
  a: TraceVertex | undefined,
  m: TraceVertex,
  b: TraceVertex | undefined,
  scale: number,
): boolean {
  if (!a || !b) return false;
  const ux = m.x - a.x,
    uy = m.y - a.y,
    vx = b.x - m.x,
    vy = b.y - m.y;
  const left = Math.hypot(ux, uy),
    right = Math.hypot(vx, vy);
  return Math.max(left, right) > 4 * scale && ux * vx + uy * vy < (-left * right) / 2;
}

/** Emit adjacent valid samples only. A rejected interval always separates the two runs. */
function runs(spans: readonly Span[], scale: number): TracePaths {
  const paths: TraceVertex[][] = [];
  let current: TraceVertex[] = [];
  let previous: TraceVertex | undefined;
  function add(p: TraceVertex | undefined, next: TraceVertex | undefined, separate = false): void {
    if (p && extremeTurn(previous, p, next, scale)) {
      current = [];
      previous = p;
      return;
    }
    previous = p;
    if (!p || separate) current = [];
    if (!p) return;
    if (current.length === 0) paths.push(current);
    current.push(p);
  }
  add(spans[0]?.a.p, spans[0]?.mid.p);
  for (const [i, s] of spans.entries()) {
    add(s.mid.p, s.b.p, s.gap === 'left');
    add(s.b.p, spans[i + 1]?.mid.p, s.gap === 'right');
  }
  return paths;
}

/**
 * At a turning point, dividing by a small angular speed amplifies roundoff in
 * the contact of concurrent lines. Intersect two well-separated members instead. Only
 * use that point when all the lines (including the difference probes) contain it to
 * rounding accuracy AND every contact already lies within the decision band. Preserve
 * the parameter and gaps of each contact. A parallel family cannot pass the angle test.
 */
function stableContacts(
  paths: TracePaths,
  lines: readonly Line<number>[],
  scale: number,
): TracePaths {
  const first = lines[0];
  if (!first || paths.flat().length < 8) return paths;
  const d = direction(first);
  if (!d) return paths;
  let separation = Math.sqrt(BAND);
  let pivot: Vec<number> | undefined;
  for (const l of lines) {
    const v = direction(l);
    if (!v) return paths;
    const det = d.x * v.y - d.y * v.x;
    if (Math.abs(det) <= separation) continue;
    separation = Math.abs(det);
    const t = ((l.p.x - first.p.x) * v.y - (l.p.y - first.p.y) * v.x) / det;
    pivot = { x: first.p.x + t * d.x, y: first.p.y + t * d.y };
  }
  if (!pivot || !usable(pivot)) return paths;
  const { x, y } = pivot;
  for (const { p, d: v } of lines) {
    const cross = (p.x - x) * v.y - (p.y - y) * v.x;
    if (Math.abs(cross) > 64 * Number.EPSILON * scale * Math.hypot(v.x, v.y)) return paths;
  }
  for (const path of paths)
    for (const p of path) if (Math.hypot(p.x - x, p.y - y) > BAND * scale) return paths;
  return paths.map((path) => path.map(({ t }) => ({ x, y, t })));
}

/**
 * Start with a sweep of the entire domain, then bisect the most suspect span first. Slightly
 * offset alternate subdivision points to reduce periodic aliasing. Retain the mid-sweep
 * break of two-ray drivers and cardinal points on full circles.
 * The goal bounds the bend across TWO drawn edges, in world units rather than viewport pixels.
 * Degenerate cases: invalid input, too small a budget or no valid samples → no runs. A limited
 * refinement reports truncation; no finite sampling can guarantee discovery of every branch.
 */
export function sampleTrace(at: At, { scale, envelope, budget = 297 }: Options): Sample {
  const limit = Math.min(1025, Math.floor(budget / (envelope ? 3 : 1)));
  if (!(limit >= 3 && scale >= 1 && scale <= MAX_SCALE))
    return { paths: [], evaluations: 0, truncated: true };
  let evaluations = 0;
  const lines: Line<number>[] = [];
  const evaluate: At = (t) => {
    evaluations++;
    const value = at(t);
    if (envelope && value?.kind === 'line') lines.push(value);
    return value;
  };
  const get = (t: number): Knot => {
    const q = envelope ? traceContact(evaluate, t, scale) : evaluate(t);
    const p = q?.kind === 'point' && usable(q) ? { x: q.x, y: q.y, t } : undefined;
    return { t, p };
  };
  const count = Math.max(1, Math.min(envelope ? 36 : 64, 4 * Math.floor(((limit - 1) * 3) / 32)));
  const goal = scale / (envelope ? 256 : 1024);
  let a = get(0);
  const spans: Span[] = [];
  for (let i = 1; i <= count; i++) {
    const offset = (i * 4) % count !== 0 && i % 2 === 1 ? Math.SQRT2 / 12 : 0;
    const b = get((i + offset) / count);
    spans.push(assess(a, get((a.t + b.t) / 2), b, 0, goal));
    a = b;
  }
  const truncated = refine(spans, get, goal, limit);
  const paths = runs(spans, scale);
  return { paths: envelope ? stableContacts(paths, lines, scale) : paths, evaluations, truncated };
}
