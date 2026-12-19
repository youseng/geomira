/** Projective incidence shortcuts. The caller requires all three joins and their pencil
 * to be defined, pairwise distinct and not all parallel in the current figure. */
import type { Expr } from '@geomira/kernel/expr';
import type { Closure } from './closure';
import { imagesOf } from './closure-maps';
import { mapSource, onInputs } from './closure-reasons';
import { step, type Witness } from './provenance';
import { objectKey, type MapRecord } from './terms';
import type { Fact } from './types';

type Pair = readonly [string, string];
function join(e: Expr | undefined): Pair | undefined {
  if (e?.kind !== 'call' || e.tool !== 'line' || e.args.length !== 2) return undefined;
  const [a, b] = e.args;
  return a?.kind === 'ref' && b?.kind === 'ref' ? [objectKey(a.id), objectKey(b.id)] : undefined;
}

function isTranslation(c: Closure, m: MapRecord) {
  const key = c.terms.same.find(([k]) => k === m.key)?.[1] ?? m.key;
  const e = c.terms.terms.get(key)?.expr;
  return e?.kind === 'call' && e.tool === 'circle_to_centre';
}

/** On the circle choose a rational parameter with the two fixed points 0 and ∞.
 * The induced projectivity is t ↦ kt. In coordinates (1:t:t²), the lines through
 * (r,ks) and (s,kr) have the same constant term krs when the last coefficient
 * is one. Their meet lies on the line joining 0 and ∞, the boost axis.
 * A fixed endpoint is a limiting case, provided the joins remain distinct. */
function crossed(
  c: Closure,
  m: MapRecord,
  axis: Pair,
  a: Pair,
  b: Pair,
  goal: string,
): Witness | undefined {
  const [p, o] = m.sends[0] ?? [];
  const circle = m.invariant[0];
  if (!p || !o || !circle || !c.isCircle(circle) || !isTranslation(c, m)) return undefined;
  const q = axis.find((x) => x !== p);
  if (!axis.includes(p) || !q || !c.points.same(q, o) || !c.apart(p, q)) return undefined;
  const k = c.circles.find(circle);
  const pts = c.circleSets.get(k);
  if (!pts) return undefined;
  const images = imagesOf(c, m);
  for (const r of a)
    for (const s of b) {
      const u = b.find((x) => x !== s),
        v = a.find((x) => x !== r);
      if (
        !images.some((t) => t.pre === r && t.img === u) ||
        !images.some((t) => t.pre === s && t.img === v)
      )
        continue;
      if (!pts.has(c.points.find(r)) || !pts.has(c.points.find(s)) || !c.apart(r, s)) continue;
      return step(goal, 'Crossed chords of the circle translation', [
        mapSource(c, m.key),
        c.circles.why(circle),
        c.points.why(q, o),
        ...onInputs(c, r, k),
        ...onInputs(c, s, k),
      ]);
    }
  return undefined;
}

/** A nontrivial real projective involution has a two-dimensional eigenspace and a
 * one-dimensional one of the opposite sign. The span of x and its distinct image
 * contains the one-dimensional eigenspace, independent of the choice of x. */
export function projectiveJoins(c: Closure, f: Fact): Witness | undefined {
  if (f.kind !== 'concurrent' || f.expressions?.length !== 3) return undefined;
  const [a, b, d] = f.expressions.map(join);
  if (!a || !b || !d) return undefined;
  for (const m of c.terms.maps.values()) {
    if (m.type !== 'projective') continue;
    if (m.involution) {
      const images = imagesOf(c, m);
      if ([a, b, d].every(([p, q]) => images.some((t) => t.pre === p && t.img === q)))
        return step(f.key, 'Image joins of a projective involution', [mapSource(c, m.key)]);
    } else if (m.invariant.length) {
      const result =
        crossed(c, m, a, b, d, f.key) ??
        crossed(c, m, b, d, a, f.key) ??
        crossed(c, m, d, a, b, f.key);
      if (result) return result;
    }
  }
  return undefined;
}
