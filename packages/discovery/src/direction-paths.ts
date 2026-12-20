/**
 * A short route through parallels, normals and known turns. Each edge u → v
 * records an *original* row u − v + c ≡ 0 (mod 180°), in one orientation.
 * Summation along a path cancels the intermediate variables exactly.
 * Missing, large or ambiguous components simply lose this shortcut.
 */
import { CONST, MODULUS, validVector, type Vector } from './lattice';

interface Edge {
  readonly to: number;
  readonly index: number;
  readonly factor: 1 | -1;
  readonly constant: number;
}
export type Path = readonly Edge[];
const MAX_EDGES = 256;
const MAX_TREES = 64;

function ends(v: Vector): { positive: number[]; negative: number[] } | undefined {
  const positive: number[] = [],
    negative: number[] = [];
  for (const [i, k] of v) {
    if (i === CONST) continue;
    if (!Number.isSafeInteger(k) || Math.abs(k) > 2) return undefined;
    for (let n = 0; n < Math.abs(k); n++) (k > 0 ? positive : negative).push(i);
    if (positive.length > 2 || negative.length > 2) return undefined;
  }
  if (!positive.length || positive.length !== negative.length) return undefined;
  return { positive, negative };
}

/** Repeated traversals add their coefficients. No divisions, including by two. */
function sum(arms: readonly Path[], target: number): Vector | undefined {
  const out: Vector = new Map();
  let total = 0;
  for (const path of arms)
    for (const e of path) {
      const k = (out.get(e.index) ?? 0) + e.factor;
      if (k === 0) out.delete(e.index);
      else out.set(e.index, k);
      total += e.factor * e.constant;
    }
  return (total - (target % MODULUS)) % MODULUS === 0 ? out : undefined;
}

export class DirectionPaths {
  private readonly edges = new Map<number, Edge[]>();
  private readonly trees = new Map<number, Map<number, Path>>();

  add(index: number, row: Vector): void {
    if (row.size > 3) return;
    const vars = ends(row);
    const c = row.get(CONST) ?? 0;
    if (!vars || vars.positive.length !== 1 || !Number.isSafeInteger(c)) return;
    const [u] = vars.positive,
      [v] = vars.negative;
    if (u === undefined || v === undefined) return;
    this.trees.clear();
    const link = (from: number, to: number, factor: 1 | -1) => {
      const list = this.edges.get(from) ?? [];
      if (list.length < MAX_EDGES) list.push({ to, index, factor, constant: c % MODULUS });
      this.edges.set(from, list);
    };
    link(u, v, 1);
    link(v, u, -1);
  }

  /** A minimum-edge path per reachable variable, in stable insertion order. */
  tree(from: number): Map<number, Path> {
    const known = this.trees.get(from);
    if (known) return known;
    const paths = new Map<number, Path>([[from, []]]);
    let visited = 0;
    outer: for (const [u, path] of paths) {
      for (const e of this.edges.get(u) ?? []) {
        if (++visited > MAX_EDGES) break outer;
        if (!paths.has(e.to)) paths.set(e.to, [...path, e]);
      }
    }
    if (this.trees.size < MAX_TREES) this.trees.set(from, paths);
    return paths;
  }

  weights(target: Vector): Vector[] {
    if (!validVector(target)) return [];
    const vars = ends(target);
    if (!vars) return [];
    const { positive, negative } = vars;
    if (positive.some((x) => !this.edges.has(x)) || negative.some((x) => !this.edges.has(x)))
      return [];
    const choices: Vector[] = [];
    for (let offset = 0; offset < positive.length; offset++) {
      const paths: Path[] = [];
      for (const [i, x] of positive.entries()) {
        const y = negative[(i + offset) % negative.length];
        const path = y === undefined ? undefined : this.tree(x).get(y);
        if (path) paths.push(path);
      }
      if (paths.length !== positive.length) continue;
      const w = sum(paths, target.get(CONST) ?? 0);
      if (w) choices.push(w);
    }
    return choices;
  }
}
