/** Commands in the kernel (ADR-0279): what is a valid definition, and the edits. */
import { describe, expect, it } from 'vitest';
import { fromInteger } from '@geomira/num/rational';
import { commandProblem, commandSize } from '../src/command';
import { applyDocEdit, type DocEdit } from '../src/doc-edit';
import { emptyDocument, type CommandDef, type Document } from '../src/document';
import { call, lit, ref, type Expr } from '../src/expr';
import { checkInvariants } from '../src/invariants';
import {
  MAX_COMMAND_CALLS,
  MAX_COMMAND_INPUTS,
  MAX_COMMAND_STEPS,
  MAX_COMMANDS,
} from '../src/limits';
import { createRegistry } from '../src/registry';
import { formatExpr } from '../src/selector';

const registry = createRegistry();
const num = (n: number): Expr => lit(fromInteger(n), String(n));

const point = (name: string) => ({ name, kind: 'point' as const });
const step = (name: string, def: Expr, result = false) => ({ name, def, result, style: {} });

/** The midpoint of the midpoint: M is a helper. */
const QUARTER: CommandDef = {
  name: 'quarter',
  inputs: [point('A'), point('B')],
  steps: [
    step('M', call('midpoint', [ref(1), ref(2)])),
    step('N', call('midpoint', [ref(1), ref(3)]), true),
  ],
};

function apply(doc: Document, e: DocEdit): Document {
  const r = applyDocEdit(doc, registry, e);
  if (!r.ok) throw new Error(r.error);
  expect(checkInvariants(r.doc)).toEqual([]);
  return r.doc;
}
function refusal(doc: Document, e: DocEdit): string {
  const r = applyDocEdit(doc, registry, e);
  if (r.ok) throw new Error('the edit was applied');
  return r.error;
}
const names = (doc: Document) => (id: number) => doc.objects.find((o) => o.id === id)?.name;
const written = (doc: Document) =>
  doc.objects.map((o) => `${o.name} = ${formatExpr(o.def, names(doc))}`);

function figure(): Document {
  let doc = apply(emptyDocument(), { kind: 'setCommand', def: QUARTER });
  for (const [name, x] of [
    ['A', 0],
    ['B', 4],
  ] as const)
    doc = apply(doc, {
      kind: 'add',
      object: { name, def: call('point', [num(x), num(0)]) },
    });
  return apply(doc, { kind: 'add', object: { name: 'Q', def: call('quarter', [ref(1), ref(2)]) } });
}

describe('commandProblem', () => {
  const why = (def: CommandDef) => commandProblem(def, (n) => registry.get(n));

  it('accepts a definition over its inputs and earlier steps', () => {
    expect(why(QUARTER)).toBeUndefined();
    expect(commandSize(QUARTER, (n) => registry.get(n))).toBe(2);
  });

  it.each<[string, Partial<CommandDef>, RegExp]>([
    ['a point name', { name: 'Q' }, /starts with a small letter/u],
    ['a tool name', { name: 'midpoint' }, /already a word/u],
    ['a selector name', { name: 'near' }, /already a word/u],
    ['no input', { inputs: [] }, /needs an input/u],
    ['no step', { steps: [] }, /gives nothing/u],
    ['no result', { steps: [step('M', call('midpoint', [ref(1), ref(2)]))] }, /gives nothing/u],
    ['a name twice', { inputs: [point('A'), point('A')] }, /defined twice/u],
    ['a later step', { steps: [step('M', call('midpoint', [ref(1), ref(3)]), true)] }, /earlier/u],
    ['a free point', { steps: [step('M', call('point', [num(1), num(1)]), true)] }, /to drag/u],
    ['an unknown tool', { steps: [step('M', call('nope', [ref(1)]), true)] }, /unknown tool/u],
    [
      'a tool of the figure’s objects',
      { steps: [step('M', call('condition_path', [ref(1)]), true)] },
      /objects of a figure/u,
    ],
    [
      'too many inputs',
      {
        inputs: Array.from({ length: MAX_COMMAND_INPUTS + 1 }, (_, i) => point(`A_${String(i)}`)),
      },
      /more than/u,
    ],
    [
      'too many steps',
      {
        steps: Array.from({ length: MAX_COMMAND_STEPS + 1 }, (_, i) =>
          step(`M_${String(i)}`, call('midpoint', [ref(1), ref(2)]), true),
        ),
      },
      /more than/u,
    ],
  ])('refuses %s', (_, change, message) => {
    expect(why({ ...QUARTER, ...change })).toMatch(message);
  });

  it('refuses a default on anything but a number', () => {
    const value = { kind: 'lit' as const, value: fromInteger(2), text: '2' };
    expect(why({ ...QUARTER, inputs: [point('A'), { ...point('B'), value }] })).toMatch(
      /only numbers can/u,
    );
  });

  it('bounds what one use constructs, through the commands inside', () => {
    const commands: CommandDef[] = [];
    for (let i = 0; i < 12; i += 1) {
      const inner = i === 0 ? 'midpoint' : `c${String(i - 1)}`;
      commands.push({
        name: `c${String(i)}`,
        inputs: [point('A'), point('B')],
        steps: [
          step('M', call(inner, [ref(1), ref(2)])),
          step('N', call(inner, [ref(1), ref(3)]), true),
        ],
      });
    }
    const own = registry.forDocument({ commands });
    expect(2 ** 10).toBeLessThanOrEqual(MAX_COMMAND_CALLS);
    expect(own.get('c9')).toBeDefined();
    expect(own.get('c10')).toBeUndefined();
  });
});

describe('the registry of a figure', () => {
  it('has the figure’s commands and leaves the shared registry alone', () => {
    const own = registry.forDocument(figure());
    expect(own.get('quarter')?.command?.step).toBe(1);
    expect(own.get('quarter.M')?.command?.step).toBe(0);
    expect(own.tools.map((t) => t.name)).toContain('quarter');
    expect(own.tools.map((t) => t.name)).not.toContain('quarter.M');
    expect(registry.get('quarter')).toBeUndefined();
    expect(own.forDocument(emptyDocument()).get('quarter')).toBeUndefined();
  });
});

describe('editing commands', () => {
  it('refuses a second one of the same name, and more than the most a figure holds', () => {
    expect(refusal(figure(), { kind: 'setCommand', def: QUARTER })).toMatch(/already a command/u);
    let doc = emptyDocument();
    for (let i = 0; i < MAX_COMMANDS; i += 1)
      doc = { ...doc, commands: [...(doc.commands ?? []), { ...QUARTER, name: `q${String(i)}` }] };
    expect(refusal(doc, { kind: 'setCommand', def: QUARTER })).toMatch(/at most/u);
  });

  it('changes every use at once', () => {
    const steps = [step('N', call('midpoint', [ref(1), ref(2)]), true)];
    const doc = apply(figure(), {
      kind: 'setCommand',
      def: { ...QUARTER, steps },
      was: 'quarter',
    });
    expect(doc.commands).toEqual([{ ...QUARTER, steps }]);
    expect(doc.objects).toEqual(figure().objects);
  });

  it('renames its uses with it', () => {
    const doc = apply(figure(), {
      kind: 'setCommand',
      def: { ...QUARTER, name: 'fourth' },
      was: 'quarter',
    });
    expect(written(doc)).toEqual(['A = point(0, 0)', 'B = point(4, 0)', 'Q = fourth(A, B)']);
  });

  it('refuses a definition a use no longer fits', () => {
    const def = { ...QUARTER, inputs: [point('A'), point('B'), point('C')] };
    const steps = [step('N', call('midpoint', [ref(1), ref(2)]), true)];
    expect(
      refusal(figure(), { kind: 'setCommand', def: { ...def, steps }, was: 'quarter' }),
    ).toMatch(/^Q uses quarter/u);
  });

  it('deletes a command only when nothing uses it', () => {
    expect(refusal(figure(), { kind: 'removeCommand', name: 'quarter' })).toMatch(/used by Q/u);
    expect(refusal(figure(), { kind: 'removeCommand', name: 'other' })).toMatch(/no command/u);
    const empty = apply(emptyDocument(), { kind: 'setCommand', def: QUARTER });
    expect('commands' in apply(empty, { kind: 'removeCommand', name: 'quarter' })).toBe(false);
  });

  it('writes one use out as ordinary objects', () => {
    const doc = apply(figure(), { kind: 'expandCommand', id: 3 });
    expect(written(doc)).toEqual([
      'A = point(0, 0)',
      'B = point(4, 0)',
      'M = midpoint(A, B)',
      'Q = midpoint(A, M)',
    ]);
    expect(refusal(doc, { kind: 'expandCommand', id: 3 })).toMatch(/uses no command/u);
    expect(refusal(doc, { kind: 'expandCommand', id: 99 })).toMatch(/no object/u);
  });
});
