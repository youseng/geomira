/** Congruences of known perpendiculars, circle chords, radii, tangents and constructions. */
import { AngleVars, MAX_CIRCLE_POINTS, Row, factRows } from './angles';
import { tangentBisectors } from './tangent-bisector';
import { diameterRows } from './angle-diameter';
import { constructionRows, pointDir } from './angle-rules';
import type { Relation } from './angle-sources';
import { centerKey, directionInputs, onKey, perpKey } from './closure-reasons';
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
  for (const [circle, set] of c.circleSets) {
    const pts = [...set].slice(0, MAX_CIRCLE_POINTS);
    const t = (p: string) => `t:${circle}:${p}`;
    const on = (p: string) => c.reasons?.get(onKey(p, circle));
    for (let i = 0; i < pts.length; i++)
      for (let j = i + 1; j < pts.length; j++) {
        const [p, q] = [pts[i] ?? '', pts[j] ?? ''];
        const inputs: Input[] = [on(p), on(q)];
        const d = pointDir(c, p, q, inputs);
        if (d !== undefined)
          yield {
            v: new Row(vars).add(d, 1).add(t(p), -1).add(t(q), -1).equals(90),
            rule: 'Chord direction',
            arc: { circle, direction: vars.col(d) },
            inputs,
          };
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
  for (const x of c.terms.instances) {
    if (x.claim !== 'angle_eq' || x.origin !== 'condition_path') continue;
    const inputs: Input[] = [c.reasons?.instance(x)];
    for (const v of factRows(c, vars, x.claim, instanceArgs(x), inputs) ?? [])
      yield { v, rule: 'Stated angle condition', inputs };
  }
  for (const r of constructionRows(c)) {
    const row = new Row(vars);
    for (const [name, k] of r.terms) row.add(name, k);
    yield { v: row.equals(r.value), rule: r.rule, inputs: r.inputs };
  }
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
