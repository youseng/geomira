/** The lattice of closure, map and displayed equations. Screening needs membership only. */
import { reflectedBisectors } from './tangent-bisector';
import { mapRows } from './angle-maps';
import { AngleVars, factRows } from './angles';
import { closureRows } from './angle-closure';
import type { Relation } from './angle-sources';
import type { ClosureState, TermArg } from './closure-view';
import { Lattice } from './lattice';
import { step, type Witness, type Input } from './provenance';

/** Rows inserted between two yields of latticeSteps. */
const ROWS_PER_STEP = 64;

interface Given {
  readonly kind: string;
  readonly args: readonly TermArg[];
  readonly source: Witness | undefined;
}

/** The lattice of a closure and the given angle facts, in bounded steps. */
export function* latticeSteps(
  c: ClosureState,
  vars: AngleVars,
  given: readonly Given[],
): Generator<undefined, Lattice, unknown> {
  const l = new Lattice();
  let n = 0;
  const rows = function* (): Generator<Relation> {
    yield* closureRows(c, vars);
    yield* mapRows(c, vars);
    for (const f of given) {
      const inputs: Input[] = [f.source];
      for (const v of factRows(c, vars, f.kind, f.args, inputs) ?? [])
        yield { v, rule: 'Given angle relation', inputs };
    }
  };
  for (const r of rows()) {
    if (l.insert(r.v)) vars.sources.remember(n, r);
    if (++n % ROWS_PER_STEP === 0) yield undefined;
  }
  // Freeze all reflection witnesses before adding their consequences.
  const reflected: Relation[] = [];
  for (const r of reflectedBisectors(c, vars, l)) {
    if (r) reflected.push(r);
    else yield undefined;
  }
  for (const r of reflected) {
    if (l.insert(r.v)) vars.sources.remember(n, r);
    if (++n % ROWS_PER_STEP === 0) yield undefined;
  }
  vars.sources.finish(l);
  return l;
}

/** Whether every congruence of the fact is in the lattice. */
export function anglesFollow(
  c: ClosureState,
  vars: AngleVars,
  l: Lattice,
  kind: string,
  args: readonly TermArg[],
): boolean {
  const rows = factRows(c, vars, kind, args);
  return rows !== undefined && rows.length > 0 && rows.every((v) => l.contains(v));
}

/** All target rows must be witnessed, including any aliases used to translate the claim. */
export function angleWitness(
  c: ClosureState,
  vars: AngleVars,
  l: Lattice,
  kind: string,
  args: readonly TermArg[],
  goal: string,
): Witness | undefined {
  const inputs: Input[] = [];
  const rows = factRows(c, vars, kind, args, inputs);
  if (rows === undefined || rows.length === 0) return undefined;
  for (const row of rows) {
    const source = vars.sources.combination(row, l);
    if (source === undefined) return undefined;
    inputs.push(source);
  }
  return step(goal, 'Angle chasing', inputs, 0);
}
