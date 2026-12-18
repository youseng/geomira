/** Check the hypotheses on the saved coordinates. These checks stay independent of the bundled claims. */
import { expect, it } from 'vitest';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { ISL_EXAMPLES } from '../src/examples';
import { figureOf } from '../src/figure';
import { diagram } from './imo-geometry';
import { registry } from './helpers';

function measurements(title: string) {
  const example = ISL_EXAMPLES.find((e) => e.title === title);
  if (!example) throw new Error(title);
  const saved = printPortable(parsePortable(example.text, registry).doc);
  const figure = figureOf(parsePortable(saved, registry).doc, registry);
  const d = diagram(title, figure);
  function tangent(name: string, a: string, b: string) {
    const { center, radius } = d.circle(name);
    const p = d.point(a),
      v = d.vector(a, b);
    const distance = Math.abs((center.x - p.x) * v.y - (center.y - p.y) * v.x) / d.length(a, b);
    expect(distance).toBeCloseTo(radius, 7);
  }
  function cyclic(a: string, b: string, c: string, e: string) {
    // Equal inscribed angles modulo 180 degrees, using signed cotangents.
    function cot(p: string) {
      const u = d.vector(p, a),
        v = d.vector(p, b);
      return (u.x * v.x + u.y * v.y) / d.side(p, a, b);
    }
    expect(cot(c)).toBeCloseTo(cot(e), 7);
  }
  function touches(name: string, line: string) {
    const { center, radius } = d.circle(name);
    const { p, d: v } = d.line(line);
    const distance =
      Math.abs((center.x - p.x) * v.y - (center.y - p.y) * v.x) / Math.hypot(v.x, v.y);
    expect(distance).toBeCloseTo(radius, 7);
  }
  function contacts(name: string, other: string, internal: boolean) {
    const a = d.circle(name),
      b = d.circle(other);
    const distance = Math.hypot(a.center.x - b.center.x, a.center.y - b.center.y);
    expect(distance).toBeCloseTo(internal ? Math.abs(a.radius - b.radius) : a.radius + b.radius, 7);
  }
  return { ...d, tangent, cyclic, touches, contacts, ...conditions(d) };
}

function conditions(d: ReturnType<typeof diagram>) {
  function maximumTriangle(a: string, b: string, c: string) {
    for (const v of 'ABCDE')
      expect(Math.abs(d.side(a, b, v))).toBeLessThanOrEqual(Math.abs(d.side(a, b, c)));
  }
  function lineDistance(l: string, point: string) {
    const { p, d: v } = d.line(l),
      q = d.point(point);
    return Math.abs((q.x - p.x) * v.y - (q.y - p.y) * v.x) / Math.hypot(v.x, v.y);
  }
  function touchSegment(circle: string, a: string, b: string) {
    const { center, radius } = d.circle(circle);
    const point = d.point(a),
      v = d.vector(a, b);
    const u = { x: center.x - point.x, y: center.y - point.y };
    const dot = v.x * u.x + v.y * u.y;
    expect(dot).toBeGreaterThan(0);
    expect(dot).toBeLessThan(v.x * v.x + v.y * v.y);
    expect(Math.abs(v.x * u.y - v.y * u.x) / d.length(a, b)).toBeCloseTo(radius, 8);
  }
  function parallelTo(l: string, a: string, b: string) {
    const v = d.line(l).d,
      u = d.vector(a, b);
    expect(v.x * u.y - v.y * u.x).toBeCloseTo(0, 8);
  }
  return { maximumTriangle, lineDistance, touchSegment, parallelTo };
}

export function check(title: string, verify: (d: ReturnType<typeof measurements>) => void) {
  it(title, () => {
    verify(measurements(title));
  });
}
