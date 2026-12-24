/**
 * The steps of a command (ADR-0279) built in a small figure of its own. `repeat n … end`
 * (ADR-0281) builds its lines n times: a step written `P` becomes P_1, P_2, …, and `P` means the
 * latest of them, in the next round and after the loop.
 */
import type { StepComment } from '@geomira/kernel/document';
import { roundName } from '@geomira/kernel/command-loop';
import { MAX_COMMAND_STEPS } from '@geomira/kernel/limits';
import type { Line, NameRef, Statement } from './ast';
import { definition } from './build-defs';
import { branchesStatement } from './build-geomdraw';
import type { State } from './build-state';
import { error, hasErrors, type Span } from './diagnostic';

export interface MadeStep {
  readonly id: number;
  readonly span: Span;
  readonly result: boolean;
  readonly comment?: StepComment;
}

/** A loop over the made steps, in the kernel's terms (CommandLoop). */
export interface MadeLoop {
  readonly first: number;
  readonly size: number;
  readonly times: number;
  readonly names: readonly string[];
  readonly comment?: StepComment;
  readonly end?: StepComment;
}

export interface MadeSteps {
  readonly made: MadeStep[];
  readonly loops: MadeLoop[];
  /** The comments after the last step. */
  readonly tail: readonly string[];
}

type Step = Extract<Statement, { kind: 'def' | 'branches' }>;

export function commentOf(
  lines: readonly string[],
  inline: string | undefined,
): StepComment | undefined {
  if (lines.length === 0 && inline === undefined) return undefined;
  return inline === undefined ? { lines } : { lines, inline };
}

const comment = (c: StepComment | undefined) => (c === undefined ? {} : { comment: c });

/** The index of the `end` of the `repeat` at `at` (the number of lines when it has none). */
export function repeatEnd(lines: readonly Line[], at: number): number {
  let depth = 0;
  for (let i = at + 1; i < lines.length; i += 1) {
    const l = lines[i];
    if (l?.statement?.kind === 'repeat' || l?.brokenRepeat === true) depth += 1;
    if (l?.statement?.kind !== 'end') continue;
    if (depth === 0) return i;
    depth -= 1;
  }
  return lines.length;
}

function targets(s: Step): readonly NameRef[] {
  return s.kind === 'def' ? [s.target] : s.targets;
}

function withTargets(s: Step, names: readonly string[]): Step {
  const to = (t: NameRef, i: number): NameRef => ({ ...t, name: names[i] ?? t.name });
  return s.kind === 'def'
    ? { ...s, target: to(s.target, 0) }
    : { ...s, targets: s.targets.map(to) };
}

class Steps implements MadeSteps {
  readonly made: MadeStep[] = [];
  readonly loops: MadeLoop[] = [];
  tail: string[] = [];

  constructor(private readonly st: State) {}

  private note(line: number, message: string, hint: string): void {
    this.st.diags.push(error({ line, column: 1, endColumn: 2 }, message, hint));
  }

  /** The step of a line, or undefined with a message when a command cannot hold it. */
  private stepOf(l: Line): Step | undefined {
    const s = l.statement?.kind === 'result' ? l.statement.step : l.statement;
    if (s?.kind === 'def' || s?.kind === 'branches') return s;
    if (s?.kind === 'repeat')
      this.note(l.line, 'a repeat cannot hold another repeat', 'write the inner steps out');
    else if (s !== undefined)
      this.note(
        l.line,
        'a command holds only steps',
        'write name = expression, or result name = expression',
      );
    return undefined;
  }

  /** Builds one line under the names given; its objects are added to `made`. */
  private build(l: Line, step: Step, lines: readonly string[] | undefined): boolean {
    const { st } = this;
    const before = new Set(st.doc.objects.map((o) => o.id));
    if (step.kind === 'def') definition(st, step, l.line);
    else branchesStatement(st, step, l.line);
    const span = step.kind === 'def' ? step.target.span : step.span;
    const said = lines === undefined ? undefined : commentOf(lines, l.comment);
    const added = st.doc.objects.filter((o) => !before.has(o.id));
    for (const [i, o] of added.entries())
      this.made.push({
        ...{ id: o.id, span, result: l.statement?.kind === 'result' },
        ...comment(i === 0 ? said : undefined),
      });
    return added.length > 0;
  }

  /** One round: every step under a name of its own, which the written name then means. */
  private round(body: readonly Line[], round: number): string[] {
    const { st } = this;
    const names: string[] = [];
    for (const l of body) {
      if (l.statement === undefined) {
        if (l.comment !== undefined && round === 1) this.tail.push(l.comment);
        continue;
      }
      const step = this.stepOf(l);
      if (step === undefined) continue;
      const said = targets(step).map((t) => t.name);
      const taken = new Set([...st.ids.keys(), ...st.defLines.keys()]);
      const own = said.map((n) => roundName(n, round, taken));
      if (this.build(l, withTargets(step, own), round === 1 ? this.tail : undefined))
        this.tail = [];
      for (const [i, n] of said.entries()) {
        const id = st.ids.get(own[i] ?? '');
        if (id !== undefined) st.ids.set(n, id);
      }
      names.push(...said);
    }
    return names;
  }

  private repeat(l: Line, times: number, body: readonly Line[], end: Line): void {
    const { st } = this;
    const first = this.made.length;
    const head = commentOf(this.tail, l.comment);
    this.tail = [];
    let names: string[] = [];
    let last: readonly string[] = [];
    for (let r = 1; r <= times; r += 1) {
      const said = this.round(body, r);
      if (r === 1) {
        names = said;
        last = this.tail;
        this.tail = [];
        if (said.length === 0 && !hasErrors(st.diags))
          this.note(l.line, 'there is nothing to repeat', 'write the steps before end');
      }
      if (hasErrors(st.diags) || body.some((x) => x.failed)) return;
      if (first + times * names.length > MAX_COMMAND_STEPS) {
        const most = String(MAX_COMMAND_STEPS);
        this.note(l.line, `this makes more than ${most} steps`, 'repeat fewer times');
        return;
      }
    }
    const foot = commentOf(last, end.comment);
    this.loops.push({
      ...{ first, size: names.length, times, names },
      ...comment(head),
      ...(foot === undefined ? {} : { end: foot }),
    });
  }

  run(body: readonly Line[]): void {
    for (let i = 0; i < body.length; i += 1) {
      const l = body[i];
      if (l === undefined) continue;
      if (l.statement === undefined) {
        if (l.comment !== undefined) this.tail.push(l.comment);
        continue;
      }
      if (l.statement.kind === 'repeat') {
        const k = repeatEnd(body, i);
        const end = body[k];
        if (end === undefined)
          this.note(l.line, 'this repeat has no end', 'write end after the steps it repeats');
        else this.repeat(l, l.statement.times, body.slice(i + 1, k), end);
        i = k;
        continue;
      }
      const step = this.stepOf(l);
      if (step !== undefined && this.build(l, step, this.tail)) this.tail = [];
    }
  }
}

/** Builds the steps of `body` in `st`. */
export function buildSteps(st: State, body: readonly Line[]): MadeSteps {
  const steps = new Steps(st);
  steps.run(body);
  return steps;
}
