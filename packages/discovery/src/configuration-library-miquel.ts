import type { BaseTriangle } from './types';
import type { Attempts, Configuration, ConfigurationView } from './configuration-library-view';

interface Corner {
  readonly point: number;
  readonly members: ReadonlySet<string>;
}

/** A circle through vertex A, F on AB and a named E on CA, with room for a fourth point. */
function* corners(
  v: ConfigurationView,
  a: number,
  f: number,
  side: string,
): Generator<Corner | undefined, void, unknown> {
  const line = v.c.lineSets.get(side);
  for (const k of v.circlesAt.get(v.point(f)) ?? []) {
    yield undefined;
    const members = v.c.circleSets.get(k);
    if (members === undefined || members.size < 4 || !members.has(v.point(a))) continue;
    for (const key of members) {
      const e = v.points.get(key);
      yield e !== undefined && line?.has(key) === true && v.proper(a, e, f)
        ? { point: e, members }
        : undefined;
    }
  }
}

/**
 * D, E, F on BC, CA, AB. For M shared by AEF and BFD and distinct from F,
 * ∡DME = ∡DMF + ∡FME = ∡DBF + ∡FAE = ∡DCE mod 180°, so M lies on (CDE).
 */
function* thirdCircle(
  v: ConfigurationView,
  triangle: BaseTriangle,
  [a, b, c]: BaseTriangle,
): Attempts {
  yield undefined;
  const [bc, ca, ab] = [v.line(b, c), v.line(c, a), v.line(a, b)];
  if (bc === undefined || ca === undefined || ab === undefined) return;
  for (const key of v.c.lineSets.get(ab) ?? []) {
    yield undefined;
    const f = v.points.get(key);
    if (f === undefined || !v.distinct(a, b, c, f)) continue;
    for (const left of corners(v, a, f, ca)) {
      yield undefined;
      if (left === undefined) continue;
      for (const right of corners(v, b, f, bc)) {
        yield undefined;
        if (right === undefined || left.members === right.members) continue;
        const [e, d] = [left.point, right.point];
        if (!v.proper(c, d, e)) continue;
        for (const p of left.members) {
          yield undefined;
          const m = v.points.get(p);
          if (m === undefined || !right.members.has(p) || !v.distinct(a, b, c, d, e, f, m))
            continue;
          yield* v.cyclic([c, d, e], m, triangle);
        }
      }
    }
  }
}

/** A tagged configuration can have side lines outside the center search.
 * Keep the original base order when it is already in the list. */
function* candidates(v: ConfigurationView): Generator<BaseTriangle | undefined, void, unknown> {
  const seen = new Set<string>();
  for (const t of v.env.triangles) {
    seen.add(JSON.stringify(t.map((i) => v.point(i)).sort()));
    yield t;
  }
  for (const [key, hints] of v.env.miquelBases ?? []) {
    if (seen.has(key)) {
      yield undefined;
      continue;
    }
    const [a, b, c] = hints.map((p) => v.points.get(p));
    yield a === undefined || b === undefined || c === undefined ? undefined : [a, b, c];
  }
}

/** Any pair of corners can be given. Keep the original base triangle for grouping. */
function* match(v: ConfigurationView): Attempts {
  for (const triangle of candidates(v)) {
    yield undefined;
    if (!triangle) continue;
    const [a, b, c] = triangle;
    if (!v.distinct(a, b, c) || !v.proper(a, b, c)) continue;
    yield* thirdCircle(v, triangle, [a, b, c]);
    yield* thirdCircle(v, triangle, [b, c, a]);
    yield* thirdCircle(v, triangle, [c, a, b]);
  }
}

export const MIQUEL: Configuration = {
  name: 'Miquel point',
  reason:
    'Choose a point on each side line. Each vertex and the two adjacent points determine a circle. The second intersection of two such circles lies on the third.',
  match,
};
