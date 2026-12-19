/**
 * Recover the premises of a successful construction rule. Lookup uses the same representatives
 * as rules.ts, but substitution back to each original term requires an actual equality path.
 */
import { centralJoins } from './central-map';
import { formatRational } from '@geomira/num/rational';
import type { Closure } from './closure';
import type { TermArg } from './closure-view';
import {
  aliases,
  centerKey,
  directionInputs,
  onInputs,
  onKey,
  perpKey,
  ratioKey,
} from './closure-reasons';
import { inversionPairs } from './closure-maps';
import { isConic } from './closure-conics';
import { best, goalKey, step, type Input, type Witness } from './provenance';
import { constructionRule, sameDirected } from './rules';

function oneCurve(c: Closure, goal: string, kind: string, pts: string[]): Witness | undefined {
  let found: Witness | undefined;
  const sets = kind === 'collinear' ? c.lineSets : c.circleSets;
  if (kind === 'concyclic')
    inversionPairs(c, pts, (w) => {
      if (w !== undefined) found = step(goal, 'Cyclic by inversion', [w], 0);
    });
  for (const [curve, set] of sets) {
    if (!pts.every((p) => set.has(c.points.find(p)))) continue;
    const label =
      kind === 'collinear'
        ? 'Points on one line'
        : kind === 'conconic'
          ? 'A circle is a conic'
          : 'Points on one circle';
    found = best(
      found,
      step(
        goal,
        label,
        pts.flatMap((p) => onInputs(c, p, curve)),
      ),
    );
  }
  if (kind !== 'conconic') return found;
  for (const [curve, set] of c.conicSets) {
    const inputs = pts.map((p) => conicOn(c, p, curve, set));
    found = best(found, step(goal, 'Points on one conic', inputs));
  }
  return found;
}

function conicOn(c: Closure, p: string, k: string, set: ReadonlySet<string>): Witness | undefined {
  const x = [...set].find((q) => c.points.same(q, p));
  if (x === undefined) return undefined;
  const incidence = c.reasons?.get(onKey(x, k));
  return x === p
    ? incidence
    : step(onKey(p, k), 'Substitute equal points', [incidence, c.points.why(p, x)], 0);
}

function meets(c: Closure, goal: string, lines: string[]): Witness | undefined {
  const cls = lines.map((l) => c.lines.find(l));
  let result: Witness | undefined;
  for (const p of c.lineSets.get(cls[0] ?? '') ?? []) {
    if (!cls.every((l) => c.lineSets.get(l)?.has(p) === true)) continue;
    result = best(
      result,
      step(goal, 'Lines through one point', [
        ...aliases(c, lines),
        ...cls.map((l) => c.reasons?.get(onKey(p, l))),
      ]),
    );
  }
  const mapped = centralJoins(c, lines);
  return mapped
    ? best(result, step(goal, 'Corresponding joins under conic_to_circle', mapped))
    : result;
}

/** A circle supplies every pair of radii directly, even if the union tree used a third. */
function equalRadii(c: Closure, goal: string, s: string, t: string, terms: Input[]) {
  const a = s.split('|');
  const b = t.split('|');
  const o = a.find((x) => b.includes(x));
  if (o === undefined) return undefined;
  const p = a.find((x) => x !== o);
  const q = b.find((x) => x !== o);
  if (p === undefined || q === undefined) return undefined;
  let found: Witness | undefined;
  for (const [circle, center] of c.centerOf) {
    if (o !== center) continue;
    const r = c.reasons;
    found = best(
      found,
      step(goal, 'Equal radii', [
        ...terms,
        r?.get(centerKey(o, circle)),
        r?.get(onKey(p, circle)),
        r?.get(onKey(q, circle)),
      ]),
    );
  }
  return found;
}

function length(
  c: Closure,
  goal: string,
  k: string[],
  lit: TermArg | undefined,
): Witness | undefined {
  const [a, b, p, q] = k;
  if (
    a === undefined ||
    b === undefined ||
    p === undefined ||
    q === undefined ||
    lit === undefined ||
    !('lit' in lit)
  )
    return undefined;
  const s = c.segment(a, b);
  const t = c.segment(p, q);
  const terms = aliases(c, k);
  if (lit.lit.num === lit.lit.den)
    return best(
      equalRadii(c, goal, s, t, terms),
      step(goal, 'Equal lengths', [...terms, c.lengths.why(s, t)], 0),
    );
  const factor = `q${formatRational(lit.lit)}`;
  let result: Witness | undefined;
  for (const ratio of c.ratios) {
    const [x, y, f] = ratio.split('&');
    if (
      x === undefined ||
      y === undefined ||
      f !== factor ||
      !c.lengths.same(s, x) ||
      !c.lengths.same(t, y)
    )
      continue;
    result = best(
      result,
      step(
        goal,
        'Length ratio',
        [
          ...terms,
          c.reasons?.get(ratioKey(x, y, factor)),
          c.lengths.why(s, x),
          c.lengths.why(t, y),
        ],
        0,
      ),
    );
  }
  return result;
}

/** Class key for a guarantee or a premise. The raw instance precedes class substitutions. */
export function generic(c: Closure, kind: string, args: readonly TermArg[]): Witness | undefined {
  const cls = args.map((a) => ('key' in a ? { key: c.classOf(a.key) } : a));
  return c.reasons?.get(`known(${goalKey(c.kinds, kind, cls)})`);
}

/**
 * A merge through a third line can replace a short witness with a long chain.
 * Recover the original triple and the two incidences on the requested full
 * line. The two anchors must be finite and distinct (ADR-0128).
 */
function directLine(c: Closure, goal: string, p: string, line: string): Witness | undefined {
  const r = c.reasons;
  if (!r || !c.isLine(line) || !c.at(p)) return undefined;
  let chosen: Witness | undefined;
  for (const x of c.terms.instances) {
    if (x.claim !== 'collinear' || x.args.length !== 3 || !x.args.includes(p)) continue;
    const [a, b] = x.args.filter((q) => q !== p);
    if (!a || !b || !c.apart(a, b)) continue;
    const route = step(goal, 'Line determined by two points', [
      r.instance(x),
      r.get(onKey(a, line)),
      r.get(onKey(b, line)),
    ]);
    chosen = best(chosen, route);
    if (chosen?.cost === 1) break;
  }
  return chosen;
}

function incidence(c: Closure, goal: string, a: string, b: string) {
  const r = c.reasons;
  const other = aliases(c, [a, b]);
  if (isConic(c, b)) {
    const curve = c.points.find(b);
    return step(
      goal,
      'Point on the conic',
      [c.points.why(b), conicOn(c, a, curve, c.conicSets.get(curve) ?? new Set<string>())],
      0,
    );
  }
  const curve = c.isLine(b) ? c.lines.find(b) : c.circles.find(b);
  const viaClass = step(
    goal,
    'Point on the curve',
    [...other, r?.get(onKey(c.points.find(a), curve))],
    0,
  );
  return viaClass && viaClass.cost <= 1 ? viaClass : best(viaClass, directLine(c, goal, a, b));
}

function concrete(c: Closure, goal: string, kind: string, args: readonly TermArg[], k: string[]) {
  const [a, b] = k;
  if (a === undefined || b === undefined) return undefined;
  const other = aliases(c, k);
  const r = c.reasons;
  switch (kind) {
    case 'conconic':
    case 'concyclic':
    case 'collinear':
      return oneCurve(c, goal, kind, k);
    case 'concurrent':
      return meets(c, goal, k);
    case 'equal':
      return step(goal, 'Equal points', [c.points.why(a, b)], 0);
    case 'length':
      return length(c, goal, k, args[4]);
    case 'on':
      return incidence(c, goal, a, b);
    case 'parallel':
      return step(
        goal,
        'Parallel directions',
        [...other, c.parallels.why(c.lines.find(a), c.lines.find(b))],
        0,
      );
    case 'perpendicular': {
      const p = (l: string) => c.parallelClass(c.lines.find(l));
      return step(
        goal,
        'Perpendicular directions',
        [...directionInputs(c, a), ...directionInputs(c, b), r?.get(perpKey(p(a), p(b)))],
        0,
      );
    }
    case 'tangent': {
      const pair = [c.classOf(a), c.classOf(b)].sort().join('&');
      return step(goal, 'Tangent curves', [...other, r?.get(`tangent(${pair})`)], 0);
    }
    case 'dangle': {
      const inputs: Input[] = [];
      return sameDirected(c, k, inputs)
        ? step(goal, 'Equal turns of both arms', inputs)
        : undefined;
    }
    case 'angle_eq':
      return step(goal, 'Same vertex and arms', other);
    default:
      return undefined;
  }
}

export function closureWitness(
  c: Closure,
  kind: string,
  args: readonly TermArg[],
  goal: string,
): Witness | undefined {
  if (!c.holds(kind, args)) return undefined;
  const k = args.flatMap((a) => ('key' in a ? [a.key] : []));
  const recorded = c.reasons?.original(goalKey(c.kinds, kind, args), goal);
  if (recorded?.cost === 0) return recorded;
  const ranged = c.ranges.required(kind, args);
  if (ranged !== undefined) return best(recorded, c.ranges.explain(c, k[0], ranged, goal));
  const source = generic(c, kind, args);
  const direct = best(
    recorded,
    source === undefined ? undefined : step(goal, 'Same statement', [source, ...aliases(c, k)], 0),
  );
  if (direct?.cost === 0) return direct;
  if (
    direct !== undefined &&
    !constructionRule(
      c,
      kind,
      args.map((a) => ('key' in a ? a.key : undefined)),
      args,
    )
  )
    return direct;
  return best(direct, concrete(c, goal, kind, args, k));
}
