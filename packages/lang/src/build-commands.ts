/**
 * The commands of a text (ADR-0279), built before everything else, so a use may stand above its
 * definition. The steps of a command are built like the lines of a small figure whose objects
 * are the inputs (a sample of each kind), by the same code that builds a figure; the figure is
 * then read back as the definition. A command with an error is left out, and its uses say so.
 */
import {
  type CommandDef,
  type CommandInput,
  type CommandStep,
  type InputKind,
} from '@geomira/kernel/document';
import { commandProblem, stepProblem } from '@geomira/kernel/command';
import { call, lit, mapExpr, ref, type Expr } from '@geomira/kernel/expr';
import { MAX_COMMANDS } from '@geomira/kernel/limits';
import type { Registry } from '@geomira/kernel/registry';
import { assertNever } from '@geomira/num/assert';
import { fromInteger } from '@geomira/num/rational';
import type { InputNode, Line, Statement } from './ast';
import { buildSteps, commentOf, repeatEnd, type MadeSteps } from './build-command-steps';
import { collectNames } from './build-defs';
import { addDefinition } from './build-objects';
import { newState, type State } from './build-state';
import { error, hasErrors, type Diagnostic } from './diagnostic';
import { exactLiteral } from './lex-literals';
import { TOOL_ALIASES } from './geomdraw';

type Head = Extract<Statement, { kind: 'command' }>;

export interface BuiltCommands {
  readonly commands: readonly CommandDef[];
  /** The registry with them: what the rest of the text is read with. */
  readonly registry: Registry;
  /** The lines of the figure: the heads stay (they carry the comments), the steps do not. */
  readonly lines: readonly Line[];
  /** Names of the commands left out → the line of their definition. */
  readonly broken: ReadonlyMap<string, number>;
}

/** An object of each kind in general position, standing for an input while the steps are read. */
export function sampleInput(kind: InputKind, at: number): Expr {
  const n = (x: number): Expr => lit(fromInteger(x));
  const p = (x: number, y: number): Expr => call('point', [n(x + 7 * at), n(y + 3 * at * at)]);
  switch (kind) {
    case 'point':
      return p(1, 2);
    case 'line':
      return call('line', [p(0, 1), p(5, 3)]);
    case 'circle':
      return call('circle', [p(2, 1), n(3)]);
    case 'conic':
      return call('conic', [p(3, 0), p(0, 2), p(-3, 0), p(0, -2), p(2, 2)]);
    case 'polygon':
      return call('polygon', [p(0, 0), p(6, 1), p(2, 5)]);
    case 'number':
      return n(at + 2);
    default:
      return assertNever(kind, 'input kind');
  }
}

interface Block {
  readonly head: Head;
  readonly line: number;
  readonly body: readonly Line[];
  readonly end: Line;
}

/** Whether a line ends the command before it: `end`, or another command. */
function closes(l: Line | undefined): boolean {
  const kind = l?.statement?.kind;
  return kind === 'end' || kind === 'command' || l?.brokenCommand !== undefined;
}

function opensRepeat(l: Line | undefined): boolean {
  return l?.statement?.kind === 'repeat' || l?.brokenRepeat === true;
}

/** The line after the `end` of the `repeat` at `at`; one with no `end` ends with its command. */
function afterRepeat(lines: readonly Line[], at: number): number {
  const next = lines.findIndex(
    (l, i) => i > at && (l.statement?.kind === 'command' || l.brokenCommand !== undefined),
  );
  const limit = next < 0 ? lines.length : next;
  const end = repeatEnd(lines.slice(0, limit), at);
  return end < limit ? end + 1 : at + 1;
}

/** A step or an `end` outside a command. */
function stray(s: Statement | undefined, diags: Diagnostic[]): void {
  if (s?.kind === 'end') diags.push(error(s.span, 'there is no command to end here', 'remove it'));
  if (s?.kind === 'result')
    diags.push(error(s.span, '"result" belongs inside a command', 'remove the word result'));
  if (s?.kind === 'repeat')
    diags.push(
      error(s.span, '"repeat" belongs inside a command', 'write command name(A: point) first'),
    );
}

/** The complete blocks of the text, and the lines outside every block (each head included). */
function blocks(
  lines: readonly Line[],
  diags: Diagnostic[],
  broken: Map<string, number>,
): { readonly all: Block[]; readonly rest: Line[] } {
  const all: Block[] = [];
  const rest: Line[] = [];
  for (let i = 0; i < lines.length; i += 1) {
    const l = lines[i];
    const s = l?.statement;
    if (l === undefined) continue;
    rest.push(l);
    stray(s, diags);
    if (s?.kind !== 'command' && l.brokenCommand === undefined) continue;
    let k = i + 1;
    while (k < lines.length && !closes(lines[k]))
      k = opensRepeat(lines[k]) ? afterRepeat(lines, k) : k + 1;
    const end = lines[k]?.statement?.kind === 'end' ? lines[k] : undefined;
    if (s?.kind !== 'command') broken.set(l.brokenCommand ?? '', l.line);
    else if (end === undefined) {
      const name = s.target.name;
      broken.set(name, l.line);
      diags.push(error(s.span, `the command ${name} has no end`, 'write end after its last step'));
    } else all.push({ head: s, line: l.line, body: lines.slice(i + 1, k), end });
    i = end === undefined ? k - 1 : k;
  }
  return { all, rest };
}

function inputOf(n: InputNode, diags: Diagnostic[]): CommandInput | undefined {
  if (n.value === undefined) return { name: n.name, kind: n.type };
  const r = exactLiteral(n.value.name);
  if (!r.ok) {
    diags.push(error(n.value.span, r.reason, r.hint));
    return undefined;
  }
  return { name: n.name, kind: n.type, value: lit(r.value, n.value.name) };
}

/** The small figure of the steps read back as a definition over local ids. */
function readBack(
  st: State,
  head: Head,
  inputs: readonly CommandInput[],
  { made, loops }: MadeSteps,
) {
  const local = new Map<number, number>();
  // By object, not by st.ids: a loop may have taken an input's name for a step.
  for (const [i, x] of inputs.entries())
    local.set(st.doc.objects.find((o) => o.name === x.name)?.id ?? -1, i + 1);
  for (const [j, m] of made.entries()) local.set(m.id, inputs.length + j + 1);
  const marked = made.some((m) => m.result);
  const list = made.flatMap((m, j): CommandStep[] => {
    const o = st.doc.objects.find((x) => x.id === m.id);
    if (o === undefined) return [];
    const step = {
      name: o.name,
      def: mapExpr(o.def, (id) => ref(local.get(id) ?? 0)),
      result: marked ? m.result : j === made.length - 1,
      style: o.style,
    };
    return [m.comment === undefined ? step : { ...step, comment: m.comment }];
  });
  const plain: CommandDef = { name: head.target.name, inputs, steps: list };
  const def = loops.length === 0 ? plain : { ...plain, loops };
  return head.about === undefined ? def : { ...def, about: head.about };
}

function buildOne(
  b: Block,
  registry: Registry,
  diags: Diagnostic[],
  broken: ReadonlyMap<string, number>,
): CommandDef | undefined {
  const st = newState(registry, undefined, broken);
  const inputs = b.head.inputs.flatMap((n) => inputOf(n, st.diags) ?? []);
  for (const [i, n] of b.head.inputs.entries()) {
    const def = sampleInput(n.type, i);
    addDefinition(st, { name: n.name, span: n.span, def, style: {}, layers: ['main'] });
  }
  collectNames(
    st,
    b.body.map((l) => (l.statement?.kind === 'result' ? { ...l, statement: l.statement.step } : l)),
  );
  const built = buildSteps(st, b.body);
  const body = readBack(st, b.head, inputs, built);
  const last = commentOf(built.tail, b.end.comment);
  const def = last === undefined ? body : { ...body, end: last };
  const lookup = (n: string) => registry.get(n);
  for (const [j, m] of built.made.entries()) {
    const why = stepProblem(def, j, lookup);
    if (why !== undefined) st.diags.push(error(m.span, why, 'a command builds from its inputs'));
  }
  if (!hasErrors(st.diags) && !b.body.some((l) => l.failed)) {
    const alias = Object.hasOwn(TOOL_ALIASES, def.name);
    const why = alias
      ? `"${def.name}" is already a word of the language: choose another name`
      : commandProblem(def, lookup);
    if (why !== undefined) st.diags.push(error(b.head.span, why, 'change the definition'));
  }
  diags.push(...st.diags);
  const ok = !hasErrors(st.diags) && !b.body.some((l) => l.failed);
  return ok ? def : undefined;
}

export function buildCommands(
  lines: readonly Line[],
  base: Registry,
  diags: Diagnostic[],
): BuiltCommands {
  const broken = new Map<string, number>();
  const { all, rest } = blocks(lines, diags, broken);
  const commands: CommandDef[] = [];
  let registry = base.forDocument({});
  for (const b of all) {
    const def = commands.length < MAX_COMMANDS ? buildOne(b, registry, diags, broken) : undefined;
    if (commands.length >= MAX_COMMANDS)
      diags.push(error(b.head.span, `more than ${String(MAX_COMMANDS)} commands`, 'remove some'));
    if (def === undefined) {
      broken.set(b.head.target.name, b.line);
      continue;
    }
    commands.push(def);
    registry = base.forDocument({ commands: [...commands] });
  }
  return { commands, registry, lines: rest, broken };
}
