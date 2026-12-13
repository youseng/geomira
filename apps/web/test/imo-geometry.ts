/** Check the stored diagram by its coordinates, independently of tool or claim definitions. */
import { expect } from 'vitest';
import type { Vec } from '@geomira/kernel/value';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { IMO_EXAMPLES } from '../src/examples';
import { figureOf, type Figure } from '../src/figure';
import { registry } from './helpers';

type Point = Vec<number>;
const sub = (a: Point, b: Point) => ({ x: a.x - b.x, y: a.y - b.y });
const cross = (a: Point, b: Point) => a.x * b.y - a.y * b.x;
const dot = (a: Point, b: Point) => a.x * b.x + a.y * b.y;
const size = (a: Point) => Math.hypot(a.x, a.y);
const distance = (a: Point, b: Point) => size(sub(a, b));
const direction = (a: Point) => Math.atan2(a.y, a.x);

export function nextInCycle<T>(items: T[], i: number): T {
  const next = items[(i + 1) % items.length];
  if (next === undefined) throw new Error('Empty cycle');
  return next;
}

export function reopen(title: string) {
  const example = IMO_EXAMPLES.find((e) => e.title === title);
  if (!example) throw new Error(title);
  const saved = printPortable(parsePortable(example.text, registry).doc);
  return figureOf(parsePortable(saved, registry).doc, registry);
}

function objects(f: Figure) {
  function value(name: string) {
    const obj = f.doc.objects.find((o) => o.name === name);
    const result = obj && f.evaluation.values.get(obj.id);
    if (!result) throw new Error('Missing ' + name);
    return result;
  }
  function point(name: string) {
    const p = value(name);
    if (p.kind !== 'point') throw new Error('Expected a point at ' + name);
    return p;
  }
  function circle(name: string) {
    const c = value(name);
    if (c.kind !== 'circle') throw new Error('Expected a circle at ' + name);
    return { center: c.c, radius: Math.sqrt(c.r2) };
  }
  function line(name: string) {
    const l = value(name);
    if (l.kind !== 'line') throw new Error('Expected a line at ' + name);
    return l;
  }
  const vector = (a: string, b: string) => sub(point(b), point(a));
  const side = (a: string, b: string, c: string) => cross(vector(a, b), vector(a, c));
  const length = (a: string, b: string) => size(vector(a, b));
  function angle(a: string, b: string, c: string) {
    const u = vector(b, a),
      v = vector(b, c);
    return (Math.atan2(Math.abs(cross(u, v)), dot(u, v)) * 180) / Math.PI;
  }
  return { point, circle, line, vector, side, length, angle };
}

function incidence({ vector, point, side, length, line }: ReturnType<typeof objects>) {
  function ordered(a: string, b: string, ...rest: string[]) {
    let previous = length(a, b);
    for (const name of rest) {
      expect(side(a, b, name)).toBeCloseTo(0, 8);
      expect(dot(vector(a, b), vector(a, name))).toBeGreaterThan(0);
      expect(length(a, name)).toBeGreaterThan(previous);
      previous = length(a, name);
    }
  }
  function midpoint(m: string, a: string, b: string) {
    ordered(a, m, b);
    expect(length(m, a)).toBeCloseTo(length(m, b), 9);
  }
  function collinear(a: string, b: string, c: string) {
    expect(side(a, b, c)).toBeCloseTo(0, 8);
  }
  function parallel(a: string, b: string, c: string, d: string) {
    expect(cross(vector(a, b), vector(c, d))).toBeCloseTo(0, 8);
  }
  function perpendicular(a: string, b: string, c: string, d: string) {
    expect(dot(vector(a, b), vector(c, d))).toBeCloseTo(0, 8);
  }
  function onLine(l: string, name: string) {
    const { p, d } = line(l);
    expect(cross(sub(point(name), p), d)).toBeCloseTo(0, 8);
  }
  return { ordered, midpoint, collinear, parallel, perpendicular, onLine };
}

function polygons({ point, side, angle }: ReturnType<typeof objects>) {
  function acute(a: string, b: string, c: string) {
    for (const deg of [angle(a, b, c), angle(b, c, a), angle(c, a, b)]) {
      expect(deg).toBeGreaterThan(0);
      expect(deg).toBeLessThan(90);
    }
  }
  function convex(vertices: string[], interior?: string) {
    const signs = new Set<number>();
    for (const [i, a] of vertices.entries()) {
      const b = nextInCycle(vertices, i);
      for (const c of interior ? [...vertices, interior] : vertices)
        if (c !== a && c !== b) signs.add(Math.sign(side(a, b, c)));
    }
    expect(signs.has(0)).toBe(false);
    expect(signs.size).toBe(1);
  }
  function sameSide(a: string, b: string, c: string, d: string) {
    return side(a, b, c) * side(a, b, d) > 0;
  }
  function tangentSides(circle: { center: Point; radius: number }, vertices: string[]) {
    for (const [i, name] of vertices.entries()) {
      const a = point(name),
        b = point(nextInCycle(vertices, i));
      const u = sub(b, a),
        v = sub(circle.center, a);
      expect(Math.abs(cross(u, v)) / size(u)).toBeCloseTo(circle.radius, 9);
      expect(dot(u, v)).toBeGreaterThan(0);
      expect(dot(u, v)).toBeLessThan(dot(u, u));
    }
  }
  return { acute, convex, sameSide, tangentSides };
}

function circles({ point, circle, length, vector }: ReturnType<typeof objects>) {
  function onCircle(name: string, ...points: string[]) {
    const { center, radius } = circle(name);
    for (const p of points) expect(distance(center, point(p))).toBeCloseTo(radius, 8);
  }
  function equidistant(p: string, a: string, ...others: string[]) {
    for (const b of others) expect(length(p, b)).toBeCloseTo(length(p, a), 8);
  }
  function cyclicOrder(name: string, ...points: string[]) {
    onCircle(name, ...points);
    const { center } = circle(name);
    const angles = points.map((p) => direction(sub(point(p), center)));
    const turns = angles.map((a, i) => (nextInCycle(angles, i) - a + 2 * Math.PI) % (2 * Math.PI));
    const winds = turns.reduce((s, a) => s + a, 0) / (2 * Math.PI);
    expect(Math.min(winds, points.length - winds)).toBeCloseTo(1, 9);
  }
  function orthocenter(h: string, a: string, b: string, c: string) {
    expect(dot(vector(a, h), vector(b, c))).toBeCloseTo(0, 8);
    expect(dot(vector(b, h), vector(a, c))).toBeCloseTo(0, 8);
  }
  return { onCircle, equidistant, cyclicOrder, orthocenter };
}

export function diagram(title: string, figure = reopen(title)) {
  const base = objects(figure);
  return { ...base, ...incidence(base), ...polygons(base), ...circles(base) };
}
