/** ADR-0137. A path in a union-find is not a short derivation. Keep a
 * concrete route through another member or schedule the actual link. */
import type { Candidate } from './candidates';
import { asFact } from './confirm';
import type { Knowledge } from './derive';
import { LONG_DERIVATION_COST, traceTo } from './explain';
import { equalityPairs, type Unit } from './group';
import { validPremise } from './provenance';
import { TICK, type Ticking } from './ticking';
import type { Derivation, Fact } from './types';

type Row = Map<string, Candidate>;

function join(f: Fact, a: Derivation, b: Derivation): Derivation | undefined {
  const x = a.steps.at(-1)?.output,
    y = b.steps.at(-1)?.output;
  if (!x || !y || x === y || x === f.key || y === f.key || a.parents.length || b.parents.length)
    return undefined;
  if (a.steps.some((s) => s.output === f.key) || b.steps.some((s) => s.output === f.key))
    return undefined;
  const cost = a.cost + b.cost + 1;
  if (cost >= LONG_DERIVATION_COST) return undefined;
  const d = traceTo(
    {
      rule: 'part',
      cost,
      parents: [],
      steps: [
        ...a.steps,
        ...b.steps,
        { rule: 'Transitivity of equality', inputs: [x, y], output: f.key },
      ],
    },
    f.key,
  );
  return d.steps.at(-1)?.output === f.key && validPremise({ ...f, derivation: d }) ? d : undefined;
}

class Bridges {
  private readonly edges = new Map<string, Row>();
  private readonly known = new Map<string, Derivation | undefined>();
  constructor(private readonly k: Knowledge) {}

  add(c: Candidate) {
    for (const [x, y] of equalityPairs(c)) {
      this.connect(x, y, c);
      this.connect(y, x, c);
    }
  }

  private connect(x: string, y: string, c: Candidate) {
    const row = this.edges.get(x) ?? new Map<string, Candidate>();
    row.set(y, c);
    this.edges.set(x, row);
  }

  private read(c: Candidate) {
    if (!this.known.has(c.key)) this.known.set(c.key, this.k.explain(asFact(c)));
    return this.known.get(c.key);
  }

  *short(c: Candidate, f: Fact): Ticking<Derivation | undefined> {
    const pair = equalityPairs(c)[0];
    if (!pair) return undefined;
    const left = this.edges.get(pair[0]),
      right = this.edges.get(pair[1]);
    if (!left || !right) return undefined;
    let best: Derivation | undefined;
    let count = 0;
    for (const [mid, x] of left) {
      if (++count % 8 === 0) yield undefined;
      const y = right.get(mid);
      if (!y) continue;
      const a = this.read(x),
        b = this.read(y);
      const d = a && b && join(f, a, b);
      if (d && (!best || d.cost < best.cost)) best = d;
      if (best?.cost === 1) break;
    }
    return best;
  }
}

/** Every member declared short at the screen is already in the construction
 * list. A synthesized link or an expensive member needs its own witness. */
export function* constructionClass(
  k: Knowledge,
  u: Unit,
  listed: Fact[],
  test: Unit[],
  long: Set<string>,
): Ticking<void> {
  const known = new Set<string>();
  let i = 0;
  for (const m of u.members ?? []) {
    if (++i % TICK === 0) yield undefined;
    if (m.construction) known.add(m.c.key);
  }
  let graph: Bridges | undefined;
  const seen = new Set<string>();
  for (const c of [...u.parts, ...(u.chain ?? [])]) {
    if (++i % 8 === 0) yield undefined;
    if (seen.has(c.key)) continue;
    seen.add(c.key);
    const f = asFact(c);
    if (known.has(c.key)) {
      listed.push(f);
      continue;
    }
    const d = k.explain(f);
    if (d && d.cost < LONG_DERIVATION_COST) {
      listed.push(f);
      continue;
    }
    if (!graph) {
      graph = new Bridges(k);
      for (const m of u.members ?? []) {
        if (++i % TICK === 0) yield undefined;
        if (m.construction) graph.add(m.c);
      }
    }
    const short = yield* graph.short(c, f);
    if (short) listed.push({ ...f, derivation: short });
    else {
      if (d) long.add(c.key);
      test.push({ ...c, parts: [c], construction: false });
    }
  }
}
