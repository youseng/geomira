/** ADR-0281: `repeat n … end` in a command, written out when read and shown again when printed. */
import { describe, expect, it } from 'vitest';
import type { Document } from '@geomira/kernel/document';
import { evalContextFor } from '@geomira/kernel/context';
import { evaluate } from '@geomira/kernel/evaluate';
import { isPoint } from '@geomira/kernel/value';
import { RationalField } from '@geomira/num/rational-field';
import { tryToNumber } from '@geomira/num/rational';
import { parse } from '../src/parse';
import { print } from '../src/print';
import { printShort } from '../src/print-short';
import { registry } from './helpers/lang';

const read = (...lines: string[]): Document => {
  const r = parse(['@version 1', ...lines, ''].join('\n'), registry);
  expect(r.diagnostics).toEqual([]);
  return r.doc;
};

const problems = (...lines: string[]): string[] =>
  parse(['@version 1', ...lines, ''].join('\n'), registry).diagnostics.map(
    (d) => `${String(d.line)}: ${d.message}`,
  );

const xy = (doc: Document, name: string): (number | undefined)[] => {
  const c = evalContextFor(doc);
  if (!c.ok) throw new Error('no context');
  const v = evaluate(doc, registry, RationalField, c.ctx).values.get(
    doc.objects.find((o) => o.name === name)?.id ?? -1,
  );
  if (v === undefined || !isPoint(v)) throw new Error(`${name} is not a point`);
  return [tryToNumber(v.x), tryToNumber(v.y)];
};

const HALVES = [
  'command halves(A: point, B: point)',
  '  P = A',
  '  repeat 4',
  '    P = midpoint(P, B)',
  '  end',
  '  result Q = P',
  'end',
];

const NESTED = [
  'command nested(A: point, B: point, C: point)',
  '  # each triangle inside the one before',
  '  repeat 3  # rounds',
  '    D = midpoint(B, C)  # opposite A',
  '    E = midpoint(C, A)',
  '    F = midpoint(A, B)',
  '    result t = polygon(D, E, F) [color=teal]',
  '    A = D',
  '    B = E',
  '    C = F',
  '    # the next one',
  '  end  # of the rounds',
  'end',
];

describe('repeat in a command', () => {
  it('a name used again means the step before, then the new one', () => {
    const doc = read(
      ...HALVES,
      'A = (0, 0)',
      'B = (16, 0)',
      'X = halves(A, B)',
      'Y = halves.P_2(A, B)',
    );
    expect(xy(doc, 'X')).toEqual([15, 0]);
    expect(xy(doc, 'Y')).toEqual([12, 0]);
    expect(doc.commands?.[0]?.steps.map((s) => s.name)).toEqual([
      'P',
      'P_1',
      'P_2',
      'P_3',
      'P_4',
      'Q',
    ]);
  });

  it('every round gives its results; the text comes back as written, comments too', () => {
    const uses = ['A = (0, 0)', 'B = (8, 0)', 'C = (0, 8)', 'r, s, t = nested(A, B, C)'];
    const doc = read(...NESTED, ...uses);
    const text = print(doc);
    for (const l of NESTED) expect(text.split('\n')).toContain(l);
    expect(print(read(...text.trim().split('\n').slice(1)))).toBe(text);
    expect(printShort(doc, registry)).toContain('  repeat 3');
    expect(doc.commands?.[0]?.steps).toHaveLength(21);
  });

  it('a number can count the rounds', () => {
    const doc = read(
      'command spread(A: point, B: point)',
      '  n = 1',
      '  repeat 3',
      '    result P = divide(A, B, n)',
      '    n = n + 1',
      '  end',
      'end',
      'A = (0, 0)',
      'B = (2, 0)',
      'X, Y, Z = spread(A, B)',
    );
    expect(['X', 'Y', 'Z'].map((n) => xy(doc, n)[0])).toEqual([2, 4, 6]);
  });

  it('an outside name that looks like a round is left alone', () => {
    const doc = read(
      'command f(A: point, B: point)',
      '  P_1 = midpoint(A, B)',
      '  P = A',
      '  repeat 2',
      '    P = midpoint(P, P_1)',
      '  end',
      '  result Q = P',
      'end',
      'A = (0, 0)',
      'B = (8, 0)',
      'X = f(A, B)',
    );
    expect(xy(doc, 'X')).toEqual([3, 0]);
    expect(print(doc)).toContain('    P = midpoint(P, P_1)');
  });

  it('says what is wrong, on its line', () => {
    const f = (...body: string[]) => problems('command f(A: point, B: point)', ...body);
    expect(f('  repeat 0', '    P = A', '  end', '  result Q = midpoint(A, B)', 'end')[0]).toMatch(
      /^3: expected how many times, 1 to 200/u,
    );
    expect(f('  repeat 2', '    result P = midpoint(A, B)', 'end')).toEqual([
      '2: the command f has no end',
    ]);
    expect(f('  repeat 2', '  end', '  result Q = midpoint(A, B)', 'end')).toEqual([
      '3: there is nothing to repeat',
    ]);
    expect(
      f('  repeat 2', '  repeat 2', '  P = midpoint(A, B)', '  end', '  end', 'end')[0],
    ).toMatch(/^4: a repeat cannot hold another repeat/u);
    expect(
      f('  repeat 150', '    P = midpoint(A, B)', '    Q = midpoint(P, B)', '  end', 'end'),
    ).toEqual(['3: this makes more than 200 steps']);
    expect(f('  repeat 2', '    P = midpoint(P, B)', '  end', '  result Q = P', 'end')[0]).toMatch(
      /^4: .*P/u,
    );
    expect(problems('repeat 3')).toEqual(['2: "repeat" belongs inside a command']);
  });

  it('a figure may still have an object named repeat', () => {
    expect(print(read('A = (0, 0)', 'repeat = circle(A, 2)'))).toContain('repeat = circle(A, 2)');
  });
});
