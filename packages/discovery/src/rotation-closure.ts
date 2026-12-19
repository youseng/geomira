/** ADR-0166. Inverse rotations about a common center.
 * Require the literal turn, including its sign. */
import type { Rational } from '@geomira/num/rational';
import { aliases, mapSource, onInputs, onKey } from './closure-reasons';
import type { ClosureState } from './closure-view';
import type { ImageRecord } from './terms';

type Sets = Map<string, Set<string>>;
interface Turn {
  readonly center: string;
  readonly angle: Rational;
  readonly image: ImageRecord;
}

function targetKey(c: ClosureState, t: Turn, inverse: boolean): string {
  const { num, den } = t.angle;
  const period = den * 360n;
  const n = (((inverse ? -num : num) % period) + period) % period;
  return `${c.points.find(t.center)}:${String(n)}/${String(den)}`;
}

/** R(X) lies on k iff X lies on R⁻¹(k). The two carriers can have
 * different ranges. Neither direction establishes a range. */
function transfer(c: ClosureState, point: Turn, curve: Turn, raw: Sets, back: boolean) {
  const { pre: p, img: q } = point.image;
  const { pre: l, img: m } = curve.image;
  const [x, y, u, v] = back ? ([q, p, l, m] as const) : ([p, q, m, l] as const);
  const line = c.isLine(u);
  const source = line ? c.lines.find(u) : c.circles.find(u);
  const marks = (line ? c.lineSets : c.circleSets).get(source);
  if (!marks?.has(c.points.find(x))) return false;
  const target = raw.get(v) ?? new Set<string>();
  if (target.has(y)) return false;
  const w = c.reasons?.put(onKey(y, v), 'Undo a rotation on a point and a curve', [
    mapSource(c, point.image.map),
    mapSource(c, curve.image.map),
    c.points.why(point.center, curve.center),
    ...aliases(c, [u]),
    ...onInputs(c, x, source),
  ]);
  if (c.reasons && !w) return false;
  target.add(y);
  raw.set(v, target);
  return true;
}

export function inverseRotations(
  c: ClosureState,
  raw: { lines: Sets; circles: Sets },
  limit: number,
) {
  const points = new Map<string, Turn[]>();
  const curves: Turn[] = [];
  for (const image of c.terms.images) {
    const m = c.terms.maps.get(image.map);
    const center = m?.fixedPoints[0];
    if (!m?.rotation || !m.turn || !center || !c.at(center)) continue;
    const t = { image, center, angle: m.turn };
    if (c.at(image.pre) && c.at(image.img)) {
      const key = targetKey(c, t, true);
      const entries = points.get(key) ?? [];
      if (entries.length < limit) entries.push(t);
      points.set(key, entries);
    } else if (
      (c.isLine(image.pre) && c.isLine(image.img)) ||
      (c.isCircle(image.pre) && c.isCircle(image.img))
    )
      curves.push(t);
  }
  let changed = false;
  for (const t of curves) {
    const set = c.isLine(t.image.pre) ? raw.lines : raw.circles;
    for (const p of points.get(targetKey(c, t, false)) ?? []) {
      if (transfer(c, p, t, set, false)) changed = true;
      if (transfer(c, p, t, set, true)) changed = true;
    }
  }
  return changed;
}
