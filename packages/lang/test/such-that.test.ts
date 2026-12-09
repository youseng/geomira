/**
 * `P on <object> such that <condition>` and `P such that <condition>` (ADR-0087): every
 * solution is one canonical definition (a condition tool with structural labels, or solve with
 * a stored hint); names P or P_1…P_n; selectors and phrases; locus mode; errors; round trip.
 */
import { describe, expect, it } from 'vitest';
import { evalContextFor } from '@geomira/kernel/context';
import type { Document } from '@geomira/kernel/document';
import { evaluate } from '@geomira/kernel/evaluate';
import type { Value } from '@geomira/kernel/value';
import { FloatField } from '@geomira/num/float-field';
import { parse } from '../src/parse';
import { print } from '../src/print';
import { firstError, parseOk, registry } from './helpers/lang';

const FIG = ['@version 1', 'A = (0, 3)', 'B = (-4, 0)', 'C = (6, 0)', 'E = (4, 3)'];

function read(...lines: string[]): Document {
  return parseOk([...FIG, ...lines].join('\n'));
}

function values(doc: Document): Map<string, Value<number>> {
  const ctx = evalContextFor(doc);
  if (!ctx.ok) throw new Error(ctx.reason);
  const vs = evaluate(doc, registry, FloatField, ctx.ctx).values;
  return new Map(
    doc.objects.map((o) => [o.name, vs.get(o.id) ?? { kind: 'undefined', reason: '?' }]),
  );
}

function xy(v: Value<number> | undefined): [number, number] {
  if (v?.kind !== 'point') throw new Error(`not a point: ${JSON.stringify(v)}`);
  return [v.x, v.y];
}

function lines(doc: Document): string[] {
  return print(doc)
    .split('\n')
    .filter((l) => /^(P|Q|loc_)/u.test(l));
}

const angle = (a: [number, number], p: [number, number], b: [number, number]): number => {
  const [u, v] = [
    [a[0] - p[0], a[1] - p[1]],
    [b[0] - p[0], b[1] - p[1]],
  ] as const;
  return (
    (Math.abs(Math.atan2(u[0] * v[1] - u[1] * v[0], u[0] * v[0] + u[1] * v[1])) * 180) / Math.PI
  );
};

describe('such that (ADR-0087)', () => {
  it('one possible solution: P, with the condition tool on the segment', () => {
    const doc = read('P on segment BC such that PA = PE');
    expect(lines(doc)).toEqual(['P = equidistant(segment(B, C), A, E)']);
    expect(xy(values(doc).get('P'))).toEqual([2, 0]);
  });

  it('a bare BC after "on" is the segment BC; line BC and ray BC are written', () => {
    expect(lines(read('P on BC such that PA = PE'))).toEqual([
      'P = equidistant(segment(B, C), A, E)',
    ]);
    expect(lines(read('P on line BC such that PA = PE'))).toEqual([
      'P = equidistant(line(B, C), A, E)',
    ]);
    expect(lines(read('P on ray BC such that PA = PE'))).toEqual([
      'P = equidistant(ray(B, C), A, E)',
    ]);
  });

  it('several possible solutions: P_1 … P_n, all created, the absent ones Undefined with a reason', () => {
    const doc = read('P on BC such that ∠APB = 45°');
    expect(lines(doc)).toEqual([
      'P_1 = sees(segment(B, C), A, B, 45°, orient(+))',
      'P_2 = sees(segment(B, C), A, B, 45°, orient(-))',
    ]);
    const vs = values(doc);
    const p = xy(vs.get('P_1'));
    expect(p[0]).toBeCloseTo(3, 9);
    expect(angle([0, 3], p, [-4, 0])).toBeCloseTo(45, 9);
    expect(vs.get('P_2')?.kind).toBe('undefined');
  });

  it('a circle carrier: four slots (piece × place)', () => {
    const doc = read('ω = circle((0, 0), 5)', 'P on ω such that ∠APB = 60°');
    expect(lines(doc)).toHaveLength(4);
    for (const [name, v] of values(doc))
      if (name.startsWith('P_') && v.kind === 'point')
        expect(angle([0, 3], [v.x, v.y], [-4, 0])).toBeCloseTo(60, 7);
  });

  it('"closer to B" is near(B), one P; other phrases and selectors are read', () => {
    expect(lines(read('P on BC such that ∠APB = 45°, closer to B'))).toEqual([
      'P = sees(segment(B, C), A, B, 45°, near(B))',
    ]);
    expect(lines(read('P on line BC such that PA = PE, farther from B'))).toEqual([
      'P = equidistant(line(B, C), A, E, far_from(B))',
    ]);
    expect(lines(read('P on line BC such that ∠APC = 60°, near(C)'))).toEqual([
      'P = sees(line(B, C), A, C, 60°, near(C))',
    ]);
  });

  it('explicit names take the slots in order', () => {
    expect(lines(read('Q, Q_2 on BC such that ∠AQB = 45°')).map((l) => l.split(' =')[0])).toEqual([
      'Q',
      'Q_2',
    ]);
    const xy2 = read('X, Y on BC such that ∠APB = 45°');
    expect(xy2.objects.map((o) => o.name).slice(-2)).toEqual(['X', 'Y']);
    expect(firstError([...FIG, 'X, Y, Z on BC such that ∠APB = 45°'].join('\n')).message).toMatch(
      /2 solutions/u,
    );
  });

  it('a condition no condition tool covers goes to solve, one object per solution, hints along the object', () => {
    const doc = read('D = (1, 5)', 'P on line BC such that ∠APB = ∠DPC');
    const l = lines(doc);
    expect(l.length).toBeGreaterThan(0);
    expect(l.every((x) => x.includes('solve(line(B, C), '))).toBe(true);
    for (const [name, v] of values(doc)) {
      if (!name.startsWith('P') || v.kind !== 'point') continue;
      const p: [number, number] = [v.x, v.y];
      expect(angle([0, 3], p, [-4, 0])).toBeCloseTo(angle([1, 5], p, [6, 0]), 6);
    }
  });

  it('directed angles compare mod 180° (solve mode 1)', () => {
    const doc = read('D = (1, 5)', 'P on line BC such that ∡APB = ∡DPC');
    expect(lines(doc).every((x) => x.endsWith(', 1)'))).toBe(true);
  });

  it('infinitely many and none: the object exists, Undefined with the reason', () => {
    const inf = values(read('m = perp_bisector(A, E)', 'P on m such that PA = PE'));
    expect(inf.get('P')).toMatchObject({ kind: 'undefined' });
    const v = inf.get('P');
    expect(v?.kind === 'undefined' ? v.reason : '').toMatch(/infinitely many/u);
    const none = values(read('P on segment BC such that PA = 1'));
    const w = none.get('P_1') ?? none.get('P');
    expect(w?.kind).toBe('undefined');
  });

  it('locus mode: the locus and a free P on it, off the special places', () => {
    const doc = read('P such that ∠APB = 45°');
    expect(lines(doc).map((l) => l.split(' =')[0])).toEqual(['loc_P', 'loc_P_2', 'P']);
    const p = xy(values(doc).get('P'));
    expect(angle([0, 3], p, [-4, 0])).toBeCloseTo(45, 3);
    const [pa, pb] = [Math.hypot(p[0], p[1] - 3), Math.hypot(p[0] + 4, p[1])];
    expect(Math.abs(pa - pb)).toBeGreaterThan(0.1);
  });

  it('errors: an unknown already defined, a condition without it, an unsolvable claim', () => {
    expect(firstError([...FIG, 'A on BC such that AB = 3'].join('\n')).message).toMatch(
      /already defined/u,
    );
    expect(firstError([...FIG, 'P on BC such that AB = AE'].join('\n')).message).toMatch(
      /does not mention P/u,
    );
  });

  it('round trip: the printed text reads back to the same document', () => {
    const doc = read(
      'P on BC such that ∠APB = 45°',
      'Q on line BC such that QA = QE',
      'D = (1, 5)',
      'R on line BC such that ∠ARB = ∠DRC',
    );
    const again = parse(print(doc), registry);
    expect(again.diagnostics.filter((d) => d.severity === 'error')).toEqual([]);
    expect(print(again.doc)).toBe(print(doc));
  });
});

describe('the grammar of ADR-0087', () => {
  it('the ebnf block of the ADR is SUCH_THAT_GRAMMAR', async () => {
    const { readFileSync } = await import('node:fs');
    const { SUCH_THAT_GRAMMAR } = await import('../src/such-that-docs');
    const adr = readFileSync(
      new URL('../../../docs/adr/0087-points-satisfying-a-condition.md', import.meta.url),
      'utf8',
    );
    expect(adr).toContain(`\`\`\`ebnf\n${SUCH_THAT_GRAMMAR}\n\`\`\``);
  });
});
