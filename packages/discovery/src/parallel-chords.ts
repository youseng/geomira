/** ADR-0173. Detect a symmetry in checked lengths using the displayed incidences.
 * The two chords may be known only after ranking has established the circle. */
import { circleBase, MAX_CIRCLE_POINTS } from './angles';
import type { Closure } from './closure';
import { aliases, directionInputs, lineInputs, onInputs } from './closure-reasons';
import { best, expand, step, type Input, type Witness } from './provenance';
import { objectKey } from './terms';
import type { FoundFact } from './types';

type Pair = readonly [string, string];

/** Reflection in the common perpendicular bisector swaps X,Y and U,V. */
function symmetry(c: Closure, circle: string, [x, y]: Pair, [u, v]: Pair): Witness | undefined {
  const xy = c.lineThrough(x, y);
  const uv = c.lineThrough(u, v);
  if (!xy || !uv || xy === uv || c.parallelClass(xy) !== c.parallelClass(uv)) return undefined;
  if (!circleBase(c, [x, y, u, v]) || !circleBase(c, [u, v, y])) return undefined;
  return step(`reflect(${x},${y};${u},${v})`, 'Common axis of two parallel chords', [
    ...[x, y, u, v].flatMap((p) => onInputs(c, p, circle)),
    ...lineInputs(c, x, y, xy),
    ...lineInputs(c, u, v, uv),
    ...directionInputs(c, xy),
    ...directionInputs(c, uv),
  ]);
}

/** If D lies on XU and YV their distinct supporting lines meet at D, which is fixed. */
function meet(c: Closure, circle: string, marks: ReadonlySet<string>, d: string, [x, y]: Pair) {
  if (!marks.has(x) || !marks.has(y) || !circleBase(c, [d, x, y]) || !c.lineThrough(x, y))
    return undefined;
  const l = c.lineThrough(d, x),
    m = c.lineThrough(d, y);
  if (!l || !m || l === m) return undefined;
  const left = c.lineSets.get(l),
    right = c.lineSets.get(m);
  if (!left || !right) return undefined;
  const points = [...marks].slice(0, MAX_CIRCLE_POINTS);
  let found: Witness | undefined;
  for (const u of points) {
    if (!left.has(u) || !c.apart(d, u) || !c.apart(x, u)) continue;
    for (const v of points) {
      if (!right.has(v) || !circleBase(c, [d, u, v])) continue;
      const axis = symmetry(c, circle, [x, y], [u, v]);
      if (!axis) continue;
      found = best(
        found,
        step(`fixed(${d},${x},${y})`, 'Intersection of the reflected lines', [
          axis,
          ...lineInputs(c, x, u, l),
          ...lineInputs(c, y, v, m),
          ...onInputs(c, d, l),
          ...onInputs(c, d, m),
        ]),
      );
    }
  }
  return found;
}

function match(c: Closure, first: Pair, second: Pair): Witness | undefined {
  const [a, b] = first,
    [p, q] = second;
  if (a === b || p === q || new Set([...first, ...second]).size < 3) return undefined;
  const d = second.find((x) => first.includes(x));
  let found: Witness | undefined;
  for (const [circle, marks] of c.circleSets) {
    if (marks.size < 4) continue;
    if (d) {
      found = best(found, meet(c, circle, marks, d, [a === d ? b : a, p === d ? q : p]));
    } else if ([a, b, p, q].every((x) => marks.has(x))) {
      found = best(found, symmetry(c, circle, [a, p], [b, q]));
      found = best(found, symmetry(c, circle, [a, q], [b, p]));
    }
  }
  return found;
}

/** No new candidate or given. A whole class cannot inherit the reason for just one link. */
export function parallelChords(
  c: Closure,
  f: FoundFact,
  shown: readonly FoundFact[],
): FoundFact | undefined {
  if (f.kind !== 'length' || f.expressions || f.chain || !c.reasons) return undefined;
  const scale = f.args[4];
  if (!scale || !('lit' in scale) || scale.lit.num !== scale.lit.den) return undefined;
  const raw = f.args.flatMap((a) => ('id' in a ? [objectKey(a.id)] : []));
  const [a, b, p, q] = raw.map((x) => c.points.find(x));
  if (!a || !b || !p || !q) return undefined;
  const axis = match(c, [a, b], [p, q]);
  if (!axis) return undefined;
  const inputs: Input[] = [axis, ...aliases(c, raw)];
  const w = step(f.key, 'Reflection preserves distance', inputs);
  const d = w && expand('library', w);
  if (!d || !d.parents.every((k) => shown.some((x) => x.key === k && x.tier !== 4)))
    return undefined;
  return {
    ...f,
    tier: 4,
    derivation: d,
    standard: {
      name: 'Parallel chords',
      reason: 'The perpendicular bisector of both chords reflects one segment onto the other.',
      parents: d.parents,
    },
  };
}
