/** Congruences of known perpendiculars, circle chords, radii, tangents and constructions. */
import { AngleVars, MAX_CIRCLE_POINTS, Row, factRows } from './angles';
import { statedRight, STATED_RIGHT, STATED_ANGLE } from './right-condition';
import type { Instance } from './closure-data';
import { tangentBisectors } from './tangent-bisector';
import { antipodalArc, diameterRows } from './angle-diameter';
import { constructionRows, pointDir } from './angle-rules';
import type { Relation } from './angle-sources';
import { centerKey, directionInputs, onInputs, onKey, perpKey } from './closure-reasons';
import type { ClosureState } from './closure-view';
import { instanceArgs, type Input } from './provenance';

export function* closureRows(c: ClosureState, vars: AngleVars): Generator<Relation, void, unknown> {
  for (const [p, qs] of c.perps)
    for (const q of qs)
      if (p < q)
        yield {
          v: new Row(vars).add(`P:${p}`, 1).add(`P:${q}`, -1).equals(90),
          rule: 'Perpendicular directions',
          inputs: [c.reasons?.get(perpKey(p, q))],
        };
  const normals = new ChordNormals();
  for (const [circle, set] of c.circleSets) {
    const pts = [...set].slice(0, MAX_CIRCLE_POINTS);
    const t = (p: string) => `t:${circle}:${p}`;
    const on = (p: string) => c.reasons?.get(onKey(p, circle));
    for (let i = 0; i < pts.length; i++)
      for (let j = i + 1; j < pts.length; j++) {
        const [p, q] = [pts[i] ?? '', pts[j] ?? ''];
        const inputs: Input[] = [on(p), on(q)];
        const d = pointDir(c, p, q, inputs);
        if (d === undefined) continue;
        yield {
          v: new Row(vars).add(d, 1).add(t(p), -1).add(t(q), -1).equals(90),
          rule: 'Chord direction',
          arc: { circle, direction: vars.col(d) },
          inputs,
        };
        yield* normals.add(c, vars, circle, p, q, d, inputs);
        const arc = antipodalArc(c, vars, circle, pts, p, q, t);
        if (arc) yield arc;
      }
    const o = c.centerOf.get(circle);
    if (o !== undefined)
      for (const p of pts) {
        const inputs: Input[] = [on(p), c.reasons?.get(centerKey(o, circle))];
        const d = pointDir(c, o, p, inputs);
        if (d !== undefined)
          yield {
            v: new Row(vars).add(d, 1).add(t(p), -2).equals(0),
            rule: 'Radius direction',
            arc: { circle, direction: vars.col(d) },
            inputs,
          };
      }
    yield* tangentRows(c, vars, circle, pts, t);
  }
  yield* diameterRows(c, vars);
  yield* tangentBisectors(c, vars);
  yield* conditionRows(c, vars);
  for (const r of constructionRows(c)) {
    const row = new Row(vars);
    for (const [name, k] of r.terms) row.add(name, k);
    yield { v: row.equals(r.value), rule: r.rule, inputs: r.inputs };
  }
}

function* conditionRows(c: ClosureState, vars: AngleVars): Generator<Relation, void, unknown> {
  for (const x of c.terms.instances) {
    if (x.origin !== 'condition_path') continue;
    if (x.claim === 'angle_sum') {
      const row = statedRightAngle(c, vars, x);
      if (row) yield row;
    }
    if (x.claim !== 'angle_eq') continue;
    const inputs: Input[] = [c.reasons?.instance(x)];
    for (const v of factRows(c, vars, x.claim, instanceArgs(x), inputs) ?? [])
      yield { v, rule: STATED_ANGLE, inputs };
  }
}

function statedRightAngle(c: ClosureState, vars: AngleVars, x: Instance): Relation | undefined {
  const angle = statedRight(x);
  if (!angle) return undefined;
  const { a, p, b } = angle;
  const inputs: Input[] = [c.reasons?.instance(x)];
  const l = pointDir(c, p, a, inputs),
    r = pointDir(c, p, b, inputs);
  if (!l || !r || l === r) return undefined;
  return {
    v: new Row(vars).add(l, 1).add(r, -1).equals(90),
    rule: STATED_RIGHT,
    inputs,
  };
}

/** The tangent at P to a circle class has direction 2·t_P + 90°. */
function* tangentRows(
  c: ClosureState,
  vars: AngleVars,
  circle: string,
  pts: readonly string[],
  t: (p: string) => string,
): Generator<Relation, void, unknown> {
  for (const pair of c.tangents) {
    const args = pair.split('&');
    const line = args.find((k) => k.startsWith('L'))?.slice(1);
    const circ = args.find((k) => k.startsWith('C'))?.slice(1);
    if (line === undefined || circ !== circle) continue;
    const on = c.lineSets.get(line);
    const touch = pts.find((p) => on?.has(p) === true);
    if (touch !== undefined)
      yield {
        v: new Row(vars)
          .add(`P:${c.parallelClass(line)}`, 1)
          .add(t(touch), -2)
          .equals(90),
        rule: 'Tangent direction',
        arc: { circle, direction: vars.col(`P:${c.parallelClass(line)}`) },
        inputs: [
          c.reasons?.get(`tangent(${pair})`),
          c.reasons?.get(onKey(touch, line)),
          c.reasons?.get(onKey(touch, circle)),
          ...directionInputs(c, line),
        ],
      };
  }
}

/** ADR-0205. The same pair of distinct marks on two circles
 * determines a common chord. Both centers lie on its normal bisector.
 * Index only the already bounded pairs emitted as chord directions. */
class ChordNormals {
  private readonly seen = new Map<string, { o: string; inputs: Input[] }>();
  *add(
    c: ClosureState,
    vars: AngleVars,
    circle: string,
    p: string,
    q: string,
    d: string,
    marks: Input[],
  ): Generator<Relation, void, unknown> {
    const chord = c.segment(p, q);
    const o = c.centerOf.get(circle);
    if (!o || !c.at(o)) return;
    const inputs = [...marks, c.reasons?.get(centerKey(o, circle))];
    const first = this.seen.get(chord);
    if (!first) {
      this.seen.set(chord, { o, inputs });
      return;
    }
    const n = pointDir(c, first.o, o, inputs);
    if (!n || n === d) return;
    yield {
      v: new Row(vars).add(n, 1).add(d, -1).equals(90),
      rule: 'Line of centers normal to a common chord',
      inputs: [...first.inputs, ...inputs],
    };

    const line = c.lineThrough(first.o, o);
    if (!line) return;
    const marksOnAxis = c.lineSets.get(line);
    if (!marksOnAxis || marksOnAxis.size < 3) return;
    let seen = 0;
    for (const x of marksOnAxis) {
      if (++seen > MAX_CIRCLE_POINTS) break;
      if (x === first.o || x === o) continue;
      // ADR-0261. Reflection in the line of the distinct centers
      // interchanges p and q and fixes every established axis point.
      const parts = [...first.inputs, ...inputs, ...onInputs(c, x, line)];
      const a = pointDir(c, x, p, parts),
        b = pointDir(c, x, q, parts);
      if (!a || !b || a === b) continue;
      yield {
        v: new Row(vars).add(a, 1).add(b, 1).add(d, -2).equals(0),
        rule: 'Reflection in the line of centers',
        inputs: parts,
      };
    }
  }
}
