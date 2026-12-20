/**
 * Angle chasing as linear algebra (ADR-0039): directed angles mod 180° are linear in the
 * directions of lines. Each direction is a variable (a parallel class of the closure, or the
 * line through two points the closure knows no line for), each point of a circle has a
 * half-angle variable t (a chord PQ has direction t_P + t_Q + 90°, the radius OP direction
 * 2·t_P, the tangent at P direction 2·t_P + 90°), and each map a turn variable φ. The known facts
 * become integer congruences in the lattice (lattice.ts): perpendicular classes, the circles and
 * the circles of equal distances of the closure, tangents at their points, the maps' rules, and
 * the shown angle facts (the maps' rows: angle-maps.ts; the lattice: angle-lattice.ts).
 *
 * Every rule here is exact and holds wherever the points it uses stay apart (the closure's
 * convention, ADR-0035 decision 7); an undirected angle uses the orientations of this figure.
 */
import type { Rational } from '@geomira/num/rational';
import { BAND } from '@geomira/num/tolerance';
import { step, type Input } from './provenance';
import { AngleSources } from './angle-sources';
import { lineDir, pointDir } from './angle-rules';
import type { ClosureState, TermArg } from './closure-view';
import { CONST, type Vector } from './lattice';

/** Points per circle whose chords are related (pairs grow quadratically). */
export const MAX_CIRCLE_POINTS = 30;

/** Direction and auxiliary variables by name → lattice column. */
export class AngleVars {
  readonly sources = new AngleSources();
  private readonly cols = new Map<string, number>();

  col(name: string): number {
    const c = this.cols.get(name);
    if (c !== undefined) return c;
    const n = this.cols.size;
    this.cols.set(name, n);
    this.sources.names.push(name);
    return n;
  }
}

/** A congruence under construction: Σ terms ≡ constant (degrees). */
export class Row {
  readonly v: Vector = new Map();
  constructor(private readonly vars: AngleVars) {}

  add(name: string, k: number): this {
    const c = this.vars.col(name);
    const x = (this.v.get(c) ?? 0) + k;
    if (x === 0) this.v.delete(c);
    else this.v.set(c, x);
    return this;
  }

  /** Σ ≡ degrees: the constant column holds −degrees. */
  equals(degrees: number): Vector {
    const out = new Map(this.v);
    if (degrees !== 0) out.set(CONST, -degrees);
    return out;
  }
}

/** Integer degrees of an exact literal, if it is one. */
export function degrees(r: Rational | undefined): number | undefined {
  if (r === undefined || r.den !== 1n) return undefined;
  const n = Number(r.num);
  return Number.isSafeInteger(n) ? n : undefined;
}

/** The orientation of A, B, C in the figure (sign of cross(A − B, C − B)), if clear. */
export function orientation(c: ClosureState, a: string, b: string, cc: string, inputs?: Input[]) {
  const [pa, pb, pc] = [c.at(a), c.at(b), c.at(cc)];
  if (pa === undefined || pb === undefined || pc === undefined) return undefined;
  const cross = (pa.x - pb.x) * (pc.y - pb.y) - (pa.y - pb.y) * (pc.x - pb.x);
  const aLen = Math.hypot(pa.x - pb.x, pa.y - pb.y),
    bLen = Math.hypot(pc.x - pb.x, pc.y - pb.y);
  const size = aLen * bLen;
  // ADR-0160. Each endpoint is within band/16 per coordinate. Bound
  // determinant error by the longest arm and a relative roundoff term.
  const bound = Math.max(c.band * Math.max(aLen, bLen), BAND * size);
  if (!(size > 0) || !Number.isFinite(size) || !(Math.abs(cross) > bound)) return undefined;
  const dot = (pa.x - pb.x) * (pc.x - pb.x) + (pa.y - pb.y) * (pc.y - pb.y);
  const sign = cross > 0 ? 1 : -1;
  inputs?.push(
    step(`orientation(${a},${b},${cc})=${String(sign)}`, 'Orientation in this drawing', [], 0),
  );
  return { sign, sin: cross / size, cos: dot / size, uncertainty: c.band * (1 / aLen + 1 / bLen) };
}

/** ∡ABC as a row (d(BC) − d(BA)), scaled by s; undefined when a direction is unknown. */
function angleRow(
  c: ClosureState,
  r: Row,
  a: string,
  b: string,
  cc: string,
  s: number,
  inputs?: Input[],
): boolean {
  const [ba, bc] = [pointDir(c, b, a, inputs), pointDir(c, b, cc, inputs)];
  if (ba === undefined || bc === undefined) return false;
  r.add(bc, s).add(ba, -s);
  return true;
}

function keysOf(args: readonly TermArg[]): string[] | undefined {
  const out: string[] = [];
  for (const a of args) if ('key' in a) out.push(a.key);
  return out;
}

function litAt(args: readonly TermArg[], i: number): Rational | undefined {
  const a = args[i];
  return a !== undefined && 'lit' in a ? a.lit : undefined;
}

/** Pairwise apart, and the first three not collinear (a circle through them). */
export function circleBase(c: ClosureState, pts: readonly string[]): boolean {
  for (let i = 0; i < pts.length; i++)
    for (let j = i + 1; j < pts.length; j++) if (!c.apart(pts[i] ?? '', pts[j] ?? '')) return false;
  const [a, b, d] = pts;
  return (
    a !== undefined && b !== undefined && d !== undefined && orientation(c, a, d, b) !== undefined
  );
}

/**
 * The congruences a fact amounts to (all must hold), or undefined when the lattice cannot speak
 * of it (a kind without angle content, a literal it cannot use, a degenerate configuration).
 */
export function factRows(
  c: ClosureState,
  vars: AngleVars,
  kind: string,
  args: readonly TermArg[],
  inputs?: Input[],
): Vector[] | undefined {
  const k = keysOf(args) ?? [];
  const row = () => new Row(vars);
  switch (kind) {
    case 'dangle': {
      const [a, b, cc, d, e, f] = k;
      const n = litAt(args, 0);
      if (n?.num !== 1n || n.den !== 1n || f === undefined || a === undefined || b === undefined)
        return undefined;
      const r = row();
      if (cc === undefined || d === undefined || e === undefined) return undefined;
      return angleRow(c, r, a, b, cc, 1, inputs) && angleRow(c, r, d, e, f, -1, inputs)
        ? [r.equals(0)]
        : undefined;
    }
    case 'angle_eq':
      return linearForm(c, vars, k, 0, -1, inputs);
    case 'angle_sum':
    case 'angle_diff':
      return linearForm(c, vars, k, degrees(litAt(args, 6)), kind === 'angle_sum' ? 1 : -1, inputs);
    case 'dangle_lines':
    case 'parallel':
    case 'perpendicular':
      return lineRows(c, vars, kind, k, args, inputs);
    case 'collinear':
      return collinearRows(c, vars, k, inputs);
    case 'concyclic':
      return concyclicRows(c, vars, k, inputs);
    default:
      return undefined;
  }
}

/** ∡(l, m) = θ, l ∥ m, l ⟂ m over two line terms. */
function lineRows(
  c: ClosureState,
  vars: AngleVars,
  kind: string,
  k: readonly (string | undefined)[],
  args: readonly TermArg[],
  inputs?: Input[],
): Vector[] | undefined {
  const [l, m] = k;
  const [dl, dm] = [
    l === undefined ? undefined : lineDir(c, l, inputs),
    m === undefined ? undefined : lineDir(c, m, inputs),
  ];
  if (dl === undefined || dm === undefined) return undefined;
  if (kind !== 'dangle_lines')
    return [
      new Row(vars)
        .add(dl, 1)
        .add(dm, -1)
        .equals(kind === 'parallel' ? 0 : 90),
    ];
  const theta = degrees(litAt(args, 2));
  return theta === undefined ? undefined : [new Row(vars).add(dm, 1).add(dl, -1).equals(theta)];
}

/**
 * angle(A, B, C) ± angle(D, E, F) = θ in this configuration: an undirected angle is its directed
 * angle times its orientation, modulo 180°. Choose the half-turn containing the result by
 * order. Cosine decreases on (0,180°), so α+β>180° iff cos α < −cos β. Likewise α>β iff
 * cos α < cos β. The endpoints of each range require straight or zero angles, excluded here.
 */
function linearForm(
  c: ClosureState,
  vars: AngleVars,
  k: readonly string[],
  theta: number | undefined,
  sigma: 1 | -1,
  inputs?: Input[],
): Vector[] | undefined {
  const [a, b, cc, d, e, f] = k;
  if (a === undefined || b === undefined || cc === undefined || theta === undefined)
    return undefined;
  if (d === undefined || e === undefined || f === undefined) return undefined;
  const first = orientation(c, a, b, cc, inputs);
  const second = orientation(c, d, e, f, inputs);
  if (first === undefined || second === undefined) return undefined;
  const midpoint = sigma === 1 ? 180 : 0;
  const offset = theta - midpoint;
  if (Math.abs(offset) >= 180) return undefined;
  if (offset !== 0) {
    const gap = first.cos + sigma * second.cos;
    if (!(-Math.sign(offset) * gap > Math.max(BAND, first.uncertainty + second.uncertainty)))
      return undefined;
    const op = sigma === 1 ? 'sum' : 'difference';
    inputs?.push(
      step(
        `${op}(${k.join(',')})${offset > 0 ? '>' : '<'}${String(midpoint)}°`,
        'Choose the half-turn in this drawing',
        [],
        0,
      ),
    );
  }
  const r = new Row(vars);
  return angleRow(c, r, a, b, cc, first.sign, inputs) &&
    angleRow(c, r, d, e, f, sigma * second.sign, inputs)
    ? [r.equals(theta)]
    : undefined;
}

function collinearRows(
  c: ClosureState,
  vars: AngleVars,
  pts: readonly string[],
  inputs?: Input[],
): Vector[] | undefined {
  const [p, q, ...rest] = pts;
  if (p === undefined || q === undefined || rest.length === 0) return undefined;
  const pq = pointDir(c, p, q, inputs);
  if (pq === undefined) return undefined;
  const out: Vector[] = [];
  for (const x of rest) {
    const px = pointDir(c, p, x, inputs);
    if (px === undefined) return undefined;
    out.push(new Row(vars).add(px, 1).add(pq, -1).equals(0));
  }
  return out;
}

/** ∡P₁P₃P₂ = ∡P₁XP₂ for every further X: on the circle through P₁, P₂, P₃. */
function concyclicRows(
  c: ClosureState,
  vars: AngleVars,
  pts: readonly string[],
  inputs?: Input[],
): Vector[] | undefined {
  const [p, q, s, ...rest] = pts;
  if (p === undefined || q === undefined || s === undefined || rest.length === 0) return undefined;
  if (!circleBase(c, pts)) return undefined;
  const out: Vector[] = [];
  for (const x of rest) {
    const r = new Row(vars);
    if (!angleRow(c, r, p, s, q, 1, inputs) || !angleRow(c, r, p, x, q, -1, inputs))
      return undefined;
    out.push(r.equals(0));
  }
  return out;
}
