/** ADR-0125. Reflection across PO interchanges two distinct tangents from P
 * to a circle centered at O. Conversely a reflected tangent is a tangent. */
import type { Relation } from './angle-sources';
import { pointDir } from './angle-rules';
import { circleBase, MAX_CIRCLE_POINTS, Row, type AngleVars } from './angles';
import { aliases, centerKey, directionInputs, onInputs } from './closure-reasons';
import type { ClosureState, TermArg } from './closure-view';
import type { Lattice } from './lattice';
import { best, step, type Input, type Witness } from './provenance';

interface Contact {
  line: string;
  source: Input;
}

function* contacts(c: ClosureState) {
  for (const pair of c.tangents) {
    const [x, y] = pair.split('&');
    if (!x?.startsWith('C') || !y?.startsWith('L')) continue;
    yield { circle: x.slice(1), line: y.slice(1), source: c.reasons?.get('tangent(' + pair + ')') };
  }
}

/** The row alone knows neither the vertex nor the distances to the lines.
 * Both memberships and the actual center are indispensable. */
function* axes(c: ClosureState, vars: AngleVars, circle: string, l: string, m: string) {
  const center = c.centerOf.get(circle),
    left = c.lineSets.get(l),
    right = c.lineSets.get(m);
  if (!center || !left || !right || l === m) return;
  for (const p of left) {
    if (!right.has(p) || c.ideal.has(p)) continue;
    const inputs: Input[] = [
      c.reasons?.get(centerKey(center, circle)),
      ...onInputs(c, p, l),
      ...onInputs(c, p, m),
      ...directionInputs(c, l),
      ...directionInputs(c, m),
    ];
    const axis = pointDir(c, center, p, inputs);
    if (!axis) continue;
    const v = new Row(vars)
      .add(axis, 2)
      .add('P:' + c.parallelClass(l), -1)
      .add('P:' + c.parallelClass(m), -1)
      .equals(0);
    yield { p, v, inputs, left, right };
  }
}

/** Require distinct directions witnessed by two extra marks off the vertex. */
function bisector(
  c: ClosureState,
  vars: AngleVars,
  circle: string,
  first: Contact,
  other: Contact,
): Relation | undefined {
  const { line, source } = first;
  const m = other.line;
  for (const { p, v, inputs, left, right } of axes(c, vars, circle, line, m)) {
    const a = [...left].find((x) => c.apart(x, p)),
      b = [...right].find((x) => c.apart(x, p));
    if (!a || !b || !circleBase(c, [a, p, b])) continue;
    return {
      v,
      rule: 'Bisector of two tangents',
      inputs: [...inputs, source, other.source, ...onInputs(c, a, line), ...onInputs(c, b, m)],
    };
  }
  return undefined;
}

/** Bound pairs by the same per-circle allowance as for chords. */
function grouped(c: ClosureState) {
  const byCircle = new Map<string, Contact[]>();
  for (const { circle, line, source } of contacts(c)) {
    const previous = byCircle.get(circle) ?? [];
    if (previous.length >= MAX_CIRCLE_POINTS) continue;
    previous.push({ line, source });
    byCircle.set(circle, previous);
  }
  return byCircle;
}

export function* tangentBisectors(c: ClosureState, vars: AngleVars): Generator<Relation> {
  for (const [circle, known] of grouped(c)) {
    for (const [i, first] of known.entries()) {
      for (const other of known.slice(0, i)) {
        const row = bisector(c, vars, circle, first, other);
        if (row) yield row;
      }
    }
  }
}

/** ADR-0169. Use the completed original lattice for exactly one further
 * reflection. At an intersection of the image with a second known
 * tangent the line to the same center is again a bisector. */
export const REFLECTION_PAIRS = MAX_CIRCLE_POINTS * MAX_CIRCLE_POINTS;
export function* reflectedBisectors(
  c: ClosureState,
  vars: AngleVars,
  lattice: Lattice,
): Generator<Relation | undefined> {
  if (!c.reasons || c.tangents.size < 2) return;
  let work = 0;
  for (const [circle, known] of grouped(c)) {
    if (known.length < 2 || !c.centerOf.has(circle)) continue;
    for (const [line, marks] of c.lineSets) {
      if (marks.size < 2 || known.some((x) => x.line === line)) continue;
      let source: Witness | undefined;
      for (const first of known) {
        if (++work > REFLECTION_PAIRS) return;
        if (work % 16 === 0) yield undefined;
        for (const { v, inputs } of axes(c, vars, circle, first.line, line)) {
          if (!lattice.contains(v)) continue;
          const angle = vars.sources.combination(v, lattice);
          const key = 'tangent(C' + circle + '&L' + line + ')';
          source = best(
            source,
            step(key, 'Reflection in a bisector through the center', [
              first.source,
              ...inputs,
              angle,
            ]),
          );
        }
      }
      if (!source) continue;
      for (const other of known) {
        const row = bisector(c, vars, circle, { line, source }, other);
        if (row && !lattice.contains(row.v)) yield row;
      }
    }
  }
}

/** A congruence modulo 180° permits either bisector. Both preserve
 * unsigned perpendicular distances. No side or ray claim follows. */
export function reflectedContact(
  c: ClosureState,
  vars: AngleVars,
  lattice: Lattice,
  args: readonly TermArg[],
  goal: string,
) {
  const [x, y] = args;
  if (!x || !y || !('key' in x) || !('key' in y)) return undefined;
  const [l, w] = c.isLine(x.key) ? [x.key, y.key] : [y.key, x.key];
  if (!c.isLine(l) || !c.isCircle(w)) return undefined;
  const circle = c.circles.find(w),
    m = c.lines.find(l);
  let found: Witness | undefined;
  for (const other of contacts(c)) {
    if (other.circle !== circle) continue;
    for (const { v, inputs } of axes(c, vars, circle, other.line, m)) {
      const angle = vars.sources.combination(v, lattice);
      if (!angle) continue;
      found = best(
        found,
        step(goal, 'Reflection in a bisector through the center', [
          ...aliases(c, [l, w]),
          ...inputs,
          other.source,
          angle,
        ]),
      );
    }
  }
  return found;
}
