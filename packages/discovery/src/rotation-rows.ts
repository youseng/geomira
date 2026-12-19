/**
 * A rotation through θ takes radius OA to OX. The chord AX is normal to the
 * radius at the middle of the arc, hence has direction d(OA) + θ/2 + 90°
 * modulo 180°. The antipodal case gives the diameter direction as well.
 * Use the actual angle of a rotation. The turn of a homothety is only
 * specified modulo 180° and cannot be halved in this way.
 */
import { mapSource } from './closure-reasons';
import { pointPairs } from './closure-maps';
import type { ClosureState } from './closure-view';
import { pointDir } from './angle-rules';
import type { Relation } from './angle-sources';
import { degrees, Row, type AngleVars } from './angles';
import type { Input } from './provenance';
import type { MapRecord } from './terms';

export function* rotationRows(c: ClosureState, vars: AngleVars, m: MapRecord): Generator<Relation> {
  const [o] = m.fixedPoints;
  const turn = degrees(m.turn);
  if (
    m.type !== 'similarity' ||
    !o ||
    m.factor ||
    !m.ratio ||
    m.ratio.num !== m.ratio.den ||
    turn === undefined ||
    turn % 2 !== 0 ||
    turn % 360 === 0
  )
    return;
  const theta = turn % 360;
  for (const [a, x] of pointPairs(c, m)) {
    const inputs: Input[] = [mapSource(c, m.key)];
    const oa = pointDir(c, o, a, inputs);
    const ox = pointDir(c, o, x, inputs);
    const ax = pointDir(c, a, x, inputs);
    if (!oa || !ox || !ax) continue;
    const row = (u: string, v: string, d: number): Relation => ({
      v: new Row(vars).add(v, 1).add(u, -1).equals(d),
      rule: 'Rotation of a radius and its chord',
      inputs,
    });
    yield row(oa, ox, theta);
    yield row(oa, ax, 90 + theta / 2);
    yield row(ox, ax, 90 - theta / 2);
  }
}
