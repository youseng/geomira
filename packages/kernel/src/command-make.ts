/**
 * A command from a drawing (ADR-0279, second stage): the chosen objects are its results, what
 * they are built from becomes its steps, and what can be dragged becomes its inputs. The other
 * functions change such a definition one choice at a time: ask for an object instead of building
 * it, or ask for a number instead of fixing it.
 */
import { FIGURE_ONLY, commandProblem, commandStyle, neededSteps, stepTool } from './command';
import { freshName } from './command-expand';
import { commandRows } from './command-loop';
import { objectKinds } from './derived';
import {
  INPUT_KINDS,
  type CommandDef,
  type CommandInput,
  type CommandStep,
  type Document,
  type DocObject,
  type InputKind,
  type Style,
} from './document';
import { mapExpr, ref, refsOf, type Expr, type LitExpr } from './expr';
import { isUserName } from './names';
import type { Registry } from './registry-type';
import { ARITHMETIC_TOOLS } from './tools/arithmetic';
import type { ValueKind } from './value';

export type Made =
  { readonly ok: true; readonly def: CommandDef } | { readonly ok: false; readonly error: string };

const fail = (error: string): Made => ({ ok: false, error });

/** The one input kind of an object whose kind is certain. */
function kindOf(kinds: readonly ValueKind[] | undefined): InputKind | undefined {
  const [only, other] = kinds ?? [];
  return other === undefined ? INPUT_KINDS.find((k) => k === only) : undefined;
}

/** Whether an expression holds something only a figure has: a place to drag, a trace. */
function figureOnly(e: Expr, registry: Registry): boolean {
  let found = false;
  mapExpr(e, ref, (name) => {
    const spec = registry.get(name);
    found ||= spec === undefined || spec.input === true || FIGURE_ONLY.includes(name);
    return name;
  });
  return found;
}

/** The style a use of the command gets: the object's, without what belongs to its place. */
function resultStyle(style: Style): Style {
  const { hidden, noimage, label, labelAngle, labelDist, ...rest } = style;
  return [hidden, noimage, label, labelAngle, labelDist].every((x) => x === undefined)
    ? style
    : rest;
}

interface Parts {
  readonly inputs: readonly DocObject[];
  readonly steps: readonly DocObject[];
}

/** What the results are built from, down to what can be dragged or is asked for. */
function partsOf(
  doc: Document,
  results: readonly number[],
  ask: ReadonlySet<number>,
  registry: Registry,
): Parts {
  const byId = new Map(doc.objects.map((o) => [o.id, o]));
  const [inputs, steps] = [new Set<number>(), new Set<number>()];
  const open = [...results];
  for (let id = open.pop(); id !== undefined; id = open.pop()) {
    const o = byId.get(id);
    if (o === undefined || inputs.has(id) || steps.has(id)) continue;
    const refs = refsOf(o.def);
    if (ask.has(id) || refs.length === 0 || figureOnly(o.def, registry)) inputs.add(id);
    else {
      steps.add(id);
      open.push(...refs);
    }
  }
  return {
    inputs: doc.objects.filter((o) => inputs.has(o.id)),
    steps: doc.objects.filter((o) => steps.has(o.id)),
  };
}

function inputsOf(doc: Document, objects: readonly DocObject[], registry: Registry) {
  const kinds = objectKinds(doc, registry);
  const out: { readonly id: number; readonly input: CommandInput }[] = [];
  for (const o of objects) {
    const kind = kindOf(kinds.get(o.id));
    if (kind === undefined)
      return `a tool cannot ask for ${o.name}: only points, lines, circles, conics, polygons and numbers`;
    const input = { name: o.name, kind };
    out.push({ id: o.id, input: o.def.kind === 'lit' ? { ...input, value: o.def } : input });
  }
  // The inputs with a default come last (command.ts).
  const optional = (x: { readonly input: CommandInput }): number => (x.input.value ? 1 : 0);
  return out.sort((a, b) => optional(a) - optional(b));
}

/**
 * The command `name` that makes the objects `results` of a figure as they are made there. `ask`:
 * objects to ask for although they are built from others. Degenerate: no result, a result that
 * can be dragged itself, an input of a kind no command asks for, or a definition the kernel
 * refuses (command.ts) → the reason.
 */
export function makeCommand(
  doc: Document,
  given: Registry,
  name: string,
  results: readonly number[],
  ask: readonly number[] = [],
): Made {
  const registry = given.forDocument(doc);
  if (results.length === 0) return fail('choose what the tool makes');
  const parts = partsOf(doc, results, new Set(ask), registry);
  const free = parts.inputs.find((o) => results.includes(o.id));
  if (free !== undefined)
    return fail(`${free.name} is not built from other objects: choose something that is`);
  const inputs = inputsOf(doc, parts.inputs, registry);
  if (typeof inputs === 'string') return fail(inputs);
  const ids = [...inputs.map((x) => x.id), ...parts.steps.map((o) => o.id)];
  const local = new Map(ids.map((id, i) => [id, i + 1]));
  const taken = new Set(doc.objects.map((o) => o.name));
  const steps = parts.steps.map((o): CommandStep => {
    const own = isUserName(o.name) ? o.name : freshName(o.name.replace(/\*+$/u, ''), taken);
    taken.add(own);
    const result = results.includes(o.id);
    const style = { ...commandStyle(doc.commands, o.def), ...o.style };
    return {
      name: own,
      def: mapExpr(o.def, (id) => ref(local.get(id) ?? 0)),
      result,
      style: result ? resultStyle(style) : {},
    };
  });
  const def: CommandDef = { name, inputs: inputs.map((x) => x.input), steps };
  const why = commandProblem(def, (n) => registry.get(n));
  return why === undefined ? { ok: true, def } : fail(why);
}

/** The definition with inputs and steps renumbered: `order` lists the old local ids kept. */
function renumbered(
  def: CommandDef,
  inputs: readonly (readonly [number, CommandInput])[],
  steps: readonly (readonly [number, CommandStep])[],
): CommandDef {
  const local = new Map([...inputs, ...steps].map(([old], i) => [old, i + 1]));
  return {
    ...def,
    inputs: inputs.map(([, x]) => x),
    steps: steps.map(([, s]) => ({
      ...s,
      def: mapExpr(s.def, (id) => ref(local.get(id) ?? 0)),
    })),
  };
}

/**
 * The definition that asks for step `j` instead of building it: what only that step needed goes.
 * Degenerate: a missing step, a result, or a step whose kind no command asks for → the reason.
 */
export function askForStep(def: CommandDef, j: number, given: Registry, before: Document): Made {
  const step = def.steps[j];
  if (step === undefined) return fail('there is no such step');
  if (step.result) return fail(`${step.name} is what the tool makes`);
  if (def.loops !== undefined)
    return fail(`${def.name} repeats its steps: change its text instead`);
  const commands = [...(before.commands ?? []).filter((c) => c.name !== def.name), def];
  const spec = given.forDocument({ commands }).get(stepTool(def, j));
  const kind = kindOf(spec?.outputKinds);
  if (kind === undefined) return fail(`a tool cannot ask for ${step.name}`);
  const n = def.inputs.length;
  const cut = n + j + 1;
  const without = {
    ...def,
    steps: def.steps.map((s, i) => (i === j ? { ...s, def: ref(cut) } : s)),
  };
  const kept = new Set(
    def.steps.flatMap((s, i) => (s.result ? neededSteps(without, i) : [])).filter((i) => i !== j),
  );
  const used = new Set([...kept].flatMap((i) => refsOf(def.steps[i]?.def ?? ref(0))));
  const wasUsed = new Set(def.steps.flatMap((s) => refsOf(s.def)));
  const inputs = def.inputs.flatMap((x, i): (readonly [number, CommandInput])[] =>
    used.has(i + 1) || !wasUsed.has(i + 1) ? [[i + 1, x]] : [],
  );
  const first = inputs.findIndex(([, x]) => x.value !== undefined);
  inputs.splice(first < 0 ? inputs.length : first, 0, [cut, { name: step.name, kind }]);
  const steps = def.steps.flatMap((s, i): (readonly [number, CommandStep])[] =>
    kept.has(i) ? [[n + i + 1, s]] : [],
  );
  return { ok: true, def: renumbered(def, inputs, steps) };
}

export interface FixedNumber {
  /** The step it is in (0-based), and which number of that step it is. */
  readonly step: number;
  readonly at: number;
  readonly value: LitExpr;
}

/** The numbers in an expression replaced in reading order by what `change` gives. */
function mapNumbers(e: Expr, change: (value: LitExpr, at: number) => Expr): Expr {
  let at = 0;
  const go = (x: Expr): Expr => {
    if (x.kind === 'lit') {
      at += 1;
      return change(x, at - 1);
    }
    return x.kind === 'call' ? { ...x, args: x.args.map(go) } : x;
  };
  return go(e);
}

/** Where the numbers of a formula with a variable are: the 1 of k / (1 + k) is part of the formula. */
function inFormula(e: Expr, start = 0): { readonly next: number; readonly at: readonly number[] } {
  if (e.kind === 'lit') return { next: start + 1, at: [] };
  if (e.kind !== 'call') return { next: start, at: [] };
  let next = start;
  const at: number[] = [];
  for (const a of e.args) {
    const inner = inFormula(a, next);
    next = inner.next;
    at.push(...inner.at);
  }
  if (!ARITHMETIC_TOOLS.some((t) => t.id === e.tool) || refsOf(e).length === 0) return { next, at };
  return { next, at: Array.from({ length: next - start }, (_, k) => start + k) };
}

/**
 * The numbers fixed in the steps of a command, that it could ask for instead: not those of
 * selectors, which belong to the choice, nor those of a formula with a variable. A repeated step
 * counts once.
 */
export function fixedNumbers(def: CommandDef): readonly FixedNumber[] {
  return commandRows(def).flatMap(({ step: s, at: step }) => {
    const formula = inFormula(s.def).at;
    const out: FixedNumber[] = [];
    mapNumbers(s.def, (value, at) => {
      if (!formula.includes(at)) out.push({ step, at, value });
      return value;
    });
    return out;
  });
}

/** Whether step `i` is step `j`, or the same one in another round of its loop. */
function sameRow(def: CommandDef, i: number, j: number): boolean {
  const loop = def.loops?.find((l) => j >= l.first && j < l.first + l.size * l.times);
  if (loop === undefined || i < loop.first || i >= loop.first + loop.size * loop.times)
    return i === j;
  return (i - j) % loop.size === 0;
}

/** The definition that asks for one of its numbers, by default the number it was. */
export function askForNumber(def: CommandDef, n: FixedNumber, name: string): CommandDef {
  const id = def.inputs.length + 1;
  const inputs = [
    ...def.inputs.map((x, i) => [i + 1, x] as const),
    [0, { name, kind: 'number', value: n.value }] as const,
  ];
  const steps = def.steps.map((s, i): readonly [number, CommandStep] => [
    id + i,
    sameRow(def, i, n.step)
      ? { ...s, def: mapNumbers(s.def, (v, at) => (at === n.at ? ref(0) : v)) }
      : s,
  ]);
  return renumbered(def, inputs, steps);
}

/** The command `name` of `commands` after the ones it is built from, in order ([] without it). */
export function commandClosure(commands: readonly CommandDef[], name: string): CommandDef[] {
  const needed = new Set([name]);
  for (const c of [...commands].reverse()) {
    if (!needed.has(c.name)) continue;
    for (const s of c.steps)
      mapExpr(s.def, ref, (tool) => {
        needed.add(tool.split('.')[0] ?? tool);
        return tool;
      });
  }
  return commands.some((c) => c.name === name) ? commands.filter((c) => needed.has(c.name)) : [];
}
