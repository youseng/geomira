/** Shortcuts for a displayed equality or incidence with an inline construction (ADR-0115).
 * Never conclude a midpoint from equal lengths alone or an incidence on just a carrier. */
import type { Expr } from '@geomira/kernel/expr';
import { ONE } from '@geomira/num/rational';
import { termArgs, type Closure, type FactData } from './closure';
import { parallelMidline } from './inline-midline';
import { axisMidpoint, isoscelesAxis } from './axis-witness';
import { reflectedArms } from './reflected-arms';
import { bisectHalves } from './bisector-halves';
import { contactChord } from './contact-chord';
import { projectionAlias } from './projection-alias';
import { circleBase } from './angles';
import { projectiveJoins } from './projective-joins';
import { imagesOf } from './closure-maps';
import { aliases, mapSource, onInputs } from './closure-reasons';
import type { Knowledge } from './derive';
import { best, expand, step, witness, type Witness } from './provenance';
import { objectKey, type MapRecord } from './terms';
import type { Derivation, Fact, FoundFact, StandardSource } from './types';

function pair(e: Expr | undefined, tool: string): [number, number] | undefined {
  if (e?.kind !== 'call' || e.tool !== tool || e.args.length !== 2) return undefined;
  const [x, y] = e.args;
  return x?.kind === 'ref' && y?.kind === 'ref' ? [x.id, y.id] : undefined;
}

/** Distinct X and Y on the same line as a point M with MX = MY give M = (X + Y)/2. */
function midpoint(k: Knowledge, f: Fact): Witness | undefined {
  const [point, rhs] = f.expressions ?? [];
  const ends = pair(rhs, 'midpoint');
  if (point?.kind !== 'ref' || !ends) return undefined;
  const [a, b] = ends;
  const m = point.id;
  if (!k.closure.apart(objectKey(a), objectKey(b))) return undefined;
  const line = k.explainCurrent({ kind: 'collinear', args: [{ id: m }, { id: a }, { id: b }] });
  if (!line) return undefined;
  const equal = k.explainCurrent({
    kind: 'length',
    args: [{ id: m }, { id: a }, { id: m }, { id: b }, { lit: ONE }],
  });
  return step(f.key, 'Midpoint by collinearity and equal distances', [
    witness(line),
    witness(equal),
  ]);
}

/** Affine closure of a full line. Ranges and circular carriers have different semantics. */
function onFullLine(k: Knowledge, f: Fact, data: FactData): Witness | undefined {
  const [p, line] = f.expressions ?? [];
  const ends = pair(p, 'midpoint');
  const c = k.closure;
  if (
    !ends ||
    line?.kind !== 'ref' ||
    !c.isLine(objectKey(line.id)) ||
    c.ranges.required('on', termArgs(data.args)) !== undefined
  )
    return undefined;
  return step(
    f.key,
    'Midpoint of two points on a line',
    ends.map((id) => witness(k.explainCurrent({ kind: 'on', args: [{ id }, { id: line.id }] }))),
  );
}

/**
 * A line through an inversion center maps to the same carrier. The result
 * can have a static line-or-circle type, so require a construction incidence
 * for the center on the preimage and a full range for the actual image.
 */
function onInvariant(c: Closure, f: Fact, data: FactData): Witness | undefined {
  const [point, curve] = f.expressions ?? [];
  const ends = pair(point, 'midpoint');
  if (!ends || curve?.kind !== 'ref' || c.ranges.required('on', termArgs(data.args)) !== undefined)
    return undefined;
  for (const x of c.terms.images) {
    if (x.img !== objectKey(curve.id) || !c.isLine(x.pre)) continue;
    const m = c.terms.maps.get(x.map);
    if (m?.type !== 'inversion' || !m.center) continue;
    const l = c.lines.find(x.pre);
    const points = [m.center, ...ends.map(objectKey)];
    const set = c.lineSets.get(l);
    if (!set || points.some((p) => !set.has(c.points.find(p)))) continue;
    return step(f.key, 'Midpoint on a line through the inversion center', [
      mapSource(c, m.key),
      c.lines.why(x.pre),
      ...points.flatMap((p) => onInputs(c, p, l)),
    ]);
  }
  return undefined;
}

/** An internal bisector is symmetric in its two rays. Only replace individual
 * points by known equals. Sharing the line of a ray can reverse its direction. */
function sameBisector(c: Closure, key: string, point: number, x: number, o: number, y: number) {
  let found: Witness | undefined;
  for (const row of c.terms.instances) {
    const [p, l] = row.args;
    if (row.claim !== 'on' || !p || !l || !c.points.same(p, objectKey(point))) continue;
    const curve = c.terms.terms.get(l)?.expr;
    if (curve?.kind !== 'call' || curve.tool !== 'bisector' || curve.args.length !== 3) continue;
    const [a, b, d] = curve.args;
    if (a?.kind !== 'ref' || b?.kind !== 'ref' || d?.kind !== 'ref') continue;
    const equal = (i: number, j: number) => c.points.why(objectKey(i), objectKey(j));
    for (const [start, end] of [
      [a, d],
      [d, a],
    ] as const)
      found = best(
        found,
        step(key, 'Substitution in the same internal bisector', [
          c.reasons?.instance(row),
          c.points.why(p, objectKey(point)),
          equal(b.id, o),
          equal(start.id, x),
          equal(end.id, y),
        ]),
      );
  }
  return found;
}

/**
 * With two non-collinear arms, equal ordinary angles mean the vector to P
 * is orthogonal to the difference of the two unit arms. The bisector line
 * therefore contains P on either ray. A directed congruence alone would
 * include the external bisector.
 */
function bisector(k: Knowledge, f: Fact): Witness | undefined {
  const [p, l] = f.expressions ?? [];
  if (p?.kind !== 'ref' || l?.kind !== 'call' || l.tool !== 'bisector' || l.args.length !== 3)
    return undefined;
  const [x, o, y] = l.args;
  if (x?.kind !== 'ref' || o?.kind !== 'ref' || y?.kind !== 'ref') return undefined;
  if (!circleBase(k.closure, [x.id, o.id, y.id].map(objectKey))) return undefined;
  const args = [x.id, o.id, p.id, p.id, o.id, y.id].map((id) => ({ id }));
  const d = k.explainCurrent({ kind: 'angle_eq', args });
  const rays = [objectKey(x.id), objectKey(o.id), objectKey(p.id), objectKey(y.id)] as const;
  let route = step(f.key, 'Equal ordinary angles on the bisector line', [witness(d)]);
  route = best(route, sameBisector(k.closure, f.key, p.id, x.id, o.id, y.id));
  route = best(route, bisectHalves(k.closure, f.key, ...rays));
  route = best(route, isoscelesAxis(k, f.key, p.id, x.id, o.id, y.id));
  return best(route, reflectedArms(k.closure, f.key, ...rays));
}

const CHORD_RULE = 'Common chord is the radical axis';

/** ADR-0263. Keep the equal-power interpretation when the solver has
 * just discovered a third point on a common chord. Both the incidence
 * and its collinearity premise must already have passed confirmation. */
export function discoveredAxis(
  c: Closure,
  f: FoundFact,
  d: Derivation | undefined,
  shown: readonly FoundFact[],
): StandardSource | undefined {
  if (!d?.parents.length || f.kind !== 'on' || f.chain) return undefined;
  const end = d.steps.at(-1);
  if (end?.rule !== CHORD_RULE || end.output !== f.key) return undefined;
  const [p, l] = f.expressions ?? [];
  const pairIds = pair(l, 'radical_axis');
  if (p?.kind !== 'ref' || !pairIds) return undefined;
  const point = c.points.find(objectKey(p.id));
  if (pairIds.some((id) => c.circleSets.get(c.circles.find(objectKey(id)))?.has(point)))
    return undefined;
  const parents = d.parents.map((k) => shown.find((t) => t.key === k));
  if (parents.some((t) => !t || t.tier === 4) || !parents.some((t) => t?.kind === 'collinear'))
    return undefined;
  return {
    name: 'Radical axis',
    reason: 'The common chord passes through the point, so its two powers agree.',
    parents: d.parents,
  };
}

/** An inline radical axis is the line through two distinct common
 * points. The line and all four circle incidences are required. */
function chord(c: Closure, f: Fact): Witness | undefined {
  const [p, l] = f.expressions ?? [];
  const pairIds = pair(l, 'radical_axis');
  if (p?.kind !== 'ref' || !pairIds) return undefined;
  const a = objectKey(pairIds[0]),
    b = objectKey(pairIds[1]);
  if (!c.isCircle(a) || !c.isCircle(b) || c.circles.same(a, b)) return undefined;
  const u = c.circles.find(a),
    v = c.circles.find(b);
  const shared = [...(c.circleSets.get(u) ?? [])].filter((x) => c.circleSets.get(v)?.has(x));
  if (shared.length < 2) return undefined;
  const point = objectKey(p.id);
  let route: Witness | undefined;
  for (const [line, marks] of c.lineSets) {
    if (!marks.has(c.points.find(point))) continue;
    const x = shared.find((x) => marks.has(x));
    const y = x && shared.find((y) => marks.has(y) && c.apart(x, y));
    if (!x || !y) continue;
    route = best(
      route,
      step(f.key, CHORD_RULE, [
        ...aliases(c, [a, b]),
        ...onInputs(c, point, line),
        ...[x, y].flatMap((q) => [line, u, v].flatMap((k) => onInputs(c, q, k))),
      ]),
    );
  }
  return route;
}

/** A reflection in l exchanges X and Y, so it fixes their midpoint. */
function onMirror(c: Closure, m: MapRecord, f: Fact, data: FactData): boolean {
  const [x, l] = f.expressions ?? [];
  if (l?.kind !== 'ref' || objectKey(l.id) !== m.fixedCurve) return false;
  if (c.ranges.required('on', termArgs(data.args)) !== undefined) return false;
  const ends = pair(x, 'midpoint');
  if (!ends) return false;
  const [a, b] = ends.map(objectKey);
  return imagesOf(c, m).some((i) => i.pre === a && i.img === b);
}

/** Two distinct nonparallel reflected lines have a unique finite meet fixed by the reflection. */
function joins(c: Closure, m: MapRecord, f: Fact): boolean {
  const terms = f.expressions ?? [];
  const mirror = terms.find((x) => x.kind === 'ref' && objectKey(x.id) === m.fixedCurve);
  if (!mirror) return false;
  const [a, b] = terms.filter((t) => t !== mirror).map((t) => pair(t, 'line'));
  if (!a || !b) return false;
  const sent = imagesOf(c, m);
  const reflects = (x: number, y: number) =>
    sent.some((i) => i.pre === objectKey(x) && i.img === objectKey(y));
  return (
    (reflects(a[0], b[0]) && reflects(a[1], b[1])) || (reflects(a[0], b[1]) && reflects(a[1], b[0]))
  );
}

function reflection(c: Closure, f: Fact, data: FactData): Witness | undefined {
  if (f.kind !== 'on' && f.kind !== 'concurrent') return undefined;
  let route: Witness | undefined;
  for (const m of c.terms.maps.values()) {
    if (m.type !== 'anti-similarity' || !m.involution || !m.fixedCurve || !c.isLine(m.fixedCurve))
      continue;
    const hit = f.kind === 'on' ? onMirror(c, m, f, data) : joins(c, m, f);
    if (hit)
      route = best(
        route,
        step(f.key, f.kind === 'on' ? 'Midpoint of a reflection pair' : 'Meet of reflected lines', [
          mapSource(c, m.key),
        ]),
      );
  }
  return route;
}

function incidence(k: Knowledge, f: Fact, data: FactData) {
  const c = k.closure;
  const ends = pair(f.expressions?.[0], 'midpoint');
  let route =
    ends && best(axisMidpoint(k, f.key, data, ends), parallelMidline(c, f.key, data, ends));
  route = best(route, chord(c, f));
  route = best(route, contactChord(c, f));
  route = best(route, projectionAlias(c, f));
  route = best(route, onFullLine(k, f, data));
  return best(route, bisector(k, f));
}

export function inlineRule(k: Knowledge, f: Fact, data: FactData): Derivation | undefined {
  if (!f.expressions || !k.closure.admits(data)) return undefined;
  const direct =
    f.kind === 'equal' ? midpoint(k, f) : f.kind === 'on' ? incidence(k, f, data) : undefined;
  const mapped = best(
    f.kind === 'on' ? onInvariant(k.closure, f, data) : undefined,
    best(reflection(k.closure, f, data), projectiveJoins(k.closure, f)),
  );
  const rule = best(direct, mapped);
  return rule ? expand(rule === direct ? 'incidence' : 'transport', rule) : undefined;
}
