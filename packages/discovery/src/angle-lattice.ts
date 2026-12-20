/** The lattice of closure, map and displayed equations. Screening needs membership only. */
import { BAND } from '@geomira/num/tolerance';
import { alignments, alignmentWitness } from './angle-alignment';
import { crossingNormal } from './crossing-normal';
import { reflectedBisectors } from './tangent-bisector';
import { mapRows } from './angle-maps';
import { AngleVars, factRows, orientation } from './angles';
import { closureRows } from './angle-closure';
import type { Relation } from './angle-sources';
import type { ClosureState, TermArg } from './closure-view';
import { CONST, Lattice, MODULUS, type Vector } from './lattice';
import { best, step, type Witness, type Input } from './provenance';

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

/** factRows already checked and recorded the strict half-turn for these
 * ordinary sums and differences. It contains exactly one multiple of 90°. */
function halfTurn(kind: string, row: Vector): Vector | undefined {
  if (kind !== 'angle_sum' && kind !== 'angle_diff') return undefined;
  if (Math.abs(row.get(CONST) ?? 0) % MODULUS !== MODULUS / 2) return undefined;
  const twice: Vector = new Map();
  for (const [i, n] of row) if (i !== CONST) twice.set(i, n * 2);
  return twice;
}

/** ADR-0262. A doubled equation says the two angles agree modulo 90°.
 * In the original variables check independently that the difference
 * (or sum) is not an odd quarter turn. Only the requested branch remains.
 * Do not divide a row of the lattice or add a new unguarded equation. */
function unambiguousTurn(
  c: ClosureState,
  l: Lattice,
  kind: string,
  args: readonly TermArg[],
  row: Vector,
  inputs?: Input[],
) {
  if (kind !== 'angle_eq' && kind !== 'dangle' && kind !== 'angle_sum') return undefined;
  if (kind === 'angle_sum' && row.get(CONST) !== -MODULUS) return undefined;
  const twice: Vector = new Map();
  for (const [i, n] of row) if (i !== CONST) twice.set(i, n * 2);
  if (!l.contains(twice)) return undefined;
  const names = args.flatMap((t) => ('key' in t ? [t.key] : []));
  const [a, b, p, d, e, q] = names;
  if (!a || !b || !p || !d || !e || !q) return undefined;
  const first = orientation(c, a, b, p, inputs);
  const second = orientation(c, d, e, q, inputs);
  if (!first || !second) return undefined;
  const product = first.sin * second.sin;
  const directed = kind === 'dangle' ? product : Math.abs(product);
  const cosine = first.cos * second.cos + (kind === 'angle_sum' ? -directed : directed);
  const bound = Math.max(BAND, 2 * (first.uncertainty + second.uncertainty));
  if (!Number.isFinite(cosine) || !(Math.abs(cosine) > bound)) return undefined;
  const op = kind === 'angle_sum' ? 'sum' : 'difference';
  inputs?.push(
    step(
      `cos(${op}(${kind},${names.join(',')})) ≠ 0`,
      'Not an odd quarter turn in this drawing',
      [],
      0,
    ),
  );
  return twice;
}

/** Four marks give three possible pairs of complementary chords. The
 * two chords in a pair give the same row up to sign. Keep the original
 * order first. Every order passes the usual distinctness and circle test. */
function* otherChords(args: readonly TermArg[]) {
  if (args.length !== 4) return;
  const [a, b, c, d] = args;
  if (!a || !b || !c || !d) return;
  yield [a, c, d, b];
  yield [a, d, b, c];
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
  if (rows?.length && rows.every((v) => l.contains(v))) return true;
  if (kind === 'concyclic') {
    for (const terms of otherChords(args)) {
      const alt = factRows(c, vars, kind, terms);
      if (alt?.length && alt.every((v) => l.contains(v))) return true;
    }
    return false;
  }
  if (!rows?.length) return false;
  const twice = rows[0] && halfTurn(kind, rows[0]);
  if (twice && l.contains(twice)) return true;
  if (rows[0] && unambiguousTurn(c, l, kind, args, rows[0])) return true;
  if (kind === 'collinear') return !alignments(c, vars, l, args).next().done;
  return kind === 'perpendicular' && crossingNormal(c, vars, l, args) !== undefined;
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
  let chosen = fromRows(c, vars, l, kind, args, goal);
  if (kind === 'concyclic') {
    for (const terms of otherChords(args)) {
      chosen = best(chosen, fromRows(c, vars, l, kind, terms, goal));
    }
  }
  return chosen;
}

function fromRows(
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
    if (kind === 'collinear' && args.length === 3 && (!source || source.cost > 1)) {
      const aligned = alignmentWitness(c, vars, l, args, goal);
      if (aligned)
        return best(source && step(goal, 'Angle chasing', [...inputs, source], 0), aligned);
    }
    if (kind === 'perpendicular' && (!source || source.cost > 1)) {
      const cross = crossingNormal(c, vars, l, args);
      if (cross) {
        const twice = vars.sources.combination(cross.row, l);
        const normal = step(goal, 'Nonparallel lines with zero doubled angle', [
          ...cross.inputs,
          twice,
        ]);
        const direct = source && step(goal, 'Angle chasing', [...inputs, source], 0);
        return best(direct, normal);
      }
    }
    if (!source || source.cost > 1) {
      const twice = halfTurn(kind, row);
      if (twice && l.contains(twice)) {
        const right = step(goal, 'Only multiple of 90° in this open half-turn', [
          ...inputs,
          vars.sources.combination(twice, l),
        ]);
        const direct = source && step(goal, 'Angle chasing', [...inputs, source], 0);
        return best(direct, right);
      }
    }
    if (source === undefined) {
      const twice = unambiguousTurn(c, l, kind, args, row, inputs);
      if (!twice) return undefined;
      return step(goal, 'Doubled angles with the quarter turn excluded', [
        ...inputs,
        vars.sources.combination(twice, l),
      ]);
    }
    inputs.push(source);
  }
  return step(goal, 'Angle chasing', inputs, 0);
}
