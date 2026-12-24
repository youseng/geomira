/**
 * `repeat n … end` in a command (ADR-0281). The steps of a definition are always written out, one
 * after another, so evaluation, claims and exports never meet a loop. `CommandDef.loops` only says
 * which steps came from one, so that the text and the form can show it again.
 *
 * In the text a repeated step may take a name that is in use: `P = rotate(P, O, 72)` reads the P
 * before it and becomes the P after it. Written out, the steps are P_1, P_2, …
 */
import { freshName } from './command-expand';
import type { CommandDef, CommandLoop, CommandStep } from './document';
import { exprEquals, mapExpr, ref } from './expr';
import { isPointName } from './names';

/** The written-out name of `name` in round `round`: P_2, else the next one not in `taken`. */
export function roundName(name: string, round: number, taken: ReadonlySet<string>): string {
  const stem = isPointName(name) ? name.slice(0, 1) : name.replace(/'+$/u, '');
  const own = `${stem}_${String(round)}`;
  return taken.has(own) ? freshName(own, taken) : own;
}

/** A step as the text shows it. */
export interface CommandRow {
  /** The step it is (0-based): in a loop, that of the first round. */
  readonly at: number;
  readonly step: CommandStep;
  /** Its name in the text. */
  readonly name: string;
  /** What the text calls the input or step with this local id, at this row. */
  readonly names: (id: number) => string | undefined;
  readonly loop?: CommandLoop;
}

/** The names in sight, a later one hiding an earlier: the text's own rule. */
class Scope {
  private readonly ids = new Map<string, number>();
  constructor(private readonly given: (id: number) => string | undefined) {}

  add(name: string, id: number): void {
    this.ids.set(name, id);
  }

  get(name: string): number | undefined {
    return this.ids.get(name);
  }

  /** A name that means `id` here: the one of the text first, then its own. */
  nameOf(id: number): string | undefined {
    const own = this.given(id);
    const shown = [...this.ids].filter(([, x]) => x === id).map(([n]) => n);
    return shown.find((n) => n !== own) ?? shown[0];
  }

  frozen(): (id: number) => string | undefined {
    const now = new Scope(this.given);
    for (const [n, id] of this.ids) now.add(n, id);
    return (id) => now.nameOf(id);
  }
}

const same = (a: CommandStep, b: CommandStep): boolean =>
  a.result === b.result && JSON.stringify(a.style) === JSON.stringify(b.style);

/** The loop's rows, or undefined when its steps are not the rounds of one body. */
function loopRows(def: CommandDef, loop: CommandLoop, scope: Scope): CommandRow[] | undefined {
  const { first, size, times, names } = loop;
  if (size < 1 || times < 1 || names.length !== size) return undefined;
  const n = def.inputs.length + 1;
  const rows: CommandRow[] = [];
  for (let r = 0; r < times; r += 1) {
    for (const [i, name] of names.entries()) {
      const at = first + r * size + i;
      const step = def.steps[at];
      const row = rows[i];
      if (step === undefined) return undefined;
      if (r === 0) rows.push({ at, step, name, names: scope.frozen(), loop });
      else {
        if (row === undefined || !same(step, row.step) || step.comment !== undefined)
          return undefined;
        const here = mapExpr(row.step.def, (id) => {
          const said = row.names(id);
          return ref((said === undefined ? undefined : scope.get(said)) ?? -1);
        });
        if (!exprEquals(here, step.def)) return undefined;
      }
      scope.add(step.name, n + at);
      scope.add(name, n + at);
    }
  }
  return rows;
}

/** Whether every reference of the rows has a name where it stands. */
function readable(rows: readonly CommandRow[]): boolean {
  let ok = true;
  for (const row of rows)
    mapExpr(row.step.def, (id) => {
      ok &&= row.names(id) !== undefined;
      return ref(id);
    });
  return ok;
}

/** The rows with the loops shown, or undefined when they do not describe the steps. */
function withLoops(def: CommandDef, loops: readonly CommandLoop[]): CommandRow[] | undefined {
  const given = (id: number) => [...def.inputs, ...def.steps][id - 1]?.name;
  const scope = new Scope(given);
  for (const [i, x] of def.inputs.entries()) scope.add(x.name, i + 1);
  const rows: CommandRow[] = [];
  for (let at = 0; at < def.steps.length; at += 1) {
    const step = def.steps[at];
    if (step === undefined) return undefined;
    const loop = loops.find((l) => l.first === at);
    if (loop === undefined) {
      rows.push({ at, step, name: step.name, names: scope.frozen() });
      scope.add(step.name, def.inputs.length + at + 1);
      continue;
    }
    const inside = loopRows(def, loop, scope);
    if (inside === undefined) return undefined;
    rows.push(...inside);
    at += loop.size * loop.times - 1;
  }
  return readable(rows) ? rows : undefined;
}

/**
 * The steps of a command as its text shows them. A definition whose `loops` no longer describe its
 * steps (it was changed step by step) is shown written out.
 */
export function commandRows(def: CommandDef): readonly CommandRow[] {
  const shown = def.loops === undefined ? undefined : withLoops(def, def.loops);
  if (shown !== undefined) return shown;
  const names = (id: number) => [...def.inputs, ...def.steps][id - 1]?.name;
  return def.steps.map((step, at) => ({ at, step, name: step.name, names }));
}
