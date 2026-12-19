/** Congruences from maps. Every direction substitution carries its incidence witnesses. */
import { rotationRows } from './rotation-rows';
import { lineDir, pointDir } from './angle-rules';
import { AngleVars, degrees, Row } from './angles';
import type { ClosureState } from './closure-view';
import { imagesOf, pointPairs } from './closure-maps';
import { mapSource } from './closure-reasons';
import type { Relation } from './angle-sources';
import type { Input } from './provenance';
import type { MapRecord } from './terms';

/** Congruences from the maps of one figure at most (pairs of image pairs grow quadratically). */
export const MAX_MAP_ROWS = 2000;

/** A translation by AB has XX* parallel to AB for every finite image pair.
 * Its declared shift distinguishes it from the half-turn (ADR-0128). */
function* displacementRows(c: ClosureState, vars: AngleVars, m: MapRecord): Generator<Relation> {
  const shift = m.sends[0];
  if (!shift) return;
  for (const [x, y] of pointPairs(c, m)) {
    const inputs: Input[] = [mapSource(c, m.key)];
    const d = pointDir(c, shift[0], shift[1], inputs),
      e = pointDir(c, x, y, inputs);
    if (d === undefined || e === undefined || d === e) continue;
    yield {
      v: new Row(vars).add(d, 1).add(e, -1).equals(0),
      rule: 'Direction of a translation vector',
      inputs,
    };
  }
}

/** Every direction turns by φ, after reversal for an anti-similarity. */
function* similarityRows(c: ClosureState, vars: AngleVars, m: MapRecord): Generator<Relation> {
  const s = m.type === 'similarity' ? 1 : -1;
  const phi = `phi:${m.key}`;
  const source = mapSource(c, m.key);
  const turn = degrees(m.turn);
  if (s === 1 && turn !== undefined)
    yield { v: new Row(vars).add(phi, 1).equals(turn), rule: 'Rotation angle', inputs: [source] };
  yield* rotationRows(c, vars, m);
  if (m.translation) yield* displacementRows(c, vars, m);
  const pairs = pointPairs(c, m);
  for (let i = 0; i < pairs.length; i++)
    for (let j = i + 1; j < pairs.length; j++) {
      const [[x, xi], [y, yi]] = [pairs[i] ?? ['', ''], pairs[j] ?? ['', '']];
      const inputs: Input[] = [source];
      const [d, di] = [pointDir(c, x, y, inputs), pointDir(c, xi, yi, inputs)];
      if (d !== undefined && di !== undefined)
        yield {
          v: new Row(vars).add(di, 1).add(d, -s).add(phi, -1).equals(0),
          rule: 'Similarity of segments',
          inputs,
        };
    }
  for (const x of imagesOf(c, m)) {
    const inputs: Input[] = [source];
    const [d, di] = [lineDir(c, x.pre, inputs), lineDir(c, x.img, inputs)];
    if (d !== undefined && di !== undefined)
      yield {
        v: new Row(vars).add(di, 1).add(d, -s).add(phi, -1).equals(0),
        rule: 'Similarity of lines',
        inputs,
      };
  }
  yield* fixedRows(c, vars, m);
  if (m.type === 'similarity') yield* consecutiveRows(c, vars, m);
}

/**
 * S(z) = k·z+b carries X to Y and Y to Z. Relative to XY the vectors YZ and XZ have
 * multipliers k and 1+k, so the angle at Z depends only on S (and similarly at Y).
 * Include declared images even when an image object for them was never constructed.
 */
function* consecutiveRows(c: ClosureState, vars: AngleVars, m: MapRecord): Generator<Relation> {
  const edges = new Map<string, readonly [string, string]>();
  for (const pair of [...m.sends, ...pointPairs(c, m)]) {
    const pre = c.points.find(pair[0]);
    if (!edges.has(pre)) edges.set(pre, pair);
  }
  for (const [x, y] of edges.values()) {
    const next = edges.get(c.points.find(y));
    if (next === undefined) continue;
    const [alias, z] = next;
    const inputs: Input[] = [mapSource(c, m.key), c.points.why(y, alias)];
    const xy = pointDir(c, x, y, inputs);
    const yz = pointDir(c, y, z, inputs);
    const xz = pointDir(c, x, z, inputs);
    if (xy === undefined || yz === undefined || xz === undefined) continue;
    const rule = 'Consecutive images under a direct similarity';
    for (const [arm, turn] of [
      [xy, 'phi'],
      [xz, 'psi'],
    ] as const)
      yield {
        v: new Row(vars).add(yz, 1).add(arm, -1).add(`${turn}:${m.key}`, -1).equals(0),
        rule,
        inputs,
      };
  }
}

/** Triangles P X X* about a fixed point of a direct similarity. Reflected chords are normal to the axis. */
function* fixedRows(c: ClosureState, vars: AngleVars, m: MapRecord): Generator<Relation> {
  const pairs = pointPairs(c, m);
  const [p] = m.fixedPoints;
  const source = mapSource(c, m.key);
  if (m.type === 'similarity' && p !== undefined)
    for (const [x, xi] of pairs) {
      const inputs: Input[] = [source];
      const [a, b] = [pointDir(c, x, xi, inputs), pointDir(c, p, x, inputs)];
      if (a !== undefined && b !== undefined && !c.points.same(x, p))
        yield {
          v: new Row(vars).add(a, 1).add(b, -1).add(`alpha:${m.key}`, -1).equals(0),
          rule: 'Similar triangles about the fixed point',
          inputs,
        };
    }
  const basis: Input[] = [source];
  const axis = m.fixedCurve === undefined ? undefined : lineDir(c, m.fixedCurve, basis);
  if (m.type === 'anti-similarity' && axis !== undefined) {
    yield {
      v: new Row(vars).add(`phi:${m.key}`, 1).add(axis, -2).equals(0),
      rule: 'Reflection axis',
      inputs: basis,
    };
    for (const [x, xi] of pairs) {
      const inputs = [...basis];
      const d = pointDir(c, x, xi, inputs);
      if (d !== undefined)
        yield {
          v: new Row(vars).add(d, 1).add(axis, -1).equals(90),
          rule: 'Reflected points',
          inputs,
        };
    }
  }
}

/** An inversion with centre O gives ∡OXY = ∡X*Y*O. */
function* inversionRows(c: ClosureState, vars: AngleVars, m: MapRecord): Generator<Relation> {
  const o = m.center;
  if (o === undefined) return;
  const pairs = pointPairs(c, m).filter(([x, xi]) => c.apart(x, o) && c.apart(xi, o));
  for (let i = 0; i < pairs.length; i++)
    for (let j = i + 1; j < pairs.length; j++) {
      const [[x, xi], [y, yi]] = [pairs[i] ?? ['', ''], pairs[j] ?? ['', '']];
      const inputs: Input[] = [mapSource(c, m.key)];
      const ds = [
        pointDir(c, xi, yi, inputs),
        pointDir(c, x, y, inputs),
        pointDir(c, o, x, inputs),
        pointDir(c, o, y, inputs),
      ];
      const [a, b, d1, d2] = ds;
      if (a === undefined || b === undefined || d1 === undefined || d2 === undefined) continue;
      yield {
        v: new Row(vars).add(a, 1).add(b, 1).add(d1, -1).add(d2, -1).equals(0),
        rule: 'Angles under inversion',
        inputs,
      };
    }
}

/** Stop producing map equations as soon as the cap is reached. */
export function* mapRows(c: ClosureState, vars: AngleVars): Generator<Relation> {
  let count = 0;
  for (const m of c.terms.maps.values()) {
    const rows =
      m.type === 'inversion'
        ? inversionRows(c, vars, m)
        : m.type === 'similarity' || m.type === 'anti-similarity'
          ? similarityRows(c, vars, m)
          : [];
    for (const row of rows) {
      yield row;
      if (++count === MAX_MAP_ROWS) return;
    }
  }
}
