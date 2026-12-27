import { call, index, number, one } from './command-args';
import type { Context, Definition, GgbCommand } from './types';

interface Polygon {
  /** GeoGebra labels, including any generated vertices in boundary order. */
  readonly points: readonly string[];
  readonly regular: boolean;
}

function polygon(cmd: GgbCommand, ctx: Context): Polygon | undefined {
  if (cmd.name !== 'Polygon' || cmd.inputs.length < 3) return undefined;
  if (cmd.inputs.every((key) => ctx.type(key) === 'point')) {
    return { points: cmd.inputs, regular: false };
  }
  const [a, b, size] = cmd.inputs;
  if (
    !a ||
    !b ||
    !size ||
    cmd.inputs.length !== 3 ||
    ctx.type(a) !== 'point' ||
    ctx.type(b) !== 'point'
  )
    return undefined;
  const n = index(size);
  // Polygon(A, B, n) creates a polygon, n sides, then n-2 further vertices.
  // A changing n cannot be represented by a fixed list of named objects.
  if (!n || n < 3 || cmd.outputs.length !== 2 * n - 1) return undefined;
  const more = cmd.outputs.slice(n + 1);
  return more.every(Boolean) ? { points: [a, b, ...more], regular: true } : undefined;
}

function boundary(ctx: Context, poly: Polygon): string[] {
  return poly.points.map((key) => ctx.name(key));
}

function create(cmd: GgbCommand, ctx: Context): readonly Definition[] {
  const shape = polygon(cmd, ctx);
  if (!shape) return [];
  const points = boundary(ctx, shape);
  const n = points.length;
  if (!shape.regular && cmd.outputs.length > n + 1) return [];
  const defs: Definition[] = [];
  if (shape.regular) {
    // Turn each reversed side through the clockwise interior angle.
    const turn = `360 / ${String(n)} - 180`;
    for (let i = 2; i < n; ++i) {
      const label = shape.points[i];
      const a = points[i - 2];
      const b = points[i - 1];
      if (!label || !a || !b) return [];
      defs.push({ label, formula: call('rotate', a, b, turn) });
    }
  }
  const [face] = cmd.outputs;
  if (face) defs.push({ label: face, formula: call('polygon', ...points) });
  points.forEach((a, i) => {
    const label = cmd.outputs[i + 1];
    const b = points[(i + 1) % n];
    if (label && b) defs.push({ label, formula: call('segment', a, b) });
  });
  return defs;
}

function weighted(anchor: string, points: readonly string[], weights: readonly string[]): string {
  // Sum unnormalised vectors first. Negative and zero weights are valid and no
  // pair of weights is required to have nonzero sum.
  const terms = weights.map((w) => `(${w})`);
  let sum = anchor;
  points.forEach((p, i) => {
    const w = terms[i];
    if (w && p !== anchor) sum = call('translate', sum, anchor, call('divide', anchor, p, w));
  });
  return call('divide', anchor, sum, `1 / (${terms.join(' + ')})`);
}

/** Signed triangle fan, also valid on concave polygons.
 * 4 area(ABC) = AB² + AC² - |rot90_A(B) - C|². Bound expression depth. */
function fan(points: readonly string[]) {
  const [a] = points;
  if (!a || points.length > 32) return undefined;
  const square = (x: string, y: string) => `dist(${x}, ${y}) * dist(${x}, ${y})`;
  const centers: string[] = [];
  const weights: string[] = [];
  for (let i = 2; i < points.length; ++i) {
    const p = points[i - 1];
    const q = points[i];
    if (!p || !q) return undefined;
    centers.push(call('centroid', a, p, q));
    weights.push(`${square(a, p)} + ${square(a, q)} - ${square(call('rotate', p, a, '90'), q)}`);
  }
  return { centers, weights };
}

export function orientation(points: readonly string[], polygon: string): string | undefined {
  const terms = fan(points);
  return terms ? `((${terms.weights.join(' + ')}) / (4 * area(${polygon})))` : undefined;
}

function centroid(points: readonly string[], regular: boolean): string | undefined {
  const [a, b, c] = points;
  if (!a || !b || !c) return undefined;
  if (points.length === 3) return call('centroid', a, b, c);
  if (regular) return call('circumcenter', a, b, c);
  const terms = fan(points);
  return terms ? weighted(a, terms.centers, terms.weights) : undefined;
}

function vertex(cmd: GgbCommand, points: readonly string[]): readonly Definition[] {
  const id = cmd.inputs[1];
  if (id !== undefined) {
    const i = index(id);
    const point = i ? points[i - 1] : undefined;
    return point && cmd.inputs.length === 2 ? one(cmd, point) : [];
  }
  if (cmd.outputs.length !== points.length) return [];
  return cmd.outputs.flatMap((label, i) => {
    const formula = points[i];
    return label && formula ? [{ label, formula }] : [];
  });
}

export function vertices(ctx: Context, label: string): readonly string[] | undefined {
  // Require the original polygon to have imported, even when we can write
  // the result entirely in terms of its named vertices.
  ctx.name(label);
  const source = ctx.producer(label);
  const poly = source ? polygon(source, ctx) : undefined;
  return poly ? boundary(ctx, poly) : undefined;
}

function list(raw: string): string[] {
  return raw.startsWith('{') && raw.endsWith('}')
    ? raw
        .slice(1, -1)
        .split(',', 33)
        .map((s) => s.trim())
    : [];
}

function barycenter(cmd: GgbCommand, ctx: Context): readonly Definition[] {
  const [a, b] = cmd.inputs;
  if (!a || !b || cmd.inputs.length !== 2) return [];
  const keys = list(a);
  const weights = list(b);
  if (
    !keys.length ||
    keys.length > 32 ||
    keys.length !== weights.length ||
    !keys.every((s) => ctx.type(s) === 'point')
  )
    return [];
  return one(
    cmd,
    weighted(
      ctx.name(keys[0] ?? ''),
      keys.map((s) => ctx.name(s)),
      weights.map((s) => number(ctx, s)),
    ),
  );
}

function trilinear(cmd: GgbCommand, ctx: Context): readonly Definition[] {
  if (cmd.inputs.length !== 6 || !cmd.inputs.slice(0, 3).every((s) => ctx.type(s) === 'point'))
    return [];
  const [a, b, c] = cmd.inputs.slice(0, 3).map((s) => ctx.name(s));
  const [u, v, w] = cmd.inputs.slice(3).map((s) => number(ctx, s));
  if (!a || !b || !c || !u || !v || !w) return [];
  return one(
    cmd,
    weighted(
      a,
      [a, b, c],
      [`dist(${b}, ${c}) * (${u})`, `dist(${c}, ${a}) * (${v})`, `dist(${a}, ${b}) * (${w})`],
    ),
  );
}

export function polygonCommand(cmd: GgbCommand, ctx: Context): readonly Definition[] {
  if (cmd.name === 'Polygon') return create(cmd, ctx);
  if (cmd.name === 'Barycenter') return barycenter(cmd, ctx);
  if (cmd.name === 'Trilinear') return trilinear(cmd, ctx);
  const [key] = cmd.inputs;
  if (!key || ctx.type(key) !== 'polygon') return [];
  ctx.name(key);
  const source = ctx.producer(key);
  const poly = source ? polygon(source, ctx) : undefined;
  if (!poly) return [];
  const points = boundary(ctx, poly);
  if (cmd.name === 'Vertex') return vertex(cmd, points);
  if (cmd.inputs.length !== 1) return [];
  if (cmd.name === 'Centroid') {
    const g = centroid(points, poly.regular);
    return g ? one(cmd, g) : [];
  }
  if (cmd.name !== 'Perimeter') return [];
  const sides = points.map((a, i) => call('dist', a, points[(i + 1) % points.length] ?? ''));
  return one(cmd, sides.join(' + '));
}
