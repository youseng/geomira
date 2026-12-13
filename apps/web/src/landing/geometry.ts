/** Coordinates in the About page's SVG view boxes, with y increasing down the page. */
export type Point = readonly [number, number];

export const center: Point = [300, 245];
export function onCircle(degrees: number): Point {
  const t = (degrees * Math.PI) / 180;
  return [center[0] + 190 * Math.cos(t), center[1] - 190 * Math.sin(t)];
}
export const vertices = [onCircle(109), onCircle(220), onCircle(320)] as const;
export const [a, b, c] = vertices;
// Relative to the circumcenter O, H = A + B + C, since (B + C) is perpendicular to BC.
export const h: Point = [a[0] + b[0] + c[0] - 2 * center[0], a[1] + b[1] + c[1] - 2 * center[1]];

export function distance(p: Point, q: Point): number {
  return Math.hypot(q[0] - p[0], q[1] - p[1]);
}

export function towards(p: Point, q: Point, length: number): Point {
  const t = length / (distance(p, q) || 1);
  return [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])];
}

/** Orthogonal projection onto a fixed, nonzero side, including its extensions. */
export function foot(p: Point, u: Point, v: Point): Point {
  const x = v[0] - u[0];
  const y = v[1] - u[1];
  const t = ((p[0] - u[0]) * x + (p[1] - u[1]) * y) / (x * x + y * y);
  return [u[0] + t * x, u[1] + t * y];
}

export function simson(angle: number) {
  const p = onCircle(angle);
  const d = foot(p, b, c);
  const e = foot(p, c, a);
  const f = foot(p, a, b);
  // When P reaches a vertex two feet coincide. Use the longer baseline.
  const end = distance(d, e) > distance(d, f) ? e : f;
  return { p, d, e, f, end };
}

export function path(...points: Point[]): string {
  return 'M' + points.map((p) => p.join(',')).join('L');
}

export function simsonLine({ d, end }: ReturnType<typeof simson>): string {
  return path(towards(d, end, -650), towards(d, end, 650));
}

/** Omit a right-angle marker if the corresponding leg would be shorter than the mark. */
export function square(p: Point, base: Point, u: Point, v: Point): string {
  if (distance(p, base) < 15) return '';
  const side = distance(base, u) > distance(base, v) ? u : v;
  const x = towards(base, side, 11);
  const y = towards(base, p, 11);
  return path(x, [x[0] + y[0] - base[0], x[1] + y[1] - base[1]], y);
}
