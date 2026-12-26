/** Read the saved, reopened coordinates. No dependence on the choice of constructor. */
import { expect, it } from 'vitest';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { REGIONAL_EXAMPLES } from '../src/examples';
import { figureOf } from '../src/figure';
import { diagram } from './imo-geometry';
import { registry } from './helpers';

function measures(d: ReturnType<typeof diagram>) {
  function tangent(name: string, a: string, b: string) {
    const { center, radius } = d.circle(name);
    const p = d.point(a),
      v = d.vector(a, b);
    const distance = Math.abs((center.x - p.x) * v.y - (center.y - p.y) * v.x) / d.length(a, b);
    expect(distance).toBeCloseTo(radius, 7);
  }
  function contacts(name: string, other: string, internal = false) {
    const a = d.circle(name),
      b = d.circle(other);
    const distance = Math.hypot(a.center.x - b.center.x, a.center.y - b.center.y);
    expect(distance).toBeCloseTo(internal ? Math.abs(a.radius - b.radius) : a.radius + b.radius, 7);
  }
  function equal(a: string, b: string, c: string, e: string) {
    expect(d.length(a, b)).toBeCloseTo(d.length(c, e), 7);
  }
  function length(a: string, b: string, n: number) {
    expect(d.length(a, b)).toBeCloseTo(n, 7);
  }
  function smaller(a: string, b: string, c: string, e: string) {
    expect(d.length(a, b)).toBeLessThan(d.length(c, e));
  }
  function degrees(a: string, b: string, c: string, deg: number) {
    expect(d.angle(a, b, c)).toBeCloseTo(deg, 7);
  }
  function equalAngles(a: string, b: string, c: string, x: string, y: string, z: string) {
    degrees(a, b, c, d.angle(x, y, z));
  }
  function cyclic(a: string, b: string, c: string, e: string) {
    function cot(p: string) {
      const u = d.vector(p, a),
        v = d.vector(p, b);
      return (u.x * v.x + u.y * v.y) / d.side(p, a, b);
    }
    expect(cot(c)).toBeCloseTo(cot(e), 7);
  }
  return { tangent, contacts, equal, lengthIs: length, smaller, degrees, equalAngles, cyclic };
}

export function measurements(id: string, move?: (source: string) => string) {
  const example = REGIONAL_EXAMPLES.find((e) => e.id === id);
  if (!example) throw new Error('Missing example ' + id);
  const source = move ? move(example.text) : example.text;
  const saved = printPortable(parsePortable(source, registry).doc);
  const f = figureOf(parsePortable(saved, registry).doc, registry);
  const d = diagram(example.title, f);
  function segmentDistance(p: string, a: string, b: string) {
    return Math.abs(d.side(a, b, p)) / d.length(a, b);
  }
  function incenter(i: string, a: string, b: string, c: string) {
    d.convex([a, b, c], i);
    const radius = segmentDistance(i, a, b);
    expect(segmentDistance(i, b, c)).toBeCloseTo(radius, 7);
    expect(segmentDistance(i, c, a)).toBeCloseTo(radius, 7);
  }
  function reflection(y: string, x: string, a: string, b: string) {
    d.equidistant(a, x, y);
    d.equidistant(b, x, y);
    expect(d.sameSide(a, b, x, y)).toBe(false);
  }
  function lineDistance(l: string, point: string) {
    const { p, d: v } = d.line(l),
      q = d.point(point);
    return Math.abs((q.x - p.x) * v.y - (q.y - p.y) * v.x) / Math.hypot(v.x, v.y);
  }
  function touches(name: string, line: string) {
    const { center, radius } = d.circle(name);
    const { p, d: v } = d.line(line);
    const distance =
      Math.abs((center.x - p.x) * v.y - (center.y - p.y) * v.x) / Math.hypot(v.x, v.y);
    expect(distance).toBeCloseTo(radius, 7);
  }
  return {
    ...d,
    ...measures(d),
    incenter,
    reflection,
    segmentDistance,
    lineDistance,
    touches,
    figure: f,
  };
}

export function check(id: string, verify: (d: ReturnType<typeof measurements>) => void) {
  it(id, () => {
    verify(measurements(id));
  });
}
