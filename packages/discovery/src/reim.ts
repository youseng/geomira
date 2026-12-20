/** ADR-0257. Reim's theorem on two distinct secants of intersecting circles. */
import { maybe, type Attempts } from './auxiliary-search';
import type { AuxView, Join } from './auxiliary-view';
import { axes, type Axis } from './configuration-library-radical-axis';
import { ConfigurationView } from './configuration-library-view';
import type { LibraryEnv } from './patterns';

type Pair = readonly [number, number];

/** Each cut must be a known incidence, never a collinearity guessed from coordinates.
 * Exclude the common chord and require a second point from each of the two circles. */
function* cuts(
  v: ConfigurationView,
  axis: Axis,
  u: number,
  w: number,
): Generator<Pair | undefined> {
  const left = v.c.circleSets.get(axis.a);
  const right = v.c.circleSets.get(axis.b);
  if (!left || !right || left.size < 4 || right.size < 4) return;
  const pivot = v.point(u);
  for (const line of v.c.linesAt(pivot)) {
    yield undefined;
    const marks = v.c.lineSets.get(line);
    if (!marks || marks.has(v.point(w))) continue;
    let a: number | undefined, b: number | undefined;
    for (const key of marks) {
      yield undefined;
      if (key === pivot) continue;
      const p = v.points.get(key);
      if (p === undefined) continue;
      if (left.has(key)) a = p;
      if (right.has(key)) b = p;
    }
    if (
      a !== undefined &&
      b !== undefined &&
      v.distinct(u, w, a, b) &&
      v.proper(u, w, a) &&
      v.proper(u, w, b)
    )
      yield [a, b];
  }
}

/** Use the existing representative of each chord. A drawn line and its
 * inline expression must not result in two copies of the same parallelism. */
function* chords(v: AuxView, [a, b]: Pair, [c, d]: Pair): Attempts {
  let left: Join | undefined, right: Join | undefined;
  for (const l of v.lines) {
    yield undefined;
    if (l.points.includes(a) && l.points.includes(c)) left = l;
    if (l.points.includes(b) && l.points.includes(d)) right = l;
    if (!left || !right) continue;
    if (left === right) return;
    const candidate = maybe(v, 'parallel', left, right);
    if (candidate)
      yield {
        ...candidate,
        standard: {
          name: 'Reim’s theorem',
          parents: [],
          reason:
            'The secants through the two common points subtend equal directed angles on the two circles.',
        },
      };
    return;
  }
}

/** U,A,B and V,C,D are collinear. In directed angles modulo 180°,
 * CAU = CVU = DVU = DBU. The lines AC and BD are distinct since
 * otherwise U, A and C would be collinear. Confirmation still tests the pair. */
export function* reim(view: AuxView, env: LibraryEnv): Attempts {
  if (view.points.length < 6 || env.knowledge.closure.circleSets.size < 2) return;
  // Each circle must already contain the two pivots and both ends of its chord.
  let eligible = 0;
  for (const marks of env.knowledge.closure.circleSets.values()) {
    yield undefined;
    if (marks.size >= 4 && ++eligible === 2) break;
  }
  if (eligible < 2) return;
  const v = new ConfigurationView(env);
  yield* v.index();
  for (const axis of axes(v)) {
    yield undefined;
    if (!axis?.chord) continue;
    const [u, w] = axis.chord;
    const first: Pair[] = [];
    for (const pair of cuts(v, axis, u, w)) {
      yield undefined;
      if (pair) first.push(pair);
    }
    if (!first.length) continue;
    for (const second of cuts(v, axis, w, u)) {
      yield undefined;
      if (!second) continue;
      const [c, d] = second;
      for (const [a, b] of first) {
        yield undefined;
        if (!v.distinct(u, w, a, b, c, d) || !v.proper(u, a, c) || !v.proper(w, b, d)) continue;
        yield* chords(view, [a, b], second);
      }
    }
  }
}
