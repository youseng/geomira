/** ADR-0211. Two tangent rays from a point of a concentric circle subtend
 * a constant ordinary angle, or its supplement if one ray is reversed. */
import { orientation } from './angles';
import type { Attempts, Configuration, ConfigurationView } from './configuration-library-view';
import type { Ticking } from './ticking';

interface Arm {
  readonly end: number;
  readonly sign: number;
  readonly line: string;
}
interface Apex {
  readonly pair: string;
  readonly id: number;
  readonly arms: Arm[];
}

/** Choose an actual named ray. Its side of the line to the center
 * distinguishes the two possible orientations of each tangent. */
function* arm(v: ConfigurationView, line: string, x: string, o: string): Ticking<Arm | undefined> {
  for (const y of v.c.lineSets.get(line) ?? []) {
    yield undefined;
    const end = v.points.get(y);
    if (end === undefined || !v.c.apart(x, y)) continue;
    const side = orientation(v.c, y, x, o);
    if (side) return { end, sign: side.sign, line };
  }
  return undefined;
}

function* vertices(v: ConfigurationView): Ticking<Map<string, Apex>> {
  const out = new Map<string, Apex>();
  for (const t of v.c.tangents) {
    yield undefined;
    const [a, b] = t.split('&');
    if (!a?.startsWith('C') || !b?.startsWith('L')) continue;
    const inner = a.slice(1),
      line = b.slice(1);
    const o = v.c.centerOf.get(inner);
    if (!o || !v.circleCenters.has(inner)) continue;
    for (const x of v.c.lineSets.get(line) ?? []) {
      yield undefined;
      const id = v.points.get(x);
      if (id === undefined || !v.c.apart(x, o)) continue;
      for (const outer of v.circlesAt.get(x) ?? []) {
        yield undefined;
        if (inner === outer || v.c.centerOf.get(outer) !== o || !v.circleCenters.has(outer))
          continue;
        const ray = yield* arm(v, line, x, o);
        if (!ray) continue;
        const pair = JSON.stringify([inner, outer]);
        const key = JSON.stringify([inner, outer, id]);
        const p = out.get(key) ?? { pair, id, arms: [] };
        p.arms.push(ray);
        out.set(key, p);
      }
    }
  }
  return out;
}

function* match(v: ConfigurationView): Attempts {
  const angles = new Map<string, [number, number, number][]>();
  for (const p of (yield* vertices(v)).values()) {
    for (const [i, a] of p.arms.entries())
      for (const b of p.arms.slice(0, i)) {
        yield undefined;
        if (a.line === b.line || !v.proper(a.end, p.id, b.end)) continue;
        const key = p.pair + String(a.sign * b.sign);
        const others = angles.get(key) ?? [];
        const ids: [number, number, number] = [a.end, p.id, b.end];
        for (const prev of others)
          yield v.distinct(prev[1], p.id)
            ? { kind: 'angle_eq', ids: [...prev, ...ids] }
            : undefined;
        others.push(ids);
        angles.set(key, others);
      }
  }
}

export const TANGENT_ANGLES: Configuration = {
  name: 'Tangents between concentric circles',
  reason:
    'The two vertices are equally far from the common center. Their tangent pairs to the inner circle subtend equal angles with these ray directions.',
  match,
};
