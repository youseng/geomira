/** Making a command from a drawing (ADR-0280). */
import { describe, expect, it } from 'vitest';
import { parse } from '../src/parse';
import { print } from '../src/print';
import type { CommandDef, Document } from '@geomira/kernel/document';
import {
  askForNumber,
  askForStep,
  commandClosure,
  fixedNumbers,
  makeCommand,
  type Made,
} from '@geomira/kernel/command-make';
import { createRegistry } from '@geomira/kernel/registry';

const registry = createRegistry();
const read = (text: string): Document => {
  const r = parse(`@version 1\n${text}`, registry);
  expect(r.diagnostics).toEqual([]);
  return r.doc;
};
const id = (doc: Document, name: string): number => {
  const o = doc.objects.find((x) => x.name === name);
  if (o === undefined) throw new Error(`no ${name}`);
  return o.id;
};
const made = (m: Made): CommandDef => {
  if (!m.ok) throw new Error(m.error);
  return m.def;
};
/** The lines of a command, and that they read back. */
const lines = (def: CommandDef, before: readonly CommandDef[] = []): string[] => {
  const doc: Document = { ...read(''), commands: [...before, def] };
  const text = print(doc);
  expect(parse(text, registry).diagnostics).toEqual([]);
  const all = text.trimEnd().split('\n');
  return all.slice(all.findIndex((l) => l.startsWith(`command ${def.name}(`)));
};

const FIGURE = `A = (0, 0)
B = (4, 0)
C = (1, 3)
D = (9, 9)
M = midpoint(B, C) [hidden]
N = midpoint(C, A) [color=red]
c = circumcircle(A, B, C) [color=blue, label="k"]
l = line(M, N)
k = 1/2
P = divide(A, B, k)
G = on(c, 1/3)
Q = midpoint(G, A)
`;

describe('makeCommand', () => {
  const doc = read(FIGURE);
  const make = (names: string[], ask: string[] = []) =>
    makeCommand(
      doc,
      registry,
      'mine',
      names.map((n) => id(doc, n)),
      ask.map((n) => id(doc, n)),
    );

  it('asks for what can be dragged and builds the rest', () => {
    expect(lines(made(make(['l'])))).toEqual([
      'command mine(A: point, B: point, C: point)',
      '  M = midpoint(B, C)',
      '  N = midpoint(C, A)',
      '  result l = line(M, N)',
      'end',
    ]);
  });

  it('gives several results with their colours, not their labels or places', () => {
    expect(lines(made(make(['c', 'N'])))).toEqual([
      'command mine(A: point, B: point, C: point)',
      '  result N = midpoint(C, A) [color=red]',
      '  result c = circumcircle(A, B, C) [color=blue]',
      'end',
    ]);
  });

  it('asks for an object instead of building it', () => {
    expect(lines(made(make(['l'], ['M', 'N'])))).toEqual([
      'command mine(M: point, N: point)',
      '  result l = line(M, N)',
      'end',
    ]);
  });

  it('asks for a number of the figure last, with its value', () => {
    expect(lines(made(make(['P'])))[0]).toBe('command mine(A: point, B: point, k: number = 1/2)');
  });

  it('asks for a point that slides on a curve: it is dragged', () => {
    expect(lines(made(make(['Q'])))[0]).toBe('command mine(A: point, G: point)');
  });

  it('builds what is asked for a second time as the figure has it', () => {
    const def = made(make(['l']));
    const uses = { ...doc, commands: [def] };
    const text = `${print(uses)}m = mine(A, B, C)\n`;
    expect(parse(text, registry).diagnostics).toEqual([]);
  });

  it('refuses nothing chosen, an object to drag, and a name that is a tool', () => {
    expect(make([])).toEqual({ ok: false, error: 'choose what the tool makes' });
    expect(make(['A'])).toMatchObject({
      ok: false,
      error: expect.stringContaining('A is not') as string,
    });
    const taken = makeCommand(doc, registry, 'line', [id(doc, 'l')]);
    expect(taken.ok).toBe(false);
  });

  it('refuses an input no command asks for, by its name', () => {
    const d = read(
      'A = (0, 0)\nB = (1, 0)\nl = line(A, B)\nT = reflect(l)\nC = (3, 4)\nX = apply(T, C)\n',
    );
    const r = makeCommand(d, registry, 'mine', [id(d, 'X')], [id(d, 'T')]);
    expect(r).toMatchObject({ ok: false, error: expect.stringContaining('T') as string });
  });
});

describe('changing a definition one choice at a time', () => {
  const doc = read(FIGURE);
  const def = made(makeCommand(doc, registry, 'mine', [id(doc, 'l')]));

  it('asks for a step, and forgets what only that step needed', () => {
    const one = made(askForStep(def, 0, registry, doc));
    expect(lines(one)).toEqual([
      'command mine(A: point, C: point, M: point)',
      '  N = midpoint(C, A)',
      '  result l = line(M, N)',
      'end',
    ]);
    expect(askForStep(def, 2, registry, doc).ok).toBe(false);
    expect(askForStep(def, 9, registry, doc).ok).toBe(false);
  });

  it('asks for a number that was fixed', () => {
    const d = read('A = (0, 0)\nB = (3, 0)\nP = divide(A, B, 2/3)\nc = circle(P, 1)\n');
    const c = made(makeCommand(d, registry, 'mine', [id(d, 'c')]));
    const numbers = fixedNumbers(c);
    expect(numbers.map((n) => [n.step, n.at])).toEqual([
      [0, 0],
      [1, 0],
    ]);
    const [first] = numbers;
    if (first === undefined) throw new Error('no number');
    expect(lines(askForNumber(c, first, 'k'))).toEqual([
      'command mine(A: point, B: point, k: number = 2/3)',
      '  P = divide(A, B, k)',
      '  result c = circle(P, 1)',
      'end',
    ]);
  });

  it('knows which commands a command is built from', () => {
    const d = read(`command a(A: point, B: point)
  result M = midpoint(A, B)
end
command b(A: point, B: point)
  result N = a(A, a.M(A, B))
end
command third(A: point)
  result X = translate(A, A, A)
end
`);
    const all = d.commands ?? [];
    expect(commandClosure(all, 'b').map((x) => x.name)).toEqual(['a', 'b']);
    expect(commandClosure(all, 'third').map((x) => x.name)).toEqual(['third']);
    expect(commandClosure(all, 'x')).toEqual([]);
  });

  it('the numbers of a formula with a variable are not offered; those beside it are', () => {
    const c = read(
      [
        'command f(A: point, B: point, k: number = 2)',
        '  P = divide(A, B, k / (1 + k))',
        '  result c = circle(P, 1 + 2)',
        '  Q = divide(A, B, 1/3)',
        'end',
      ].join('\n'),
    ).commands?.[0];
    if (c === undefined) throw new Error('no command');
    const offered = fixedNumbers(c).map((n) => n.step);
    expect(offered).not.toContain(0);
    expect(offered).toContain(2);
  });
});
