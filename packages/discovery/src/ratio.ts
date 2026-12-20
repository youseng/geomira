/** ADR-0112. Build the length system only on the first unresolved metric query. */
import { ONE, parseRational } from '@geomira/num/rational';
import type { Closure } from './closure';
import type { AngleVars } from './angles';
import type { Lattice } from './lattice';
import { AA_POINTS, AA_WORK, TriangleRatios } from './ratio-aa';
import type { ClosureState, TermArg } from './closure-view';
import { MAX_MAP_POINTS } from './closure-maps';
import { mapSource, ratioKey } from './closure-reasons';
import { best, expand, step, type Input } from './provenance';
import {
  COMPONENT_BITS,
  DIVISOR_LIMIT,
  equation,
  RatioBasis,
  targetEquation,
  type Segment,
} from './ratio-lattice';
import { bisectors, powers, RULE_WORK } from './ratio-theorems';
import type { ImageRecord } from './terms';
import type { Derivation } from './types';

const SCALE_LIMIT = 128;
const MAP_WORK = 512;

export function ratioLimitText(): string {
  return `Each round of ratio chasing allows ${String(SCALE_LIMIT)} scales, ${String(MAP_WORK)} map steps (${String(MAX_MAP_POINTS)} points per map) and ${String(RULE_WORK)} steps each for bisectors and secants. Similarity by two angles checks up to ${String(AA_WORK)} pairs per round and per query using up to ${String(AA_POINTS)} extra vertices. Rational components use up to ${String(COMPONENT_BITS)} bits and trial divisors through ${String(DIVISOR_LIMIT)}.`;
}

export function ratioKind(kind: string): boolean {
  return (
    kind === 'length' || kind === 'ratio_value' || kind === 'length_product' || kind === 'ratio'
  );
}

/** Existing midpoint, map, equal-distance and displayed length relations carry their own traces. */
function scales(c: ClosureState, basis: RatioBasis, triangles: TriangleRatios): void {
  let work = 0;
  for (const r of c.ratios) {
    if (++work > SCALE_LIMIT) break;
    const [s, t, k] = r.split('&');
    if (!s || !t || !k?.startsWith('q') || k.length > 2 * COMPONENT_BITS + 2) continue;
    const [a, b] = s.split('|'),
      [p, q] = t.split('|');
    const f = parseRational(k.slice(1));
    if (!a || !b || !p || !q || !f.ok) continue;
    const source = c.reasons?.get(ratioKey(s, t, k));
    const row = equation(c, [[a, b]], [[p, q]], f.value, [source]);
    if (!row) continue;
    triangles.scale(s, t, f.value);
    basis.insert(row, 'Apply a fixed length ratio');
  }
}

interface Scale {
  readonly original: Segment;
  readonly image: Segment;
  readonly inputs: readonly Input[];
}

/** A variable scale is still common to every pair. Any first proper pair can measure it.
 * Use only declared images and fixed points, never measured positions as correspondences. */
function similarities(c: ClosureState, basis: RatioBasis): void {
  let work = 0;
  const byMap = new Map<string, ImageRecord[]>();
  for (const x of c.terms.images) {
    if (++work > MAP_WORK) break;
    if (!c.at(x.pre) || !c.at(x.img)) continue;
    const key = c.points.find(x.map);
    const group = byMap.get(key) ?? [];
    if (group.length < MAX_MAP_POINTS) group.push(x);
    byMap.set(key, group);
  }
  for (const m of c.terms.maps.values()) {
    if (++work > MAP_WORK) return;
    if (m.type !== 'similarity' && m.type !== 'anti-similarity') continue;
    const declared = [...m.sends, ...m.fixedPoints.map((p) => [p, p] as const)];
    const images = byMap.get(c.points.find(m.key)) ?? [];
    // mapLengths already includes the fixed scales under a single spelling.
    if (m.ratio && images.every((x) => x.map === m.key)) continue;
    const pairs = [...declared.map(([pre, img]) => ({ pre, img, map: m.key })), ...images].slice(
      0,
      MAX_MAP_POINTS,
    );
    const image = (p: ImageRecord) =>
      step(
        `apply(${m.key},${p.pre})=${p.img}`,
        'Image by construction',
        [mapSource(c, m.key), c.points.why(p.map, m.key)],
        0,
      );
    let first: Scale | undefined;
    for (const [i, p] of pairs.entries())
      for (const q of pairs.slice(i + 1)) {
        if (++work > MAP_WORK) return;
        const { pre: a, img: x } = p,
          { pre: b, img: y } = q;
        if (!c.apart(a, b) || !c.apart(x, y)) continue;
        const inputs = [image(p), image(q)];
        if (m.ratio) {
          if (p.map !== m.key || q.map !== m.key)
            basis.insert(equation(c, [[x, y]], [[a, b]], m.ratio, inputs), 'Scale of a similarity');
          continue;
        }
        if (!first) {
          first = { original: [a, b], image: [x, y], inputs };
          continue;
        }
        const row = equation(c, [[x, y], first.original], [[a, b], first.image], ONE, [
          ...inputs,
          ...first.inputs,
        ]);
        basis.insert(row, 'Common scale of a similarity');
      }
  }
}

export class Ratios {
  private readonly basis = new RatioBasis();
  private readonly triangles: TriangleRatios;
  constructor(
    private readonly c: Closure,
    vars: AngleVars,
    lattice: Lattice,
  ) {
    this.triangles = new TriangleRatios(c, vars, lattice);
    scales(c, this.basis, this.triangles);
    similarities(c, this.basis);
    bisectors(c, this.basis);
    powers(c, this.basis);
    this.triangles.seed(this.basis);
  }

  explain(kind: string, args: readonly TermArg[], goal: string): Derivation | undefined {
    const target = targetEquation(this.c, kind, args);
    if (!target) return undefined;
    let route = this.basis.explain(target, goal);
    if (!route || route.cost > 2) {
      const extended = this.triangles.extend(this.basis, target);
      route = best(route, extended?.explain(target, goal));
    }
    return route && expand('ratio', route);
  }
}
