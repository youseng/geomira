/**
 * The form in which a command is made and changed (ADR-0280): what it asks for, its steps, and
 * which steps it gives. The form is the command's text cut into fields: reading it back prints the
 * text and parses it, so the form, the text and a figure can never mean different things, and
 * every problem is the language's own message, on the field it belongs to.
 */
import { stepTool } from '@geomira/kernel/command';
import { commandClosure } from '@geomira/kernel/command-make';
import type {
  CommandDef,
  CommandInput,
  CommandStep,
  InputKind,
  StepComment,
} from '@geomira/kernel/document';
import { emptyDocument } from '@geomira/kernel/document';
import type { Registry } from '@geomira/kernel/registry';
import { parse } from '@geomira/lang/parse';
import { print } from '@geomira/lang/print';
import { litText, printExpr } from '@geomira/lang/print-expr';
import { freshName } from './names';
import { HIT_KINDS } from './pick-kinds';
import { mentioned, type Library } from './tool-library';
import type { ToolUI } from './tool-ui';
import { TOOLS } from './tools';

export interface DraftInput {
  readonly name: string;
  readonly kind: InputKind;
  /** The number used when it is left out; '' for none. */
  readonly value: string;
}

export interface DraftStep {
  readonly name: string;
  /** What it is: `midpoint(A, B)`. */
  readonly text: string;
  readonly result: boolean;
  /** Its style as written: `color=red, dashed`. */
  readonly style: string;
  readonly comment?: StepComment;
}

export interface ToolDraft {
  readonly name: string;
  readonly about: string;
  readonly inputs: readonly DraftInput[];
  readonly steps: readonly DraftStep[];
  readonly end?: StepComment;
}

export const EMPTY_DRAFT: ToolDraft = Object.freeze({ name: '', about: '', inputs: [], steps: [] });

/** A problem and where it is: the head (name and inputs) or a step. */
export interface DraftProblem {
  readonly step?: number;
  readonly message: string;
  readonly hint: string;
}

export interface DraftReading {
  /** The command, when the form has no problem. */
  readonly def?: CommandDef;
  readonly problems: readonly DraftProblem[];
}

/** The `[…]` at the end of a printed step, without the brackets. */
function styleText(step: CommandStep): string {
  const plain = { name: step.name, def: step.def, style: step.style };
  const only: CommandDef = { name: 'x', inputs: [], steps: [{ ...plain, result: true }] };
  const line = print({ ...emptyDocument(), commands: [only] })
    .split('\n')
    .find((l) => l.startsWith('  result '));
  return / \[(.*)\]$/u.exec(line ?? '')?.[1] ?? '';
}

/** The form of a definition. */
export function draftOf(def: CommandDef): ToolDraft {
  const names = (id: number) => [...def.inputs, ...def.steps][id - 1]?.name;
  const input = (i: CommandInput): DraftInput => ({
    name: i.name,
    kind: i.kind,
    value: i.value === undefined ? '' : litText(i.value),
  });
  const step = (s: CommandStep): DraftStep => {
    const row = { name: s.name, text: printExpr(s.def, names), result: s.result };
    const style = styleText(s);
    return s.comment === undefined ? { ...row, style } : { ...row, style, comment: s.comment };
  };
  const draft = {
    name: def.name,
    about: def.about ?? '',
    inputs: def.inputs.map(input),
    steps: def.steps.map(step),
  };
  return def.end === undefined ? draft : { ...draft, end: def.end };
}

const oneLine = (s: string): string => s.replace(/\s+/gu, ' ').trim();

/** The lines of a form's command, one per step between the head and `end`. */
function draftLines(d: ToolDraft): string[] {
  const inputs = d.inputs.map((i) => {
    const value = i.kind === 'number' && i.value.trim() !== '' ? ` = ${oneLine(i.value)}` : '';
    return `${oneLine(i.name)}: ${i.kind}${value}`;
  });
  const about = oneLine(d.about);
  const said = about === '' ? '' : ` ${JSON.stringify(about)}`;
  const steps = d.steps.map((s) => {
    const style = oneLine(s.style) === '' ? '' : ` [${oneLine(s.style)}]`;
    return `  ${s.result ? 'result ' : ''}${oneLine(s.name)} = ${oneLine(s.text)}${style}`;
  });
  return [`command ${oneLine(d.name)}(${inputs.join(', ')})${said}`, ...steps, 'end'];
}

/** The form as text. */
export function draftText(d: ToolDraft): string {
  return `${draftLines(d).join('\n')}\n`;
}

/** The simple gaps of a form, said before the language reads it. */
function gaps(d: ToolDraft): DraftProblem[] {
  const out: DraftProblem[] = [];
  const add = (message: string, hint: string, step?: number) =>
    out.push(step === undefined ? { message, hint } : { step, message, hint });
  if (d.name.trim() === '') add('the tool has no name', 'type a name, such as apollonius');
  if (d.inputs.some((i) => i.name.trim() === ''))
    add('something it asks for has no name', 'type a name, such as A');
  d.steps.forEach((s, i) => {
    if (s.name.trim() === '') add('this step has no name', 'type a name, such as M', i);
    if (s.text.trim() === '') add('this step is empty', 'type a construction: midpoint(A, B)', i);
  });
  if (d.steps.length === 0) add('the tool makes nothing yet', 'add a step');
  else if (!d.steps.some((s) => s.result)) add('the tool gives nothing', 'turn a result on');
  return out;
}

/** Puts back what the form does not show. */
function withComments(def: CommandDef, d: ToolDraft): CommandDef {
  const steps = def.steps.map((s, i) => {
    const comment = d.steps[i]?.comment;
    return comment === undefined ? s : { ...s, comment };
  });
  return d.end === undefined ? { ...def, steps } : { ...def, steps, end: d.end };
}

/**
 * Reads the form: the command it is, or what is wrong and where. `known`: every tool there is;
 * `was`: the name of the one being changed, so that a new tool cannot take another's name.
 */
export function readDraft(
  d: ToolDraft,
  known: Library,
  registry: Registry,
  was?: string,
): DraftReading {
  const missing = gaps(d);
  if (d.name.trim() !== was && known.some((c) => c.name === d.name.trim()))
    missing.push({
      message: `you have a tool ${d.name.trim()} already`,
      hint: 'choose another name',
    });
  if (missing.length > 0) return { problems: missing };
  const lines = draftLines(d);
  const others = known.filter((c) => c.name !== was);
  const used = mentioned(lines.join('\n'), others);
  const loop = used.find((c) => commandClosure(known, c.name).some((x) => x.name === was));
  if (loop !== undefined)
    return {
      problems: [
        { message: `${loop.name} is built from this tool`, hint: 'use another tool in the steps' },
      ],
    };
  const before = print(used.length === 0 ? emptyDocument() : { ...emptyDocument(), commands: used })
    .trimEnd()
    .split('\n');
  const r = parse(`${[...before, ...lines].join('\n')}\n`, registry);
  const problems = r.diagnostics
    .filter((x) => x.severity === 'error')
    .map((x): DraftProblem => {
      const step = x.line - before.length - 2;
      const said = { message: x.message, hint: x.hint };
      return step >= 0 && step < d.steps.length ? { step, ...said } : said;
    });
  const def = r.doc.commands?.find((c) => c.name === d.name.trim());
  if (problems.length > 0) return { problems };
  return def === undefined
    ? { problems: [{ message: 'this is not a tool', hint: 'check the name and the steps' }] }
    : { def: withComments(def, d), problems };
}

/** The form of the last command in a text. Degenerate: no command, or a broken one → why. */
export function draftFromText(
  text: string,
  known: Library,
  registry: Registry,
): ToolDraft | string {
  const own = new Set(
    [...text.matchAll(/^\s*command\s+([\p{L}_][\p{L}\p{N}_']*)/gmu)].map((m) => m[1]),
  );
  const used = mentioned(
    text,
    known.filter((c) => !own.has(c.name)),
  );
  const before = print(
    used.length === 0 ? emptyDocument() : { ...emptyDocument(), commands: used },
  );
  const head = before.trimEnd().split('\n').length;
  const body = text.replace(/^\s*@version.*$/mu, '');
  const r = parse(`${before.trimEnd()}\n${body}\n`, registry);
  const wrong = r.diagnostics.find((d) => d.severity === 'error');
  if (wrong !== undefined)
    return `line ${String(Math.max(1, wrong.line - head))}: ${wrong.message} (${wrong.hint})`;
  const last = r.doc.commands?.filter((c) => own.has(c.name)).at(-1);
  return last === undefined ? 'write a command: command name(A: point) … end' : draftOf(last);
}

/** The constructions a step can start from: the calls of the tool table, and the meeting points. */
export function stepTools(): readonly ToolUI[] {
  return TOOLS.filter((t) => stepCall(t) !== undefined);
}

function stepCall(t: ToolUI): string | undefined {
  if (t.build.kind === 'call') return t.build.tool;
  return t.build.kind === 'intersection' ? 'intersect' : undefined;
}

/** The names a form has for each kind of value, in order; steps count once the form reads well. */
function namesOfKinds(d: ToolDraft, def: CommandDef | undefined, known: Library, base: Registry) {
  const out: { readonly name: string; readonly kind: string }[] = d.inputs.map((i) => ({
    name: i.name.trim(),
    kind: i.kind,
  }));
  if (def === undefined) return out;
  const registry = base.forDocument({
    commands: [...known.filter((c) => c.name !== def.name), def],
  });
  def.steps.forEach((s, j) => {
    const [kind] = registry.get(stepTool(def, j))?.outputKinds ?? [];
    if (kind !== undefined) out.push({ name: s.name, kind });
  });
  return out;
}

/**
 * A step that starts with the construction `tool`, its arguments filled from the form in order: a
 * thing to correct rather than an empty line. What the form does not have is left as `?`.
 */
export function newStep(
  d: ToolDraft,
  tool: ToolUI,
  known: Library,
  registry: Registry,
  was?: string,
): DraftStep | undefined {
  const name = stepCall(tool);
  if (name === undefined) return undefined;
  const have = namesOfKinds(d, readDraft(d, known, registry, was).def, known, registry);
  const used = new Set<string>();
  const more = tool.rest === undefined ? [] : [tool.rest];
  const args = [...tool.steps, ...more].map((s) => {
    const x = have.find((o) => !used.has(o.name) && HIT_KINDS[s.pick].includes(o.kind));
    if (x !== undefined) used.add(x.name);
    return x?.name ?? '?';
  });
  const number = tool.value === undefined ? [] : [tool.value.initial];
  const kind = tool.build.kind === 'call' ? tool.build.name : 'point';
  const taken = [...d.inputs, ...d.steps].map((x) => x.name.trim());
  return {
    name: freshName(emptyDocument(), kind, taken),
    text: `${name}(${[...args, ...number].join(', ')})`,
    result: !d.steps.some((s) => s.result),
    style: '',
  };
}

/** A name for a new tool that none of `known` has. */
export function newToolName(known: Library): string {
  const taken = new Set(known.map((c) => c.name));
  const free = (n: number): string => {
    const name = n === 1 ? 'my_tool' : `my_tool_${String(n)}`;
    return taken.has(name) ? free(n + 1) : name;
  };
  return free(1);
}
