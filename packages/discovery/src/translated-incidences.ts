/** ADR-0183. A translation can be written with either pair of opposite sides. */
import { aliases, mapSource, onInputs, onKey } from './closure-reasons';
import type { ClosureState } from './closure-view';
import type { ImageRecord } from './terms';
import { TICK, type Ticking } from './ticking';

type Sets = Map<string, Set<string>>;
interface Shift extends ImageRecord {
  readonly a: string;
  readonly b: string;
}

function vector(c: ClosureState, a: string, b: string) {
  return JSON.stringify([c.points.find(a), c.points.find(b)]);
}

/** Translation by AB takes X to Y iff X + B = Y + A. Exchange
 * either pair on the same side of the equality, or reverse both sides. */
function* pairs({ map, pre: x, img: y, a, b }: Shift): Generator<Shift> {
  for (const [p, v] of [
    [x, b],
    [b, x],
  ] as const)
    for (const [q, u] of [
      [y, a],
      [a, y],
    ] as const) {
      yield { map, pre: p, img: q, a: u, b: v };
      yield { map, pre: q, img: p, a: v, b: u };
    }
}

function carry(c: ClosureState, raw: Sets, curve: Shift, point: Shift, back: boolean) {
  const u = back ? curve.img : curve.pre;
  const v = back ? curve.pre : curve.img;
  const x = back ? point.img : point.pre;
  const y = back ? point.pre : point.img;
  const line = c.isLine(u);
  const source = line ? c.lines.find(u) : c.circles.find(u);
  const marks = (line ? c.lineSets : c.circleSets).get(source);
  if (!marks?.has(c.points.find(x))) return false;
  const to = raw.get(v) ?? new Set<string>();
  if (to.has(y)) return false;
  const w = c.reasons?.put(onKey(y, v), 'Carry incidence along equal translation vectors', [
    mapSource(c, point.map),
    mapSource(c, curve.map),
    c.points.why(curve.a, point.a),
    c.points.why(curve.b, point.b),
    ...aliases(c, [u]),
    ...onInputs(c, x, source),
  ]);
  if (c.reasons && !w) return false;
  to.add(y);
  raw.set(v, to);
  return true;
}

/** Look up at most the existing per-map allowance of point pairs per curve.
 * Incidence on a carrier never establishes order on a ray, segment or arc. */
export function* translatedIncidences(
  c: ClosureState,
  raw: { lines: Sets; circles: Sets },
  limit: number,
): Ticking<boolean> {
  const points = new Map<string, Shift[]>();
  const curves: Shift[] = [];
  let work = 0;
  for (const image of c.terms.images) {
    if (++work % TICK === 0) yield undefined;
    const m = c.terms.maps.get(image.map);
    const shift = m?.sends[0];
    if (!m?.translation || !shift || !c.at(shift[0]) || !c.at(shift[1])) continue;
    const t = { ...image, a: shift[0], b: shift[1] };
    if (c.at(image.pre) && c.at(image.img)) {
      for (const p of pairs(t)) {
        const key = vector(c, p.a, p.b);
        const list = points.get(key) ?? [];
        if (list.length < limit) list.push(p);
        points.set(key, list);
      }
    } else if (
      (c.isLine(image.pre) && c.isLine(image.img)) ||
      (c.isCircle(image.pre) && c.isCircle(image.img))
    )
      curves.push(t);
  }
  let changed = false;
  for (const t of curves) {
    if (++work % TICK === 0) yield undefined;
    const set = c.isLine(t.pre) ? raw.lines : raw.circles;
    for (const p of points.get(vector(c, t.a, t.b)) ?? []) {
      if (++work % TICK === 0) yield undefined;
      if (carry(c, set, t, p, false)) changed = true;
      if (carry(c, set, t, p, true)) changed = true;
    }
  }
  return changed;
}
