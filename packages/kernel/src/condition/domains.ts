import { FloatField } from '@geomira/num/float-field';
import { zeroThreshold } from '@geomira/num/tolerance';
import type { EvalContext } from '../tool';
import { circleCirclePair, lineCirclePair, lineLinePair } from '../tools/pairs';
import {
  allowed,
  at,
  distance,
  ends,
  line,
  minus,
  parameter,
  plus,
  point,
  rot,
  times,
  TAU,
  type Curve,
  type Track,
  type V,
} from './geometry';

export interface Root {
  readonly p: V;
  readonly side: number;
}
export interface Filter {
  readonly a: V;
  readonly b: V;
}
export function passes(p: V, f: Filter | undefined, ctx: EvalContext): boolean {
  return !f || distance(p, f.b) - distance(p, f.a) > zeroThreshold('length', ctx);
}
/** Use the kernel's structural signs before clipping endpoints, arcs and strict filters. */
export function crossings(a: Curve, b: Curve, ctx: EvalContext): Root[] | string {
  const full = (c: Curve) => (c.kind === 'line' ? line(c.p, c.d) : { ...c, arc: null });
  const x = full(a),
    y = full(b);
  const pair =
    x.kind === 'line'
      ? y.kind === 'line'
        ? lineLinePair(FloatField, x, y, ctx)
        : lineCirclePair(FloatField, x, y, ctx, true)
      : y.kind === 'line'
        ? lineCirclePair(FloatField, y, x, ctx, false)
        : circleCirclePair(FloatField, x, y, ctx);
  if ('kind' in pair) return absent(pair.reason);
  const n = pair.count();
  if (typeof n !== 'number') return absent(n.reason);
  const candidates = pair.list(n);
  if ('kind' in candidates) return absent(candidates.reason);
  return candidates.map((c) => ({ p: c.at, side: c.side === 'measure' ? 0 : c.side }));
}
function absent(reason: string): Root[] | string {
  return /^(no intersection|parallel lines|concentric circles|the circles are apart)/iu.test(reason)
    ? []
    : reason;
}
function interval(c: Curve, lo: number, hi: number, excluded: readonly V[]): Track {
  if (c.kind === 'line')
    return {
      ...line(c.p, c.d, Number.isFinite(lo) ? lo : null, Number.isFinite(hi) ? hi : null),
      chiral: c.chiral,
      excluded,
    };
  return { ...c, arc: hi - lo >= TAU ? null : { from: at(c, lo), to: at(c, hi) }, excluded };
}
/** Partition a coincident support at every analytic boundary. An interior test then
 * classifies the entire interval. Test the boundary points separately for singleton contacts. */
export function overlap(
  c: Curve,
  parts: readonly Track[],
  filter: Filter | undefined,
  ctx: EvalContext,
): Track[] | string {
  const cuts = parts.flatMap((p) => (p.kind === 'point' ? [p] : ends(p)));
  const excluded = parts.flatMap((p) => p.excluded ?? []);
  if (filter) {
    if (distance(filter.a, filter.b) === 0) return [];
    const d = minus(filter.b, filter.a),
      bisector = line(plus(filter.a, times(d, 0.5)), rot(d));
    const cut = crossings(c, bisector, ctx);
    if (typeof cut === 'string' && cut !== 'coincident lines') return cut;
    if (typeof cut !== 'string')
      for (const r of cut) {
        cuts.push(r.p);
        excluded.push(r.p);
      }
  }
  const inside = (p: V) => parts.every((s) => allowed(s, p, ctx)) && passes(p, filter, ctx);
  const marks = [...new Set(cuts.map((p) => parameter(c, p)))].sort((a, b) => a - b);
  if (c.kind === 'circle' && !marks.length) marks.push(0);
  const first = marks[0] ?? 0;
  const bounds = c.kind === 'circle' ? [...marks, first + TAU] : [-Infinity, ...marks, Infinity];
  const out: Track[] = [];
  for (let i = 1; i < bounds.length; i++) {
    const a = bounds[i - 1],
      b = bounds[i];
    if (a === undefined || b === undefined || b <= a) continue;
    const m =
      Number.isFinite(a) && Number.isFinite(b)
        ? (a + b) / 2
        : Number.isFinite(a)
          ? a + 1
          : Number.isFinite(b)
            ? b - 1
            : 0;
    // Excluded isolated points do not remove the whole interval if one is the test point.
    const sample = at(c, m);
    if (
      parts.every((s) => allowed({ ...s, excluded: [] }, sample, ctx)) &&
      passes(sample, filter, ctx)
    )
      out.push(interval(c, a, b, excluded));
  }
  for (const t of marks) {
    const p = at(c, t);
    if (inside(p) && !out.some((s) => allowed(s, p, ctx))) out.push(point(p));
  }
  return out;
}
