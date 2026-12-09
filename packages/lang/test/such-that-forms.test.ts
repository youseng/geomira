/**
 * More condition forms of the such-that statement (ADR-0087): the distance to a line written
 * as a run (dist(P, AC)), a directed angle when the object passes through its vertex point
 * (one solution, taken with far_from), and multiples of angles (∠APB = 2∠XYZ through sees,
 * ∠BAP = 2∠PAC through solve). A multiple of an angle is not a claim.
 */
import { describe, expect, it } from 'vitest';
import { evalContextFor } from '@geomira/kernel/context';
import type { Document } from '@geomira/kernel/document';
import { evaluate } from '@geomira/kernel/evaluate';
import type { Value } from '@geomira/kernel/value';
import { FloatField } from '@geomira/num/float-field';
import { print } from '../src/print';
import { firstError, parseOk, registry } from './helpers/lang';

const FIG = ['@version 1', 'A = (0, 3)', 'B = (-4, 0)', 'C = (6, 0)', 'E = (4, 3)'];
type XY = readonly [number, number];
const PTS: Readonly<Record<string, XY>> = { A: [0, 3], B: [-4, 0], C: [6, 0], E: [4, 3] };

function read(line: string): Document {
  return parseOk([...FIG, line].join('\n'));
}

function solutions(doc: Document): XY[] {
  const ctx = evalContextFor(doc);
  if (!ctx.ok) throw new Error(ctx.reason);
  const vs = evaluate(doc, registry, FloatField, ctx.ctx).values;
  return doc.objects
    .filter((o) => o.name.startsWith('P'))
    .flatMap((o) => {
      const v: Value<number> | undefined = vs.get(o.id);
      return v?.kind === 'point' ? [[v.x, v.y] as const] : [];
    });
}

function defs(doc: Document): string[] {
  return print(doc)
    .split('\n')
    .filter((l) => l.startsWith('P'));
}

function angle(a: XY, p: XY, b: XY): number {
  const [ux, uy, vx, vy] = [a[0] - p[0], a[1] - p[1], b[0] - p[0], b[1] - p[1]];
  return (Math.abs(Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy)) * 180) / Math.PI;
}

const { A, B, C } = PTS as Record<'A' | 'B' | 'C', XY>;

describe('such that: more condition forms (ADR-0087)', () => {
  it('dist(P, AC) is the distance to the line AC: dist_line, two parallels', () => {
    const doc = read('P on line BC such that dist(P, AC) = 1');
    expect(defs(doc)[0]).toMatch(/^P_1 = dist_line\(line\(B, C\), line\(A, C\), 1, /u);
    const xs = solutions(doc)
      .map((p) => p[0])
      .sort((a, b) => a - b);
    expect(xs).toHaveLength(2);
    expect(xs[0]).toBeCloseTo(6 - Math.sqrt(5), 9);
    expect(xs[1]).toBeCloseTo(6 + Math.sqrt(5), 9);
  });

  it('∡APB = 60° on BC, which passes through B: one solution P, never B', () => {
    const doc = read('P on BC such that ∡APB = 60°');
    expect(defs(doc)).toEqual(['P = dsees(segment(B, C), A, B, 60°, far_from(B))']);
    const [p] = solutions(doc);
    if (p === undefined) throw new Error('no solution');
    expect(p[0]).toBeGreaterThan(B[0]);
    expect([60, 120].some((t) => Math.abs(angle(A, p, B) - t) < 1e-9)).toBe(true);
  });

  it('∠APB = 2·∠ABC: sees with θ = 2∠ABC, every defined slot satisfies it', () => {
    const doc = read('P on line BC such that ∠APB = 2·∠ABC');
    expect(defs(doc)[0]).toMatch(/^P_1 = sees\(line\(B, C\), A, B, 2 \* angle\(A, B, C\), /u);
    const ps = solutions(doc);
    expect(ps.length).toBeGreaterThan(0);
    for (const p of ps) expect(angle(A, p, B)).toBeCloseTo(2 * angle(A, B, C), 9);
  });

  it('∠BAP = 2∠PAC: the universal solver, and the root satisfies it', () => {
    const doc = read('P on line BC such that ∠BAP = 2∠PAC');
    expect(defs(doc)[0]).toMatch(/solve\(line\(B, C\), .*2 \* angle\(unknown\(\), A, C\)\)$/u);
    const ps = solutions(doc);
    expect(ps.length).toBeGreaterThan(0);
    for (const p of ps) expect(angle(B, A, p)).toBeCloseTo(2 * angle(p, A, C), 6);
  });

  it('a multiple of an angle is not a claim', () => {
    expect(firstError('claim ∠ABC = 2∠AEC').message).toMatch(/not a claim the language knows/u);
  });
});
