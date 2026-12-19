/** Check every returned path against an independent integer replay of the source rows. */
import { expect, it } from 'vitest';
import { createRng } from '@geomira/num/rng';
import { CirclePaths } from '../src/circle-paths';
import { DirectionPaths } from '../src/direction-paths';
import { CONST, type Vector } from '../src/lattice';

function replay(weights: Vector, rows: Vector[], target: Vector) {
  const result = new Map<number, bigint>();
  for (const [i, k] of weights) {
    const row = rows[i];
    if (!row) throw new Error('unknown source');
    for (const [j, n] of row) result.set(j, (result.get(j) ?? 0n) + BigInt(k) * BigInt(n));
  }
  for (const [j, n] of target) result.set(j, (result.get(j) ?? 0n) - BigInt(n));
  for (const [j, n] of result) expect(j === CONST ? n % 180n : n).toBe(0n);
}

it('cancels four chord directions even after independent reversals and rotations', () => {
  const rng = createRng(9997);
  for (let t = 0; t < 150; t++) {
    const paths = new DirectionPaths(),
      circle = new CirclePaths(paths);
    const target: Vector = new Map(),
      rows: Vector[] = [];
    let c = 0;
    for (let i = 0; i < 4; i++) {
      const sign = i % 2 === 0 ? 1 : -1;
      const orientation = rng.nextInt(2) === 0 ? 1 : -1;
      const shift = rng.nextInt(400) - 200;
      const row: Vector = new Map([
        [i, 1],
        [100 + i, -1],
        [100 + ((i + 1) % 4), -1],
        [CONST, -90],
      ]);
      const arm: Vector = new Map([
        [i + 10, orientation],
        [i, -orientation],
        [CONST, shift],
      ]);
      circle.add(rows.length, row, 'one', i);
      rows.push(row);
      paths.add(rows.length, arm);
      rows.push(arm);
      c += sign * orientation * shift;
      target.set(i + 10, sign);
    }
    target.set(CONST, c + 720);
    const matches = circle.weights(target);
    expect(matches.length).toBeGreaterThan(0);
    for (const w of matches) replay(w, rows, target);
    target.set(CONST, c + 90);
    expect(circle.weights(target)).toEqual([]);
  }
});

function radiusPair(a: number, b: number, constant: number) {
  const s = new CirclePaths(new DirectionPaths());
  s.add(
    0,
    new Map([
      [1, 1],
      [a, -2],
      [CONST, 0],
    ]),
    'one',
    1,
  );
  s.add(
    1,
    new Map([
      [2, 1],
      [b, -2],
      [CONST, constant],
    ]),
    'one',
    2,
  );
  return s;
}

it('keeps every half-angle and the signed multiplicity of tangents and radii', () => {
  const target = new Map([
    [1, 2],
    [2, -2],
    [CONST, 180],
  ]);
  expect(radiusPair(8, 8, 90).weights(target)).toEqual([
    new Map([
      [0, 2],
      [1, -2],
    ]),
  ]);
  expect(radiusPair(8, 9, 90).weights(target)).toEqual([]);
  expect(radiusPair(8, 8, 45).weights(target)).toEqual([]);
  expect(
    radiusPair(8, 8, 90).weights(
      new Map([
        [1, 1],
        [2, -1],
      ]),
    ),
  ).toEqual([]);
});

it('requires a unit direction, one circle, known paths, and integer inputs', () => {
  const target = new Map([
    [1, 1],
    [2, -1],
  ]);
  const s = new CirclePaths(new DirectionPaths());
  s.add(
    0,
    new Map([
      [1, 1],
      [3, -2],
    ]),
    'one',
    1,
  );
  s.add(
    1,
    new Map([
      [2, 1],
      [3, -2],
    ]),
    'two',
    2,
  );
  s.add(
    2,
    new Map([
      [2, 2],
      [3, -2],
    ]),
    'one',
    2,
  );
  expect(s.weights(target)).toEqual([]);
  s.add(
    3,
    new Map([
      [2, 1],
      [3, -2],
      [CONST, Number.MAX_SAFE_INTEGER + 1],
    ]),
    'one',
    2,
  );
  expect(s.weights(new Map([...target, [CONST, -(Number.MAX_SAFE_INTEGER + 1)]]))).toEqual([]);
  expect(
    s.weights(
      new Map([
        [1, 1],
        [4, -1],
      ]),
    ),
  ).toEqual([]);
  expect(s.weights(new Map([[CONST, 180]]))).toEqual([]);
});

it('rejects fractional and non-unit direction weights', () => {
  const same = radiusPair(3, 3, 0);
  expect(
    same.weights(
      new Map([
        [1, 0.5],
        [2, -0.5],
      ]),
    ),
  ).toEqual([]);
  expect(
    same.weights(
      new Map([
        [1, 3],
        [2, -3],
      ]),
    ),
  ).toEqual([]);
});
