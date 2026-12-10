import { lexLine } from '@geomira/lang/lexer';
import { fromNumber } from '@geomira/num/rational';
import { EPS } from '@geomira/num/tolerance';
import { worldRect, type Size, type Vec2 } from '@geomira/scene/viewport';
import type { EditorState } from './state';
import { gridOf } from './create';
import { decimalText, roundTo } from './rounding';

type Shape = 'acute' | 'right' | 'isosceles';
interface TriangleRequest {
  names: [string, string, string];
  shape: Shape;
  comment: string;
}

export function triangleRequest(text: string): TriangleRequest | undefined {
  if (!/^[A-Z]/u.test(text)) return undefined;
  const { tokens, diagnostics } = lexLine(text, 1);
  const [a, b, c, word] = tokens;
  if (
    diagnostics.length ||
    tokens.length !== 4 ||
    a?.kind !== 'point' ||
    b?.kind !== 'point' ||
    c?.kind !== 'point'
  )
    return undefined;
  const shape = word?.value;
  if (!word?.spaceBefore || (shape !== 'acute' && shape !== 'right' && shape !== 'isosceles'))
    return undefined;
  return { names: [a.value, b.value, c.value], shape, comment: text.slice(word.endColumn - 1) };
}

/** Center new vertices near the visible figure, or around the other points if all are offscreen. */
function placement(state: EditorState, size: Size, height: number) {
  const rect = worldRect({ viewport: state.viewport, size }, 0);
  const points = [...state.values.values.values()].filter((p) => p.kind === 'point');
  const visible = points.filter(
    (p) => p.x >= rect.minX && p.x <= rect.maxX && p.y >= rect.minY && p.y <= rect.maxY,
  );
  const nearby = visible.length ? visible : points;
  const middle = (axis: 'x' | 'y', fallback: number) => {
    const sorted = nearby.map((p) => p[axis]).sort((a, b) => a - b);
    return sorted.length
      ? ((sorted[Math.floor((sorted.length - 1) / 2)] ?? fallback) +
          (sorted[Math.floor(sorted.length / 2)] ?? fallback)) /
          2
      : fallback;
  };
  const w = rect.maxX - rect.minX;
  const h = rect.maxY - rect.minY;
  const maxBase = Math.min(w * 0.68, (h * 0.62) / height);
  const x = middle('x', state.viewport.cx);
  const y = middle('y', state.viewport.cy);
  const distances = nearby.map((p) => Math.hypot(p.x - x, p.y - y)).sort((a, b) => a - b);
  const spread = distances[Math.floor(distances.length / 2)] ?? 0;
  const base = nearby.length
    ? Math.min(maxBase, spread > 0 ? spread * 2 : Math.min(4, maxBase / 2))
    : maxBase;
  const fit = (v: number, lo: number, hi: number, extent: number) => {
    if (!visible.length && points.length) return v;
    const inset = extent / 2 + Math.min(base / 10, (hi - lo) * 0.06);
    return Math.max(lo + inset, Math.min(hi - inset, v));
  };
  return {
    base,
    x: fit(x, rect.minX, rect.maxX, base),
    y: fit(y, rect.minY, rect.maxY, height * base) - (height * base) / 2,
  };
}

/** Map the template to one or two existing anchors by a direct similarity. */
function anchored(points: Vec2[], given: (Vec2 | undefined)[]): Vec2[] {
  const anchors = given.flatMap((p, i) => (p && points[i] ? [{ p, t: points[i] }] : []));
  const [a, b] = anchors;
  if (!a) return points;
  let re = 1,
    im = 0;
  if (b) {
    const dx = b.t.x - a.t.x,
      dy = b.t.y - a.t.y;
    const x = b.p.x - a.p.x,
      y = b.p.y - a.p.y;
    re = (x * dx + y * dy) / (dx * dx + dy * dy);
    im = (y * dx - x * dy) / (dx * dx + dy * dy);
  }
  return points.map((p) => ({
    x: a.p.x + re * (p.x - a.t.x) - im * (p.y - a.t.y),
    y: a.p.y + im * (p.x - a.t.x) + re * (p.y - a.t.y),
  }));
}

/** With any two vertices as anchors, the third stays on its exact defining locus when dragged. */
function glider(shape: Shape, i: number, [a, b, c]: TriangleRequest['names']): string {
  if (shape === 'right') {
    if (i === 0) return `on(diameter_circle(${b}, ${c}), 4, -3)`;
    if (i === 1) return `on(perp(${a}, line(${a}, ${c})), -3/4)`;
    return `on(perp(${a}, line(${a}, ${b})), 4/3)`;
  }
  if (i === 0) return `on(perp_bisector(${b}, ${c}), 7/10)`;
  if (i === 1) return `on(circle(${a}, ${c}), 7, -5)`;
  return `on(circle(${a}, ${b}), 7, 5)`;
}

export function triangleCommand(
  state: EditorState,
  request: TriangleRequest,
  size: Size,
): string[] | string {
  const { names, shape, comment } = request;
  if (new Set(names).size !== 3) return 'Name three different vertices.';
  const given: (Vec2 | undefined)[] = [];
  for (const name of names) {
    const obj = state.doc.objects.find((o) => o.name === name);
    const p = obj && state.values.values.get(obj.id);
    if (obj && p?.kind !== 'point') return `${name} must be a defined, finite point.`;
    if (p?.kind === 'point' && given.some((q) => q && q.x === p.x && q.y === p.y))
      return 'The existing vertices coincide.';
    given.push(p?.kind === 'point' ? p : undefined);
  }
  const [a, b, c] = given;
  if (a && b && c && shape !== 'acute') {
    const ab = Math.hypot(b.x - a.x, b.y - a.y),
      ac = Math.hypot(c.x - a.x, c.y - a.y);
    const cross = ((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x)) / (ab * ac);
    const cosine = ((b.x - a.x) * (c.x - a.x) + (b.y - a.y) * (c.y - a.y)) / (ab * ac);
    if (
      Math.abs(cross) <= EPS ||
      (shape === 'right' ? Math.abs(cosine) > EPS : Math.abs(ab - ac) > EPS * Math.max(ab, ac))
    )
      return `The existing triangle is not ${shape} at ${names[0]}.`;
  }
  const height = shape === 'right' ? 0.48 : shape === 'isosceles' ? 0.7 : 0.6;
  const apex = shape === 'right' ? -0.14 : shape === 'isosceles' ? 0 : -0.17;
  const { x, y, base } = placement(state, size, height);
  const points = anchored(
    [
      { x: x + apex * base, y: y + height * base },
      { x: x - base / 2, y },
      { x: x + base / 2, y },
    ],
    given,
  );
  const dependent = shape === 'acute' ? -1 : given.findIndex((p) => !p);
  const lines: string[] = [];
  const grid = gridOf(state);
  const coord = (n: number) => decimalText(roundTo(fromNumber(n), grid), grid);
  for (const [i, p] of points.entries()) {
    if (!given[i] && i !== dependent) {
      lines.push(`${names[i]} = (${coord(p.x)}, ${coord(p.y)})`);
    }
  }
  if (dependent >= 0) lines.push(`${names[dependent]} = ${glider(shape, dependent, names)}`);
  lines.push(`triangle ${names.join(' ')}${shape === 'acute' ? ' acute' : ''}${comment}`);
  return lines;
}
