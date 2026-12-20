/**
 * What the closure learns from the document's maps (ADR-0039), from their declared facts
 * (`Signature.map`) and the images in the document: a point in a map's fixed set is its own
 * image; a fixed or invariant curve is its own image; a declared image is the image (spiral
 * sends A to C); an involution's image of an image is the source; an inversion's centre is
 * collinear with every point and its image; a similarity with an exact ratio multiplies every
 * distance between points with images by it. Facts that hold by the map alone are construction
 * facts, as those of a definition (ADR-0035 decision 7).
 */
import { abs, formatRational, fromInteger, sub } from '@geomira/num/rational';
import { aliases, mapSource, onInputs, onKey } from './closure-reasons';
import { step, type Input, type Witness } from './provenance';
import { inverseRotations } from './rotation-closure';
import { addRatio } from './closure-mid';
import type { ClosureState } from './closure-view';
import type { ImageRecord, Instance, MapRecord } from './terms';

/** Points (with an image) per map whose distances a similarity relates (pairs grow quadratically). */
export const MAX_MAP_POINTS = 40;

/** The images of a map, both ways for an involution (the image of X* is X). */
export function imagesOf(c: ClosureState, m: MapRecord): ImageRecord[] {
  const own = c.terms.images.filter((x) => x.map === m.key);
  return m.involution ? [...own, ...own.map((x) => ({ map: x.map, pre: x.img, img: x.pre }))] : own;
}

/** A crossing with the axis is fixed. Exclude a line parallel or
 * perpendicular to the mirror, and unavailable or coincident images. */
function* reflectedPencils(c: ClosureState): Generator<Instance> {
  const checked = c.terms.checked;
  if (!checked) return;
  for (const { map, pre, img } of c.terms.images) {
    const m = c.terms.maps.get(map);
    const axis = m?.fixedCurve;
    if (
      !axis ||
      m.type !== 'anti-similarity' ||
      !c.isLine(axis) ||
      !c.isLine(pre) ||
      !c.isLine(img)
    )
      continue;
    if (
      !checked.transverse(pre, axis) ||
      !checked.transverse(axis, img) ||
      !checked.transverse(pre, img)
    )
      continue;
    yield {
      claim: 'concurrent',
      args: [pre, img, axis],
      origin: 'reflection fixes the crossing with its axis',
    };
  }
}

/** Construction incidences from maps, before any merging. */
export function mapInstances(c: ClosureState): Instance[] {
  const out: Instance[] = [...reflectedPencils(c)];
  for (const m of c.terms.maps.values()) {
    // An inversion's centre, or a homothety's fixed point: on the line through X and X*.
    // A zero turn modulo 180 preserves each line through a fixed point, even
    // when the signed scale depends on a measured length (ADR-0128).
    const radial = m.type === 'similarity' && m.turn?.num === 0n;
    const o = m.type === 'inversion' ? m.center : radial ? m.fixedPoints[0] : undefined;
    if (o === undefined) continue;
    for (const x of c.terms.images) {
      if (x.map !== m.key) continue;
      if (!c.isLine(x.pre) && !c.isCircle(x.pre))
        out.push({
          claim: 'collinear',
          args: [o, x.pre, x.img],
          origin: m.type,
        });
      // An inversion takes a line to a circle through its centre (or to itself, through it).
      else if (m.type === 'inversion' && c.isLine(x.pre))
        out.push({
          claim: 'on',
          args: [o, x.img],
          origin: 'inversion',
          carrierOnly: true,
        });
    }
  }
  return out;
}

function onCurve(c: ClosureState, p: string, curve: string): boolean {
  const sets = c.isLine(curve)
    ? c.lineSets.get(c.lines.find(curve))
    : c.isCircle(curve)
      ? c.circleSets.get(c.circles.find(curve))
      : undefined;
  return sets?.has(c.points.find(p)) === true;
}

/** The union-find of a term's kind (points, lines or circles). */
function sameKindUnion(
  c: ClosureState,
  a: string,
  b: string,
  reason: Witness | undefined,
): boolean {
  if (c.isLine(a) !== c.isLine(b) || c.isCircle(a) !== c.isCircle(b)) return false;
  if (c.isLine(a)) return c.lines.union(a, b, reason);
  if (c.isCircle(a)) return c.circles.union(a, b, reason);
  return c.points.union(a, b, reason);
}

function same(c: ClosureState, a: string, b: string): boolean {
  if (c.isLine(a) && c.isLine(b)) return c.lines.same(a, b);
  if (c.isCircle(a) && c.isCircle(b)) return c.circles.same(a, b);
  return !c.isLine(a) && !c.isCircle(a) && !c.isLine(b) && !c.isCircle(b) && c.points.same(a, b);
}

/** Whether the map takes `pre` to itself (a fixed point, a point of the fixed curve, an invariant curve). */
export function fixedBy(c: ClosureState, m: MapRecord, pre: string): boolean {
  if (c.isLine(pre) || c.isCircle(pre))
    return [...(m.fixedCurve === undefined ? [] : [m.fixedCurve]), ...m.invariant].some((k) =>
      same(c, k, pre),
    );
  return (
    m.fixedPoints.some((p) => c.points.same(p, pre)) ||
    (m.fixedCurve !== undefined && onCurve(c, pre, m.fixedCurve))
  );
}

/** A fixed point, fixed curve or point on a mirror, recording the incidence in the latter case. */
export function fixedInputs(c: ClosureState, m: MapRecord, pre: string): Input[] {
  const fixed = [
    ...m.fixedPoints,
    ...(m.fixedCurve === undefined ? [] : [m.fixedCurve]),
    ...m.invariant,
  ];
  const hit = fixed.find((x) => same(c, x, pre));
  if (hit !== undefined) return [mapSource(c, m.key), ...aliases(c, [hit, pre])];
  const curve = m.fixedCurve;
  if (curve === undefined) return [undefined];
  const cls = c.isLine(curve) ? c.lines.find(curve) : c.circles.find(curve);
  return [mapSource(c, m.key), ...aliases(c, [curve]), ...onInputs(c, pre, cls)];
}

/** One pass of the maps' unions; returns whether any class merged. */
export function mapUnions(c: ClosureState): boolean {
  let changed = false;
  for (const m of c.terms.maps.values())
    for (const x of imagesOf(c, m)) {
      if (
        fixedBy(c, m, x.pre) &&
        sameKindUnion(
          c,
          x.img,
          x.pre,
          c.reasons?.put(
            `fixed(${m.key},${x.pre},${x.img})`,
            'Fixed by the map',
            fixedInputs(c, m, x.pre),
          ),
        )
      )
        changed = true;
      for (const [a, b] of m.sends)
        if (
          same(c, a, x.pre) &&
          sameKindUnion(
            c,
            x.img,
            b,
            c.reasons?.put(
              `image(${m.key},${x.img},${b})`,
              'Image by construction',
              [mapSource(c, m.key), ...aliases(c, [a, x.pre])],
              0,
            ),
          )
        )
          changed = true;
    }
  return changed;
}

/** Axis points need no separately drawn image. Record both their source
 * and mirror incidences. Neither premise establishes order within a range. */
function fixedMarks(
  c: ClosureState,
  m: MapRecord,
  x: ImageRecord,
  from: string,
  points: ReadonlySet<string>,
  marked: Set<string>,
): boolean {
  const axis = m.fixedCurve;
  if (m.type !== 'anti-similarity' || !axis || !c.isLine(axis)) return false;
  const marks = c.lineSets.get(c.lines.find(axis));
  if (!marks) return false;
  let count = 0,
    changed = false;
  for (const p of marks) {
    if (++count > MAX_MAP_POINTS) break;
    if (!points.has(p) || marked.has(p) || !c.at(p) || c.ideal.has(p)) continue;
    const reason = c.reasons?.put(onKey(p, x.img), 'Reflection fixes points on its mirror', [
      ...fixedInputs(c, m, p),
      ...aliases(c, [x.pre]),
      ...onInputs(c, p, from),
    ]);
    if (c.reasons && !reason) continue;
    marked.add(p);
    changed = true;
  }
  return changed;
}

/** ADR-0122. A similarity carries points of a line or circle to its image.
 * Include the fixed points, with their actual incidence as a premise.
 * Only the carriers enter the raw sets. Range evidence remains separate. */
function carryIncidences(
  c: ClosureState,
  m: MapRecord,
  raw: { lines: Map<string, Set<string>>; circles: Map<string, Set<string>> },
): boolean {
  if (m.type !== 'similarity' && m.type !== 'anti-similarity') return false;
  let changed = false;
  for (const x of imagesOf(c, m)) {
    const line = c.isLine(x.pre) && c.isLine(x.img);
    if (!line && !(c.isCircle(x.pre) && c.isCircle(x.img))) continue;
    const from = line ? c.lines.find(x.pre) : c.circles.find(x.pre);
    const points = line ? c.lineSets.get(from) : c.circleSets.get(from);
    if (!points) continue;
    const target = line ? raw.lines : raw.circles;
    const marked = target.get(x.img) ?? new Set<string>();
    if (fixedMarks(c, m, x, from, points, marked)) {
      target.set(x.img, marked);
      changed = true;
    }
    for (const [p, q] of pointPairs(c, m)) {
      if (!points.has(c.points.find(p)) || marked.has(q) || !c.at(p) || !c.at(q)) continue;
      const reason = c.reasons?.put(onKey(q, x.img), 'Incidence under a similarity', [
        mapSource(c, m.key),
        ...aliases(c, [x.pre]),
        ...onInputs(c, p, from),
      ]);
      if (c.reasons && !reason) continue;
      marked.add(q);
      target.set(x.img, marked);
      changed = true;
    }
  }
  return changed;
}

/**
 * A point a reflection in a line or a circle inversion fixes is on its mirror (the fixed set
 * is exactly that curve): added to the curve's raw incidences (raw: the raw lines and circles).
 * Returns whether any was added.
 */
export function fixedIncidences(
  c: ClosureState,
  raw: { lines: Map<string, Set<string>>; circles: Map<string, Set<string>> },
): boolean {
  let changed = inverseRotations(c, raw, MAX_MAP_POINTS);
  for (const m of c.terms.maps.values()) {
    if (carryIncidences(c, m, raw)) changed = true;
    const curve = m.fixedCurve;
    if (curve === undefined || (m.type !== 'inversion' && m.type !== 'anti-similarity')) continue;
    const sets = c.isLine(curve) ? raw.lines : c.isCircle(curve) ? raw.circles : undefined;
    if (sets === undefined) continue;
    for (const x of imagesOf(c, m)) {
      if (c.isLine(x.pre) || c.isCircle(x.pre) || !c.points.same(x.pre, x.img)) continue;
      const set = sets.get(curve) ?? new Set<string>();
      if (![...set].some((p) => c.points.same(p, x.pre))) {
        set.add(x.pre);
        c.reasons?.put(onKey(x.pre, curve), 'Fixed point on the mirror', [
          mapSource(c, m.key),
          c.points.why(x.pre, x.img),
        ]);
        sets.set(curve, set);
        changed = true;
      }
    }
  }
  return changed;
}

/** The pairs (X, X*) of points a similarity relates, with its fixed points as (P, P). */
export function pointPairs(c: ClosureState, m: MapRecord): (readonly [string, string])[] {
  const pairs = imagesOf(c, m)
    .filter((x) => !c.isLine(x.pre) && !c.isCircle(x.pre))
    .map((x) => [x.pre, x.img] as const);
  // A translation by AB has the pair (A,B) even if A's image is not a separate object.
  const sent = m.translation ? m.sends : [];
  return [...pairs, ...sent, ...m.fixedPoints.map((p) => [p, p] as const)].slice(0, MAX_MAP_POINTS);
}

/** The image of X by translation AB has XX* = AB. Never introduce a
 * zero segment or a line or circle image as a length. */
function shiftLengths(c: ClosureState, m: MapRecord): void {
  const shift = m.sends[0];
  if (!shift || !c.terms.checked?.apart(shift[0], shift[1], c.band)) return;
  for (const [x, y] of pointPairs(c, m)) {
    if (!c.apart(x, y)) continue;
    const s = c.segment(x, y),
      t = c.segment(...shift);
    if (s === t) continue;
    const reason = c.reasons?.put(
      `displacement(${m.key},${s},${t})`,
      'Length of a translation vector',
      [mapSource(c, m.key), ...aliases(c, [x, y, ...shift])],
    );
    c.lengths.union(s, t, reason);
  }
}

/** A homothety with signed ratio k about P: XX* = |k − 1|·PX. */
function homothetyLengths(c: ClosureState, m: MapRecord): void {
  const p = m.fixedPoints[0];
  if (m.factor === undefined || p === undefined) return;
  const d = abs(sub(m.factor, fromInteger(1)));
  if (d.num === 0n) return;
  for (const [x, xi] of pointPairs(c, m)) {
    if (c.points.same(x, p)) continue;
    const [s, t] = [c.segment(x, xi), c.segment(p, x)];
    const reason = c.reasons?.put(`homothety(${m.key},${s},${t})`, 'Homothety about a point', [
      mapSource(c, m.key),
      ...aliases(c, [p, x, xi]),
    ]);
    if (d.num === d.den) c.lengths.union(s, t, reason);
    else addRatio(c, s, t, `q${formatRational(d)}`, reason);
  }
}

/** Distances under a similarity with an exact ratio r: |X*Y*| = r·|XY|. */
export function mapLengths(c: ClosureState): void {
  for (const m of c.terms.maps.values()) {
    homothetyLengths(c, m);
    if (m.translation) shiftLengths(c, m);
    const r = m.ratio;
    if (r === undefined || (m.type !== 'similarity' && m.type !== 'anti-similarity')) continue;
    const pairs = pointPairs(c, m);
    for (let i = 0; i < pairs.length; i++)
      for (let j = i + 1; j < pairs.length; j++) {
        const [[x, xi], [y, yi]] = [pairs[i] ?? ['', ''], pairs[j] ?? ['', '']];
        if (c.points.same(x, y) || c.points.same(xi, yi)) continue;
        const [s, t] = [c.segment(x, y), c.segment(xi, yi)];
        const reason = c.reasons?.put(`similarity(${m.key},${s},${t})`, 'Similarity scale', [
          mapSource(c, m.key),
          ...aliases(c, [x, y, xi, yi]),
        ]);
        if (r.num === r.den) c.lengths.union(s, t, reason);
        else addRatio(c, t, s, `q${formatRational(r)}`, reason);
      }
  }
}

/**
 * concyclic(X, X*, Y, Y*) under an inversion (the power of the centre on both lines is the
 * inversion's): whether four points are two points and their images, all distinct.
 */
export function inversionPairs(
  c: ClosureState,
  pts: readonly string[],
  trace?: (w: Witness | undefined) => void,
): boolean {
  if (pts.length !== 4) return false;
  const want = new Set(pts.map((p) => c.points.find(p)));
  if (want.size !== 4) return false;
  for (const m of c.terms.maps.values()) {
    if (m.type !== 'inversion') continue;
    const pairs = imagesOf(c, m).filter(
      (x) => want.has(c.points.find(x.pre)) && want.has(c.points.find(x.img)),
    );
    for (const p of pairs)
      for (const q of pairs) {
        const got = new Set([p.pre, p.img, q.pre, q.img].map((k) => c.points.find(k)));
        if (got.size === 4) {
          trace?.(
            step(`inverse pairs(${pts.join(',')})`, 'Inverse pairs on a circle', [
              mapSource(c, m.key),
              ...aliases(c, [...pts, p.pre, p.img, q.pre, q.img]),
            ]),
          );
          return true;
        }
      }
  }
  return false;
}
