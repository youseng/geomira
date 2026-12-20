/**
 * Try a four-row angle chase on one circle before accepting a long route through
 * the lattice. A direction may be replaced by a parallel, normal or known turn.
 * Each chord, tangent or radius contributes its own original integer equation.
 * Require all auxiliary half-angle terms to cancel and check the constant modulo 180°.
 */
import { CONST, MODULUS, validVector, type Vector } from './lattice';
import type { DirectionPaths, Path } from './direction-paths';

interface Chord {
  readonly circle: string;
  readonly index: number;
  readonly direction: number;
  readonly v: Vector;
}
interface Choice {
  readonly chord: Chord;
  readonly path: Path;
  readonly factor: number;
}

const MAX_CHOICES = 16;
const MAX_TRIALS = 32;

function add(v: Vector, i: number, k: number) {
  const x = (v.get(i) ?? 0) + k;
  if (!x) v.delete(i);
  else v.set(i, x);
}

function attempt(
  parts: readonly Choice[],
  target: number,
  paths: DirectionPaths,
): Vector | undefined {
  const aux: Vector = new Map(),
    weights: Vector = new Map();
  let total = 0;
  for (const { chord, path, factor } of parts) {
    for (const [i, k] of chord.v) {
      if (i === CONST) total += factor * (k % MODULUS);
      else if (i !== chord.direction) add(aux, i, factor * k);
    }
    add(weights, chord.index, factor);
    for (const e of path) {
      add(weights, e.index, factor * e.factor);
      total += factor * e.factor * e.constant;
    }
  }
  const difference = (total - (target % MODULUS)) % MODULUS;
  if (aux.size === 0) return difference === 0 ? weights : undefined;
  // A supported antipodal pair can account for the remaining half-turn.
  // Subtract its original rows exactly, with their signed coefficients.
  if (aux.size !== 2 || Math.abs(difference) !== MODULUS / 2) return undefined;
  aux.set(CONST, difference);
  const [arc] = paths.weights(aux);
  if (!arc) return undefined;
  for (const [index, k] of arc) add(weights, index, -k);
  return weights;
}

export class CirclePaths {
  private readonly terms = new Map<number, Chord[]>();
  constructor(private readonly paths: DirectionPaths) {}
  add(index: number, v: Vector, circle: string, direction: number) {
    if (!validVector(v) || v.get(direction) !== 1 || v.size > 4) return;
    for (const [i, k] of v) if (i !== CONST && Math.abs(k) > 2) return;
    const rows = this.terms.get(direction) ?? [];
    if (rows.length < MAX_CHOICES) rows.push({ index, v, circle, direction });
    this.terms.set(direction, rows);
  }

  private options(from: number, factor: number): Choice[] {
    const out: Choice[] = [];
    for (const [d, path] of this.paths.tree(from)) {
      const available = this.terms.get(d);
      if (!available) continue;
      for (const chord of available) {
        out.push({ chord, path, factor });
        if (out.length === MAX_CHOICES) return out;
      }
    }
    return out;
  }

  weights(target: Vector): Vector[] {
    if (!validVector(target) || !this.terms.size || target.size > 5) return [];
    const choices: Choice[][] = [];
    for (const [i, k] of target) {
      if (i === CONST) continue;
      if (Math.abs(k) > 2) return [];
      const options = this.options(i, k);
      if (!options.length) return [];
      choices.push(options);
    }
    if (choices.length < 2 || choices.length > 4) return [];
    choices.sort((a, b) => a.length - b.length);
    const results: Vector[] = [];
    let trials = 0;
    const visit = (parts: Choice[], circle?: string): void => {
      const current = choices[parts.length];
      if (!current) {
        trials++;
        const w = attempt(parts, target.get(CONST) ?? 0, this.paths);
        if (w) results.push(w);
        return;
      }
      for (const option of current) {
        if (trials >= MAX_TRIALS) return;
        if (circle && circle !== option.chord.circle) continue;
        parts.push(option);
        visit(parts, option.chord.circle);
        parts.pop();
      }
    };
    visit([]);
    return results;
  }
}
