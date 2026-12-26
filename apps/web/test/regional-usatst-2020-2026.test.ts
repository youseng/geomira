import { expect } from 'vitest';
import { check } from './regional-geometry';

function externalTangents(
  d: Parameters<Parameters<typeof check>[1]>[0],
  meetingPoint: string,
  left: string,
  right: string,
  lines: [string, string],
) {
  for (const line of lines) {
    d.onLine(line, meetingPoint);
    d.touches(left, line);
    d.touches(right, line);
    const { p, d: v } = d.line(line);
    const side = (name: string) => {
      const { center } = d.circle(name);
      return v.x * (center.y - p.y) - v.y * (center.x - p.x);
    };
    expect(side(left) * side(right)).toBeGreaterThan(0);
  }
  const a = d.line(lines[0]).d,
    b = d.line(lines[1]).d;
  expect(Math.abs(a.x * b.y - a.y * b.x)).toBeGreaterThan(1e-7);
}

check('usatst-2020-p2', (d) => {
  externalTangents(d, 'T', 'Γ_1', 'Γ_2', ['l_1', 'l_2']);
  d.onCircle('Γ_1', 'A', 'C');
  d.onCircle('Γ_2', 'B', 'D');
  d.onLine('l_1', 'A');
  d.onLine('l_2', 'B');
  d.onCircle('Ω', 'A', 'B', 'C', 'D');
  d.convex(['A', 'B', 'C', 'D']);
  d.collinear('A', 'C', 'X');
  d.collinear('B', 'D', 'X');
  d.collinear('A', 'D', 'Y');
  d.collinear('B', 'C', 'Y');
  d.collinear('T', 'X', 'Y');
});

check('usatst-2021-p2', (d) => {
  d.cyclicOrder('Γ', 'A', 'V_1', 'X', 'V_2', 'B', 'U_2', 'U_1');
  d.smaller('A', 'V_1', 'B', 'V_2');
  d.smaller('B', 'V_2', 'A', 'U_1');
  d.smaller('A', 'U_1', 'B', 'U_2');
  d.collinear('X', 'A', 'C');
  d.collinear('U_1', 'V_1', 'C');
  d.collinear('X', 'B', 'D');
  d.collinear('U_2', 'V_2', 'D');
  d.equidistant('O', 'X', 'C', 'D');
  d.onCircle('w', 'X', 'C', 'D');
  expect(d.circle('w').radius).toBeCloseTo(d.length('O', 'X'), 8);
});

check('usatst-2023-p2', (d) => {
  d.acute('A', 'B', 'C');
  d.midpoint('M', 'B', 'C');
  d.ordered('A', 'E', 'C');
  d.ordered('A', 'F', 'B');
  d.perpendicular('B', 'E', 'A', 'C');
  d.perpendicular('C', 'F', 'A', 'B');
  d.onCircle('u', 'B', 'M', 'E');
  d.onCircle('v', 'C', 'M', 'F');
  d.onCircle('w', 'A', 'B', 'C', 'K');
  externalTangents(d, 'K', 'u', 'v', ['l', 'm']);
  d.perpendicular('A', 'K', 'B', 'C');
});

check('usatst-2024-p2', (d) => {
  d.incenter('I', 'A', 'B', 'C');
  d.ordered('A', 'D', 'I');
  d.onCircle('w', 'D');
  d.perpendicular('B', 'D', 'A', 'C');
  d.perpendicular('B', 'P', 'A', 'P');
  d.perpendicular('P', 'A', 'A', 'I');
  d.ordered('B', 'Q', 'D');
  d.onCircle('u', 'A', 'B', 'Q');
  d.tangent('u', 'B', 'I');
  d.tangentSides(d.circle('w'), ['A', 'B', 'C']);
  d.collinear('P', 'Q', 'X');
  d.equalAngles('I', 'A', 'X', 'X', 'A', 'C');
  d.degrees('A', 'X', 'P', 45);
});

check('usatst-2025-p4', (d) => {
  d.collinear('X', 'Y', 'Z');
  d.equal('A', 'Y', 'A', 'Z');
  d.equal('B', 'Z', 'B', 'X');
  d.equal('C', 'X', 'C', 'Y');
  d.reflection("X'", 'X', 'B', 'C');
  d.reflection("Y'", 'Y', 'C', 'A');
  d.reflection("Z'", 'Z', 'A', 'B');
  expect(Math.abs(d.side("X'", "Y'", "Z'"))).toBeGreaterThan(1e-7);
  d.onCircle('w', 'A', 'B', 'C', 'O');
  d.onCircle('u', "X'", "Y'", "Z'");
  d.equidistant('O', "X'", "Y'", "Z'");
});

check('usatst-2026-p5', (d) => {
  for (const [x, y, z] of [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', 'B'],
  ] as const) {
    expect(Math.abs(d.length(x, y) - d.length(y, z))).toBeGreaterThan(1e-7);
  }
  d.acute('A', 'B', 'C');
  d.onCircle('Γ', 'A', 'B', 'C');
  d.midpoint('M', 'B', 'C');
  d.onCircle('u', 'A', 'B', 'M');
  d.onCircle('v', 'A', 'C', 'M');
  externalTangents(d, 'T', 'u', 'v', ['l', 'm']);
  d.onLine('l', 'Y');
  d.onLine('m', 'Z');
  d.collinear('Y', 'B', 'C');
  d.collinear('Z', 'B', 'C');
  d.onCircle('ω', 'T', 'Y', 'Z');
  d.equalAngles('B', 'A', 'K', 'K', 'A', 'C');
  d.equal('K', 'A', 'K', 'M');
  d.onLine('r', 'K');
  const power = (name: string) => {
    const { center, radius } = d.circle(name);
    const p = d.point('K');
    return (center.x - p.x) ** 2 + (center.y - p.y) ** 2 - radius ** 2;
  };
  expect(power('Γ')).toBeCloseTo(power('ω'), 7);
});
