/** Commands in the text (ADR-0279): what a figure may define, use and gets told. */
import { describe, expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { evalContextFor } from '@geomira/kernel/context';
import type { Document } from '@geomira/kernel/document';
import { evaluate } from '@geomira/kernel/evaluate';
import { formatValue } from '@geomira/kernel/docs';
import { RationalField } from '@geomira/num/rational-field';
import { COMMAND_EXAMPLE } from '../src/commands-docs';
import { print } from '../src/print';
import { APOLLONIUS, MEDIAL, text, TRIANGLE } from './helpers/commands';
import { diagnostics, parseOk, registry } from './helpers/lang';

function valueOf(doc: Document, name: string): string {
  const c = evalContextFor(doc);
  if (!c.ok) throw new Error(c.reason);
  const o = doc.objects.find((x) => x.name === name);
  const v = evaluate(doc, registry, RationalField, c.ctx).values.get(o?.id ?? -1);
  if (v === undefined) throw new Error(`no ${name}`);
  return formatValue(v, (x) => `${String(x.num)}/${String(x.den)}`.replace(/\/1$/u, ''));
}

const same = (a: string, b: string): void => {
  expect(print(parseOk(text(a)))).toBe(print(parseOk(text(b))));
};

const messages = (t: string): string[] => diagnostics(t).map((d) => d.message);

describe('using a command', () => {
  const doc = parseOk(
    text(
      APOLLONIUS,
      MEDIAL,
      TRIANGLE,
      `c = apollonius(A, B, 3)
d = apollonius(A, B)
u = apollonius(A, B, 1)
P = apollonius.P(A, B, 3)
D, E, F = medial(A, B, C)
w = diameter_circle(divide(A, B, 3/4), divide(A, B, 3/2))
v = apollonius(A, B, 2)
`,
    ),
  );

  it('gives what its steps give, a default included', () => {
    expect(valueOf(doc, 'c')).toBe(valueOf(doc, 'w'));
    expect(valueOf(doc, 'd')).toBe(valueOf(doc, 'v'));
  });

  it('gives every result in order, and a helper by its name', () => {
    expect(['D', 'E', 'F', 'P'].map((n) => valueOf(doc, n))).toEqual([
      'point (2, 2)',
      'point (1/2, 2)',
      'point (3/2, 0)',
      'point (9/4, 0)',
    ]);
  });

  it('is undefined with the first cause, never garbage', () => {
    expect(valueOf(doc, 'u')).toContain('apollonius: division by zero');
  });

  it('may stand above its definition', () => {
    expect(valueOf(parseOk(text(TRIANGLE, 'c = apollonius(A, B)\n', APOLLONIUS)), 'c')).toBe(
      valueOf(doc, 'd'),
    );
  });

  it('counts a radius inside a command in the size of the figure', () => {
    const inside = parseOk(
      text(
        'command round(O: point, r: number = 40)\n  c = circle(O, r)\nend\nA = (0, 0)\nc = round(A)\n',
      ),
    );
    expect(evalContextFor(inside)).toEqual(
      evalContextFor(parseOk(text('A = (0, 0)\nc = circle(A, 40)\n'))),
    );
  });

  it('builds the figure of the language reference', () => {
    const shown = parseOk(`@version 1\n${COMMAND_EXAMPLE.join('\n')}\n`);
    expect(shown.commands?.map((c) => c.name)).toEqual(['apollonius', 'medial', 'nested']);
    expect(shown.objects.map((o) => o.name)).toEqual([
      'A',
      'B',
      'C',
      'c',
      'd',
      'P',
      'D',
      'E',
      'F',
      'r',
      's',
      't',
    ]);
  });
});

describe('claims on a command test the steps it stands for', () => {
  const figure = (claim: string): Document =>
    parseOk(text(APOLLONIUS, TRIANGLE, 'c = apollonius(A, B, 2)\nX = on(c, 1/3)\n', claim));

  it('a point of the circle has XA = 2·XB, exactly', () => {
    const doc = figure('claim XA/XB = 2\n');
    const id = doc.claims[0]?.id ?? -1;
    expect(evalClaim(doc, id, registry)).toMatchObject({ value: 'true' });
  });

  it('a wrong ratio is false', () => {
    const doc = figure('claim XA/XB = 3\n');
    expect(evalClaim(doc, doc.claims[0]?.id ?? -1, registry)).toMatchObject({ value: 'false' });
  });

  it('a claim that calls a command keeps its own words', () => {
    const doc = figure('claim concyclic(X, apollonius.P(A, B), apollonius.P(A, B), B)\n');
    const v = evalClaim(doc, doc.claims[0]?.id ?? -1, registry);
    expect(v.value === 'undefined' ? v.reason : v.value).toContain('apollonius.P(A, B)');
  });
});

describe('writing a command', () => {
  it('needs no kind for an input named like a point', () => {
    same(
      'command half(A, B)\n  result X = midpoint(A, B)\nend\n',
      'command half(A: point, B: point)\n  result X = midpoint(A, B)\nend\n',
    );
  });

  it('gives its last step when none is marked', () => {
    same(
      'command half(A, B)\n  X = midpoint(A, B)\nend\n',
      'command half(A, B)\n  result X = midpoint(A, B)\nend\n',
    );
  });

  it('keeps comments, styles and the description', () => {
    const t = text(
      `# above
command half(A: point, k: number = -1/2) "half"  # head
  # before the step
  result c = circle(A, 2 - k) [color=red, width=2]  # after it
  # before the end
end  # last
`,
    );
    expect(print(parseOk(t))).toBe(t);
  });

  it('takes a command defined above it', () => {
    const doc = parseOk(
      text(
        MEDIAL,
        'command w(A, B, C)\n  X, Y, Z = medial(A, B, C)\n  result c = circumcircle(X, Y, Z)\nend\n',
        TRIANGLE,
        'c = w(A, B, C)\nn = ninepoint_circle(A, B, C)\n',
      ),
    );
    expect(valueOf(doc, 'c')).toBe(valueOf(doc, 'n'));
  });
});

describe('a mistake gets one clear message', () => {
  const wrong: readonly (readonly [string, string, string])[] = [
    ['no kind', 'command a(k)\n  X = k\nend\n', 'say what k is'],
    ['no end', 'command a(A)\n  X = A\n', 'the command a has no end'],
    ['a stray end', 'end\n', 'there is no command to end here'],
    ['a stray result', 'result A = (0, 0)\n', '"result" belongs inside a command'],
    [
      "a tool's name",
      'command midpoint(A)\n  X = midpoint(A, A)\nend\n',
      '"midpoint" is already a word of the language: choose another name',
    ],
    [
      'a claim inside',
      'command a(A, B)\n  claim collinear(A, B, A)\nend\n',
      'a command holds only steps',
    ],
    ['an unknown name', 'command a(A)\n  X = foot(A, l)\nend\n', 'unknown name "l"'],
    [
      'a default before an input without one',
      'command a(k: number = 2, A: point)\n  c = circle(A, k)\nend\n',
      'A comes after k, which has a default: put it before',
    ],
    [
      'too few names for the results',
      `${MEDIAL}${TRIANGLE}D, E = medial(A, B, C)\n`,
      'medial gives 3 results, not 2',
    ],
  ];
  for (const [name, t, message] of wrong)
    it(name, () => {
      expect(messages(t)[0]).toContain(message);
    });

  it('something to drag belongs in the figure', () => {
    expect(messages('command a(A)\n  X = (1, 2)\nend\n')[0]).toContain('add an input to a instead');
  });

  it('a command cannot use itself', () => {
    expect(messages('command a(A)\n  X = a(A)\nend\n').length).toBeGreaterThan(0);
  });

  it('a use of a broken command points at the command', () => {
    expect(messages(`command a(A)\n  X = foot(A, l)\nend\n${TRIANGLE}D = a(A)\n`)).toContainEqual(
      expect.stringContaining('the command a has an error'),
    );
  });

  it('a wrong argument is refused like any tool’s', () => {
    expect(messages(`${APOLLONIUS}${TRIANGLE}c = apollonius(A, 2, 2)\n`).length).toBe(1);
  });
});
