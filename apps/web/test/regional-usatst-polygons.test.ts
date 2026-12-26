import { expect } from 'vitest';
import { check } from './regional-geometry';

type Geometry = Parameters<Parameters<typeof check>[1]>[0];
type Point = Readonly<{ x: number; y: number }>;

const minus = (a: Point, b: Point) => ({ x: a.x - b.x, y: a.y - b.y });
const cross = (a: Point, b: Point) => a.x * b.y - a.y * b.x;
const dot = (a: Point, b: Point) => a.x * b.x + a.y * b.y;
const size = (a: Point) => Math.hypot(a.x, a.y);
const times = (a: Point, b: Point) => ({ x: a.x * b.x - a.y * b.y, y: a.x * b.y + a.y * b.x });
const over = (a: Point, b: Point) => ({ x: dot(a, b) / dot(b, b), y: cross(b, a) / dot(b, b) });
const angle = (a: Point, b: Point) => Math.atan2(Math.abs(cross(a, b)), dot(a, b));

function vertex(points: readonly Point[], i: number) {
  const point = points[(i + points.length) % points.length];
  if (!point) throw new Error('Missing vertex ' + String(i));
  return point;
}

check('usatst-2020-p6', (d) => {
  const name = (k: number) => 'P_' + String(((k + 99) % 100) + 1);
  for (let i = 1; i <= 100; i++) {
    const q = 'Q_' + String(i);
    d.onCircle('w', name(i));
    d.ordered(name(i - 2), q, name(i + 1));
    d.ordered(name(i - 1), q, name(i + 2));
    d.perpendicular('P', name(i), name(i - 1), name(i + 1));
    d.equidistant('J', 'Q_51', q);
  }
});

function outline(d: Geometry, prefix: string) {
  const parts: Point[][] = [];
  for (let i = 1; i <= 75; i++) {
    const obj = d.figure.doc.objects.find((o) => o.name === prefix + '_' + String(i));
    const polygon = obj && d.figure.evaluation.values.get(obj.id);
    if (polygon?.kind !== 'polygon') throw new Error('Missing section ' + String(i));
    expect(polygon.pts).toHaveLength(54);
    parts.push(polygon.pts.slice(0, 28));
  }
  const result = parts.flatMap((part) => part.slice(0, 27));
  expect(result).toHaveLength(2025);
  for (const [i, part] of parts.entries())
    expect(size(minus(vertex(part, 27), vertex(result, (i + 1) * 27)))).toBeLessThan(1e-8);
  return result;
}

function checkAngles(a: Point[], p: Point, q: Point) {
  let turn = Infinity,
    margin = Infinity,
    error = 0;
  for (const [i, x] of a.entries()) {
    const prev = minus(vertex(a, i - 1), x),
      next = minus(vertex(a, i + 1), x);
    const xp = minus(p, x),
      xq = minus(q, x);
    turn = Math.min(turn, cross(next, prev));
    margin = Math.min(margin, cross(next, xp), cross(next, xq));
    error = Math.max(error, Math.abs(angle(prev, xp) - angle(xq, next)));
  }
  expect(turn).toBeGreaterThan(0);
  expect(margin).toBeGreaterThan(0);
  expect(error).toBeLessThan(1e-8);
}

function circumcenterAtOrigin(x: Point, y: Point) {
  const a = dot(x, x),
    b = dot(y, y),
    den = 2 * cross(x, y);
  return { x: (a * y.y - b * x.y) / den, y: (b * x.x - a * y.x) / den };
}

// With the focus as origin, consecutive centers u and v project to half
// their shared input z on its ray. The next center is the complex product
// uv/z. Thus each round shifts the ratios by one position.
function finalRow(a: Point[], row: Point[], focus: Point, center: Point) {
  const z = a.map((x) => minus(x, focus));
  const ratios = z.map((x, i) => over(circumcenterAtOrigin(x, vertex(z, i + 1)), x));
  const total = ratios.reduce(times, { x: 1, y: 0 });
  let error = 0,
    hi = 0,
    lo = Infinity;
  for (const [i, x] of row.entries()) {
    const r = size(minus(x, center));
    hi = Math.max(hi, r);
    lo = Math.min(lo, r);
    const expected = times(vertex(z, i), over(total, vertex(ratios, i - 1)));
    error = Math.max(error, size(minus(expected, minus(x, focus))));
  }
  expect(lo).toBeGreaterThan(0);
  expect(hi - lo).toBeLessThan(1e-8);
  expect(error).toBeLessThan(1e-8);
}

check('usatst-2025-p3', (d) => {
  const a = outline(d, 'a'),
    p = d.point('P'),
    q = d.point('Q');
  expect(d.length('P', 'Q')).toBeGreaterThan(0);
  checkAngles(a, p, q);
  finalRow(a, outline(d, 'b'), p, d.point('O_P'));
  finalRow(a, outline(d, 'c'), q, d.point('O_Q'));
  expect(d.length('O_P', 'O_Q')).toBeGreaterThan(1e-7);
  expect(d.segmentDistance('O_P', 'P', 'Q')).toBeGreaterThan(1e-7);
  d.parallel('O_P', 'O_Q', 'P', 'Q');
});
