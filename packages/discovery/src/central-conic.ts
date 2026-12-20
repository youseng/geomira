/** ADR-0260. The three pairs ±u, ±v, ±w impose only three linear
 * conditions on a quadratic ax² + bxy + cy² + d centered at their
 * common midpoint. No three collinear excludes a pair of lines. */
import type { Closure } from './closure';
import { midpointsOf } from './closure-mid';
import { aliases, midKey } from './closure-reasons';
import { expand, step, type Witness } from './provenance';
import { objectKey } from './terms';
import type { FoundFact } from './types';

interface Pairs {
  readonly marks: Set<string>;
  readonly inputs: Witness[];
}

/** One pass over the closure's bounded midpoint index. Never infer the
 * midpoint by fitting coordinates of the six points. */
function oppositePairs(c: Closure, points: ReadonlySet<string>) {
  const centers = new Map<string, Pairs>();
  for (const { m, x, y } of midpointsOf(c)) {
    if (x === y || points.has(m) || !points.has(x) || !points.has(y)) continue;
    const reason = c.reasons?.get(midKey(m, x, y));
    if (!reason || !c.apart(m, x) || !c.apart(m, y)) continue;
    const pairs: Pairs = centers.get(m) ?? { marks: new Set(), inputs: [] };
    if (pairs.marks.has(x) || pairs.marks.has(y)) continue;
    pairs.marks.add(x);
    pairs.marks.add(y);
    pairs.inputs.push(reason);
    if (pairs.marks.size === 6) return pairs.inputs;
    centers.set(m, pairs);
  }
  return undefined;
}

/** Only label the exact unit that passed the ordinary checks. Six marks
 * do not imply membership of a further pair on the same conic. */
export function centralConic(
  c: Closure,
  f: FoundFact,
  shown: readonly FoundFact[],
): FoundFact | undefined {
  if (f.kind !== 'conconic' || f.args.length !== 6 || f.expressions || !c.reasons) return undefined;
  const keys = f.args.flatMap((a) => ('id' in a ? [objectKey(a.id)] : []));
  const marks = new Set(keys.map((k) => c.points.find(k)));
  if (marks.size !== 6 || !c.admits(f) || c.isConstruction(f)) return undefined;
  const pairs = oppositePairs(c, marks);
  if (!pairs) return undefined;
  const w = step(f.key, 'Three pairs with a common midpoint', [...aliases(c, keys), ...pairs]);
  const d = w && expand('library', w);
  if (!d || !d.parents.every((p) => shown.some((r) => r.key === p && r.tier !== 4)))
    return undefined;
  return {
    ...f,
    tier: 4,
    derivation: d,
    standard: {
      name: 'Centrally symmetric conic',
      reason: 'The six points form three pairs with a common midpoint.',
      parents: d.parents,
    },
  };
}
