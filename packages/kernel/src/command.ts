/**
 * Commands (ADR-0279): what makes a definition valid, and the tools it adds to a figure's
 * registry. A command is a named construction with inputs and steps; every step is an ordinary
 * expression over the inputs and the earlier steps, so a command can do whatever the built-in
 * tools and the commands before it can, and nothing else: there is no recursion, and one use
 * makes at most MAX_COMMAND_CALLS built-in calls.
 */
import { assertNever } from '@geomira/num/assert';
import type { CommandDef, Document, InputKind, Style } from './document';
import { refsOf, selectorExprs, type Expr } from './expr';
import {
  exprDepth,
  MAX_COMMAND_CALLS,
  MAX_COMMAND_INPUTS,
  MAX_COMMAND_STEPS,
  MAX_EXPR_DEPTH,
} from './limits';
import { nameProblem, isPointName } from './names';
import type { ToolSpec } from './tool';
import { capabilityKinds, type Capability, type ValueKind } from './value';

/** The local id of step `j` (0-based): the inputs come first. */
export function stepId(def: CommandDef, j: number): number {
  return def.inputs.length + j + 1;
}

/** The steps that step `target` is built from and itself, in order (0-based). */
export function neededSteps(def: CommandDef, target: number): number[] {
  const needed = new Set<number>([target]);
  for (let j = target; j >= 0; j -= 1) {
    const step = def.steps[j];
    if (step === undefined || !needed.has(j)) continue;
    for (const id of refsOf(step.def)) {
      const k = id - def.inputs.length - 1;
      if (k >= 0 && k < j) needed.add(k);
    }
  }
  return [...needed].sort((a, b) => a - b);
}

/** The capability an input of this kind asks of its argument. */
export function inputCapability(kind: InputKind): Capability {
  switch (kind) {
    case 'point':
      return 'point';
    case 'line':
      return 'linear';
    case 'circle':
      return 'round';
    case 'conic':
      return 'conic';
    case 'polygon':
      return 'polygon';
    case 'number':
      return 'number';
    default:
      return assertNever(kind, 'input kind');
  }
}

/** The name of step `j` as a tool: `apollonius.P`. */
export function stepTool(def: CommandDef, j: number): string {
  return `${def.name}.${def.steps[j]?.name ?? '?'}`;
}

/** The step that `name(…)` gives: the first result. */
export function mainStep(def: CommandDef): number {
  return Math.max(
    0,
    def.steps.findIndex((s) => s.result),
  );
}

/** The results, in order (0-based steps). */
export function resultSteps(def: CommandDef): number[] {
  return def.steps.flatMap((s, j) => (s.result ? [j] : []));
}

/**
 * The style an object takes from the command that makes it: its step's, without `hidden` and
 * `noimage` (an object of the figure is there to be seen). Not a call of a command → {}.
 */
export function commandStyle(commands: Document['commands'], e: Expr): Style {
  if (commands === undefined || e.kind !== 'call') return {};
  const [name, step] = e.tool.split('.');
  const def = commands.find((c) => c.name === name);
  if (def === undefined) return {};
  const j = step === undefined ? mainStep(def) : def.steps.findIndex((s) => s.name === step);
  const { hidden, noimage, ...style } = def.steps[j]?.style ?? {};
  return hidden === undefined && noimage === undefined ? (def.steps[j]?.style ?? {}) : style;
}

/** Words that already mean something where a call stands (selectors, statements). */
const RESERVED: readonly string[] = Object.freeze([
  ...['same_side', 'opposite_side', 'on_arc', 'not_on_arc', 'between', 'inside', 'outside'],
  ...['near', 'far_from', 'along', 'orient', 'image', 'command', 'result', 'end', 'repeat'],
]);

/** Tools whose value belongs to a named object of a figure, not to a step. */
export const FIGURE_ONLY: readonly string[] = Object.freeze([
  ...['trace', 'trace_fit', 'condition_member', 'condition_path'],
]);

type Lookup = (tool: string) => ToolSpec | undefined;

function namesProblem(def: CommandDef, tool: Lookup): string | undefined {
  const bad = nameProblem(def.name);
  if (bad !== undefined) return bad;
  if (isPointName(def.name)) return `"${def.name}": a command's name starts with a small letter`;
  if (tool(def.name)?.command !== undefined) return `there is already a command ${def.name}`;
  if (RESERVED.includes(def.name) || tool(def.name) !== undefined)
    return `"${def.name}" is already a word of the language: choose another name`;
  const seen = new Set<string>();
  for (const { name } of [...def.inputs, ...def.steps]) {
    const why = nameProblem(name);
    if (why !== undefined) return why;
    if (seen.has(name)) return `${name} is defined twice in ${def.name}`;
    seen.add(name);
  }
  return undefined;
}

function shapeProblem(def: CommandDef): string | undefined {
  const { inputs, steps, name } = def;
  if (inputs.length === 0) return `${name} needs an input, e.g. ${name}(A: point)`;
  if (inputs.length > MAX_COMMAND_INPUTS)
    return `${name} has more than ${String(MAX_COMMAND_INPUTS)} inputs`;
  if (steps.length > MAX_COMMAND_STEPS)
    return `${name} has more than ${String(MAX_COMMAND_STEPS)} steps`;
  if (!steps.some((s) => s.result)) return `${name} gives nothing: mark a step with "result"`;
  let optional: string | undefined;
  for (const i of inputs) {
    if (i.value !== undefined && i.kind !== 'number')
      return `${i.name} cannot have a default: only numbers can`;
    if (i.value !== undefined) optional = i.name;
    else if (optional !== undefined)
      return `${i.name} comes after ${optional}, which has a default: put it before`;
  }
  return undefined;
}

/** Every call inside an expression, outermost first. */
function callsOf(e: Expr): Extract<Expr, { kind: 'call' }>[] {
  if (e.kind !== 'call') return [];
  return [e, ...[...e.args, ...e.selectors.flatMap(selectorExprs)].flatMap(callsOf)];
}

/** Why step `j` cannot be a step of a command, or undefined when it can. */
export function stepProblem(def: CommandDef, j: number, tool: Lookup): string | undefined {
  const step = def.steps[j];
  if (step === undefined) return undefined;
  if (refsOf(step.def).some((id) => id < 1 || id >= stepId(def, j)))
    return `${step.name} uses something that is not an input or an earlier step`;
  if (exprDepth(step.def) > MAX_EXPR_DEPTH) return `${step.name} is nested too deeply`;
  for (const c of callsOf(step.def)) {
    const spec = tool(c.tool);
    if (spec === undefined) return `${step.name}: unknown tool "${c.tool}"`;
    if (spec.input === true)
      return `${step.name}: ${c.tool} makes something to drag, so it belongs in the figure: add an input to ${def.name} instead`;
    if (FIGURE_ONLY.includes(c.tool))
      return `${step.name}: ${c.tool} works on the objects of a figure, not inside a command`;
  }
  return undefined;
}

/** How many built-in calls one use of the whole command makes. */
export function commandSize(def: CommandDef, tool: Lookup): number {
  return def.steps
    .flatMap((s) => callsOf(s.def))
    .reduce((n, c) => {
      const inner = tool(c.tool)?.command?.def;
      return n + (inner === undefined ? 1 : commandSize(inner, tool));
    }, 0);
}

/**
 * Why a definition cannot be a command, or undefined when it can. `tool`: the tools it may use
 * (the built-in ones and the commands before it).
 */
export function commandProblem(def: CommandDef, tool: Lookup): string | undefined {
  const early = namesProblem(def, tool) ?? shapeProblem(def);
  if (early !== undefined) return early;
  for (const j of def.steps.keys()) {
    const why = stepProblem(def, j, tool);
    if (why !== undefined) return why;
  }
  return commandSize(def, tool) > MAX_COMMAND_CALLS
    ? `${def.name} makes more than ${String(MAX_COMMAND_CALLS)} constructions at once`
    : undefined;
}

/** The kinds an argument of input `i` can have. */
export function inputKinds(kind: InputKind): readonly ValueKind[] {
  return capabilityKinds(inputCapability(kind));
}
