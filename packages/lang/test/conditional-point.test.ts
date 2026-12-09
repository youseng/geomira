import { describe, expect, it } from 'vitest';
import { createRegistry } from '@geomira/kernel/registry';
import { evaluate } from '@geomira/kernel/evaluate';
import { FloatField } from '@geomira/num/float-field';
import { parse } from '../src/parse';
import { print } from '../src/print';

const registry = createRegistry();
function figure(source: string) {
  const parsed = parse(source.startsWith('@version') ? source : '@version 1\n' + source, registry);
  expect(parsed.diagnostics.filter((d) => d.severity === 'error')).toEqual([]);
  const evaluation = evaluate(parsed.doc, registry, FloatField, { scale: 10 });
  const value = (name: string) =>
    evaluation.values.get(parsed.doc.objects.find((o) => o.name === name)?.id ?? -1);
  return { value, text: print(parsed.doc), doc: parsed.doc };
}
const segment = 'A = (0,0)\nB = (-3,0)\nC = (3,0)\n';
describe('point satisfying a condition', () => {
  it('keeps both identities when the first point leaves a saved segment', () => {
    const original = figure(segment + 'P lies on segment BC such that PA = 2\nM = midpoint(P_1,A)');
    expect(original.value('P_1')).toMatchObject({ kind: 'point', x: -2 });
    expect(original.value('P_2')).toMatchObject({ kind: 'point', x: 2 });
    const moved = figure(original.text.replace(/B = .*\n/u, 'B = (-1,0)\n'));
    expect(moved.value('P_1')?.kind).toBe('undefined');
    expect(moved.value('P_2')).toMatchObject({ kind: 'point', x: 2 });
    expect(moved.value('M')?.kind).toBe('undefined');
    const restored = figure(moved.text.replace(/B = .*\n/u, 'B = (-3,0)\n'));
    expect(restored.value('M')).toMatchObject({ kind: 'point', x: -1 });
  });
  it('returns all four inscribed-angle solutions on a circle', () => {
    const s = figure(
      'A = (-1,0)\nB = (1,0)\nO = (0,0)\nX = (1,1)\nw = circle(O,1.5)\nP lies on circle w such that ∠APB = ∠BOX',
    );
    for (let n = 1; n <= 4; n++) {
      const p = s.value('P_' + String(n));
      expect(p?.kind).toBe('point');
      if (p?.kind === 'point') {
        expect(Math.hypot(p.x, p.y)).toBeCloseTo(1.5);
        expect(
          (Math.atan2(Math.abs(2 * p.y), p.x * p.x + p.y * p.y - 1) * 180) / Math.PI,
        ).toBeCloseTo(45);
      }
    }
  });
  it('ranks the full valid set and reports distance ties', () => {
    expect(
      figure(segment + 'P lies on segment BC such that PA = 2, closest to B').value('P'),
    ).toMatchObject({ x: -2 });
    const tied = figure(segment + 'P lies on segment BC such that PA = 2, near(A)').value('P');
    expect(tied?.kind).toBe('undefined');
    if (tied?.kind === 'undefined') expect(tied.reason).toMatch(/tie|equally/iu);
  });
});

describe('ordinary conditions on bounded carriers', () => {
  const axis = 'A=(0,0)\nB=(4,0)\nC=(0,3)\nD=(4,3)\nk=2\n';
  it.each([
    ['PA = PB', 2],
    ['PA = AC', 3],
    ['PA = 2·PB', 8 / 3],
    ['PA = k·PB', 8 / 3],
    ['PA/PB = 2', 8 / 3],
    ['PA/PB = AC/AB', 12 / 7],
  ] as const)('constructs %s on a segment', (condition, x) => {
    const p = figure(axis + 'P lies on segment AB such that ' + condition).value('P');
    expect(p?.kind).toBe('point');
    if (p?.kind === 'point') expect(p.x).toBeCloseTo(x);
  });
  it('clips fixed-vertex angle rays and rejects their common vertex', () => {
    const s = figure(axis + 'P lies on segment CD such that ∠BAP = 45°');
    expect(s.value('P')).toMatchObject({ kind: 'point', y: 3 });
    const p = s.value('P');
    if (p?.kind === 'point') expect(p.x).toBeCloseTo(3);
  });
  it('keeps the structural sign for both kinds of intersection selector', () => {
    for (const [choice, x] of [
      ['along(+)', 2],
      ['along(-)', -2],
      ['the point is closer to point B', -2],
    ] as const) {
      const p = figure(segment + 'P on line BC such that PA = 2, ' + choice).value('P');
      expect(p).toMatchObject({ kind: 'point', x });
    }
    const circle = axis + 'w=circle(A,3)\nP on circle w such that PB = 3, orient';
    const a = figure(circle + '(+)').value('P'),
      b = figure(circle + '(-)').value('P');
    expect(a?.kind).toBe('point');
    expect(b?.kind).toBe('point');
    if (a?.kind === 'point' && b?.kind === 'point') {
      expect(a.y).toBeGreaterThan(0);
      expect(b.y).toBeCloseTo(-a.y);
    }
  });
  it('constructs the parallel and perpendicular loci, and reports an empty ray', () => {
    const parallel = figure(axis + 'P on segment BD such that PC ∥ AB').value('P');
    expect(parallel).toMatchObject({ kind: 'point', x: 4, y: 3 });
    const perp = figure(axis + 'P on segment CD such that PA ⟂ AB').value('P');
    expect(perp).toMatchObject({ kind: 'point', x: 0, y: 3 });
    const empty = figure(axis + 'P on ray AB such that PA = -1').value('P');
    expect(empty?.kind).toBe('undefined');
  });
});

describe('keyboard and shared-vertex angles', () => {
  const abc = 'A=(1,3)\nB=(-2,0)\nC=(3,0)\n';
  it.each(['angle APB = angle APC', '∠BPA = angle CPA', 'angle(A,P,C) = ∠BPA'])(
    'intersects the shared-arm equality %s with the actual carrier',
    (condition) => {
      const segment = figure(abc + 'P on segment BC such that ' + condition);
      expect(segment.value('P')).toMatchObject({ kind: 'point', x: 1, y: 0 });
      expect(figure(segment.text).value('P')).toEqual(segment.value('P'));
      const line = figure(abc + 'P on line BC such that ' + condition);
      const p = line.value('P');
      expect(p?.kind === 'undefined' && p.reason).toMatch(/Infinitely many/);
      expect(line.value('region_P_1')?.kind).toBe('line');
      expect(line.value('region_P_2')?.kind).toBe('line');
      expect(line.value('region_P_3')).toMatchObject({ kind: 'point', x: 1, y: 0 });
    },
  );
  it.each(['A=(4,2)', 'A=(-2,2)', 'A=(1,0)'])('excludes invalid feet for %s', (a) => {
    const s = figure(a + '\nB=(-2,0)\nC=(3,0)\nP on segment BC such that angle APB = angle APC');
    const p = s.value('P');
    expect(p?.kind === 'undefined' && p.reason).toMatch(/No solutions/i);
  });
  it('clips a reversed named ray and preserves excluded endpoints', () => {
    const s = figure(abc + 'r=ray(C,B)\nP on ray r such that angle APB = angle APC, show locus');
    expect(s.value('locus_P_1')?.kind).toBe('line');
    expect(s.value('locus_P_2')?.kind).toBe('undefined');
    expect(s.value('locus_P_3')).toMatchObject({ kind: 'point', x: 1, y: 0 });
    const nearB = figure(abc + 'P on line BC such that angle APB = angle APC, closest to B').value(
      'P',
    );
    expect(nearB?.kind === 'undefined' && nearB.reason).toMatch(/excluded/);
  });
  it.each([
    ['P on line AB such that angle APB = angle APC', /segment, ray or line along/],
    ['P such that angle APB = angle APC', /segment, ray or line along/],
    ['P on line BC such that angle APB = angle BCP', /shared vertex and arm/],
  ] as const)('explains the unsupported form %s', (command, diagnostic) => {
    const r = parse('@version 1\n' + abc + command, registry);
    expect(r.diagnostics.map((d) => d.message).join(' ')).toMatch(diagnostic);
  });
  it('accepts a typed reference angle and a bare number of degrees', () => {
    const s = figure(abc + 'P on segment BC such that angle APB = 90');
    const p = s.value('P');
    expect(p?.kind === 'point' && p.x).toBeCloseTo(1);
    expect(p?.kind === 'point' && p.y).toBe(0);
    const q = figure(abc + 'Q on segment BC such that angle AQB = angle ACB');
    expect(q.value('Q')?.kind).toBe('point');
    const measured = figure(abc + 'v = angle ACB\nw = angle(A,C,B)');
    expect(measured.value('v')).toEqual(measured.value('w'));
  });
});
