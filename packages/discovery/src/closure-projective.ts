/**
 * Lines through a projective map (ADR-0040 decision 18): a projective map takes collinear points
 * to collinear points, so for every line class of the closure the images of its points (those
 * whose images are finite points of the figure) lie on one line. Added to the raw line sets, they
 * merge like any other incidence (closure-merge.ts), so the angle lattice and the incidence rules
 * know the images' lines (the angles at an image point between images of collinear points follow).
 * A map that takes the line at infinity onto a line l (send_to_infinity(l)) puts the image of
 * every point at infinity of the figure on l.
 * Sound: it only follows the map's images; a point at infinity is never put on a line.
 */
import { directionInputs, mapSource, midKey, onInputs, onKey } from './closure-reasons';
import { step, type Witness } from './provenance';
import { imagesOf } from './closure-maps';
import type { Sets } from './closure-merge';
import type { ClosureState } from './closure-view';

/** Adds the points to the raw line set `key`; whether it grew. */
function addTo(raw: Sets, key: string, pts: readonly string[]): boolean {
  const set = raw.get(key) ?? new Set<string>();
  const before = set.size;
  for (const k of pts) set.add(k);
  raw.set(key, set);
  return set.size > before;
}

/** A floating-point ideal value can only veto a construction rule.
 * A rounded intersection alone supplies no assertion at infinity (ADR-0134). */
function idealSource(c: ClosureState, key: string): Witness | undefined {
  if (!c.ideal.has(key)) return undefined;
  const definition = c.terms.same.find(([k]) => k === key)?.[1] ?? key;
  const e = c.terms.terms.get(definition)?.expr;
  if (e?.kind !== 'call') return undefined;
  const [a, b, m] = e.args.map((x) => c.terms.exprKeys.get(x));
  if (!a || !b) return undefined;
  const output = 'ideal(' + key + ')';
  if (e.tool === 'intersect' && c.isLine(a) && c.isLine(b)) {
    const l = c.lines.find(a),
      r = c.lines.find(b);
    if (l === r || c.parallelClass(l) !== c.parallelClass(r)) return undefined;
    return step(output, 'Meet of distinct parallel lines at infinity', [
      ...directionInputs(c, a),
      ...directionInputs(c, b),
    ]);
  }
  if (e.tool !== 'harmonic_conjugate' || !m || !c.apart(a, b)) return undefined;
  const input = c.reasons?.get(midKey(m, a, b));
  if (
    !input &&
    !c.reasons &&
    c.terms.instances.some(
      (x) =>
        x.origin === 'midpoint' &&
        x.claim === 'collinear' &&
        x.args[0] === m &&
        x.args.includes(a) &&
        x.args.includes(b),
    )
  )
    return step(output, 'Harmonic conjugate of a midpoint at infinity');
  return step(output, 'Harmonic conjugate of a midpoint at infinity', [input]);
}

/** Adds the image lines of every projective map; whether any raw line set grew. */
export function projectiveLines(c: ClosureState, raw: { readonly lines: Sets }): boolean {
  let changed = false;
  for (const m of c.terms.maps.values()) {
    if (m.type !== 'projective') continue;
    const image = new Map<string, { img: string; pre: string }>();
    const atInfinity: string[] = [];
    for (const x of imagesOf(c, m)) {
      const ideal = m.infinityImage && idealSource(c, x.pre);
      if (ideal && c.at(x.img) !== undefined) {
        atInfinity.push(x.img);
        c.reasons?.put(onKey(x.img, m.infinityImage), 'Image of a point at infinity', [
          mapSource(c, m.key),
          ideal,
        ]);
      }
      if (c.isLine(x.pre) || c.isCircle(x.pre) || c.at(x.img) === undefined) continue;
      image.set(c.points.find(x.pre), x);
    }
    for (const [cls, pts] of c.lineSets) {
      const imgs = [...pts].flatMap((p) => image.get(c.points.find(p)) ?? []);
      if (imgs.length < 2) continue;
      const key = `~proj|${m.key}|${cls}`;
      for (const x of imgs)
        c.reasons?.put(onKey(x.img, key), 'Projective image of a line', [
          mapSource(c, m.key),
          ...onInputs(c, x.pre, cls),
        ]);
      if (
        addTo(
          raw.lines,
          key,
          imgs.map((x) => x.img),
        )
      )
        changed = true;
    }
    if (m.infinityImage !== undefined && atInfinity.length > 0)
      if (addTo(raw.lines, m.infinityImage, atInfinity)) changed = true;
  }
  return changed;
}
