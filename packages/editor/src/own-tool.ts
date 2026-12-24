/**
 * The figure's commands and the user's own (ADR-0279) as GUI tools: one tool, `own`, whose steps,
 * numbers and results come from the definition in the tool state. A definition the figure does not
 * have yet joins it with the first use, in the same history entry; the figure's own version of a
 * name always wins, so a figure is never changed by what a browser remembers.
 */
import { resultSteps, stepTool } from '@geomira/kernel/command';
import { commandClosure } from '@geomira/kernel/command-make';
import type { CommandDef, CommandInput, Document } from '@geomira/kernel/document';
import { call, lit, ref, type Expr } from '@geomira/kernel/expr';
import { parseRational } from '@geomira/num/rational';
import { assertNever } from '@geomira/num/assert';
import { litText } from '@geomira/lang/print-expr';
import { isPointName } from '@geomira/kernel/names';
import { freshName } from './names';
import type { EditorEnv, EditorState } from './state';
import { envFor } from './state';
import type { OwnTool } from './tool-state';
import type { PickKind, ToolStep, ToolUI } from './tool-ui';
import { toolUI } from './tools';

/** The number a number input without a default starts with. */
const FIRST_NUMBER = '2';

/** The definitions an own tool runs on, in order, itself last: the figure's when it has them. */
export function ownCommands(doc: Document, own: OwnTool): readonly CommandDef[] {
  const inFigure = commandClosure(doc.commands ?? [], own.name);
  return inFigure.length > 0 ? inFigure : own.commands;
}

/** The definition an own tool builds with. */
export function ownDefinition(doc: Document, own: OwnTool | undefined): CommandDef | undefined {
  return own === undefined ? undefined : ownCommands(doc, own).find((c) => c.name === own.name);
}

/** The environment in which the own tool's calls have a meaning, before it is in the figure too. */
export function ownEnv(state: EditorState, env: EditorEnv): EditorEnv {
  const { own } = state.toolState;
  if (own === undefined || state.doc.commands?.some((c) => c.name === own.name) === true)
    return envFor(state.doc, env);
  const registry = env.registry.forDocument({ commands: own.commands });
  return { ...env, registry };
}

function pickOf(kind: CommandInput['kind']): PickKind | undefined {
  switch (kind) {
    case 'point':
    case 'line':
    case 'circle':
    case 'conic':
    case 'polygon':
      return kind;
    case 'number':
      return undefined;
    default:
      return assertNever(kind, 'input kind');
  }
}

/** "Makes c from A, B and k." */
function defaultHelp(def: CommandDef): string {
  const list = (names: readonly string[]) =>
    names.length < 2
      ? (names[0] ?? '')
      : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1] ?? ''}`;
  const made = list(resultSteps(def).map((j) => def.steps[j]?.name ?? ''));
  const from = list(def.inputs.map((i) => i.name));
  return from === '' ? `Makes ${made}.` : `Makes ${made} from ${from}.`;
}

/** A command as a GUI tool: its objects are picked in order, its numbers typed. */
export function ownUI(def: CommandDef): ToolUI {
  const steps = def.inputs.flatMap((i): ToolStep[] => {
    const pick = pickOf(i.kind);
    return pick === undefined ? [] : [{ pick, prompt: `${i.kind} ${i.name}` }];
  });
  return {
    id: 'own',
    label: def.name,
    key: '',
    help: def.about ?? defaultHelp(def),
    steps,
    build: { kind: 'own', form: `${def.name}(${def.inputs.map((i) => i.name).join(', ')})` },
  };
}

/** The active tool: one of the table (tools.ts), or the definition in the tool state. */
export function activeTool(state: EditorState): ToolUI | undefined {
  if (state.tool !== 'own') return toolUI(state.tool);
  const def = ownDefinition(state.doc, state.toolState.own);
  return def === undefined ? undefined : ownUI(def);
}

export interface OwnNumber {
  readonly name: string;
  /** What its field shows: what was typed, else the default. */
  readonly text: string;
}

function numberText(input: CommandInput, own: OwnTool): string {
  const { [input.name]: typed } = own.numbers;
  return typed ?? (input.value === undefined ? FIRST_NUMBER : litText(input.value));
}

/** The numbers the active own tool asks for, in order (none for the other tools). */
export function ownNumbers(state: EditorState): readonly OwnNumber[] {
  const { own } = state.toolState;
  const def = state.tool === 'own' ? ownDefinition(state.doc, own) : undefined;
  if (own === undefined || def === undefined) return [];
  return def.inputs.flatMap((i) =>
    i.kind === 'number' ? [{ name: i.name, text: numberText(i, own) }] : [],
  );
}

/** What a typed number stands for: a number, or a number of the figure by its name. */
function numberArg(state: EditorState, name: string, text: string): Expr | string {
  const t = text.trim();
  const o = state.doc.objects.find((x) => x.name === t);
  if (o !== undefined && state.values.values.get(o.id)?.kind === 'number') return ref(o.id);
  const r = parseRational(t.replace(/°$/u, ''));
  return r.ok
    ? lit(r.value, t.replace(/°$/u, ''))
    : `${name}: type a number, or the name of a number in the figure`;
}

/**
 * The calls the own tool builds from complete picks, one per result, each with the name its step
 * has; numbers left at their default at the end of the inputs are left out, so a use follows a
 * changed default. Degenerate: a number that is not one → the reason.
 */
export function ownCalls(
  state: EditorState,
  picks: readonly number[],
): readonly { readonly def: Expr; readonly name: string }[] | string {
  const { own } = state.toolState;
  const command = ownDefinition(state.doc, own);
  if (own === undefined || command === undefined) return 'this tool is gone';
  const args: Expr[] = [];
  let kept = 0;
  const objects = [...picks];
  for (const i of command.inputs) {
    const id = i.kind === 'number' ? undefined : objects.shift();
    const arg = id === undefined ? numberArg(state, i.name, numberText(i, own)) : ref(id);
    if (typeof arg === 'string') return arg;
    args.push(arg);
    if (i.value === undefined || own.numbers[i.name] !== undefined) kept = args.length;
  }
  return resultSteps(command).map((j, at) => ({
    def: call(at === 0 ? command.name : stepTool(command, j), args.slice(0, kept)),
    name: command.steps[j]?.name ?? '',
  }));
}

/** The name of result `i`: its step's when free, else a fresh one that is no other result's. */
export function resultName(
  doc: Document,
  calls: readonly { readonly name: string }[],
  i: number,
  tool: string,
): string | undefined {
  const name = calls[i]?.name ?? tool;
  if (!doc.objects.some((o) => o.name === name)) return name;
  if (!isPointName(name)) return undefined;
  return freshName(
    doc,
    'point',
    calls.map((c) => c.name),
  );
}

/** The definitions to add to the figure before the first use, or why they cannot be. */
export function missingCommands(doc: Document, own: OwnTool): readonly CommandDef[] | string {
  const have = new Set((doc.commands ?? []).map((c) => c.name));
  if (have.has(own.name)) return [];
  const other = own.commands.find((c) => have.has(c.name) && !sameAs(doc, c));
  return other === undefined
    ? own.commands.filter((c) => !have.has(c.name))
    : `this figure has another tool called ${other.name}: rename one of them first`;
}

function sameAs(doc: Document, c: CommandDef): boolean {
  const mine = doc.commands?.find((x) => x.name === c.name);
  return mine !== undefined && sameDefinition(mine, c);
}

/** Whether two definitions are written the same way. */
export function sameDefinition(a: CommandDef, b: CommandDef): boolean {
  const text = (d: CommandDef) =>
    JSON.stringify(d, (_, v: unknown) => (typeof v === 'bigint' ? `${String(v)}n` : v));
  return text(a) === text(b);
}
