/**
 * Standard triangle configurations (ADR-0109). This stage proposes, never confirms.
 * A returned fact still needs the finder's current-figure and local tests before use.
 */
import { makeCandidate } from './candidates';
import { asFact } from './confirm';
import type { LibraryEnv, LibraryReport, StandardFact } from './patterns';
import type { Ticking } from './ticking';
import { EULER_ENTRIES } from './triangle-library-euler';
import { EXCENTRAL_ENTRIES } from './triangle-library-excentral';
import { NINE_POINT_ENTRY } from './triangle-library-nine';
import { ORTHIC_ENTRY } from './triangle-library-orthic';
import { TANGENT_LENGTH_ENTRY } from './triangle-library-tangents';
import { SYMMEDIAN_ENTRY } from './triangle-library-symmedians';
import {
  Definitions,
  Triangle,
  type Statement,
  type TriangleEntry,
} from './triangle-library-patterns';

const BATCH = 16;
const ENTRIES: readonly TriangleEntry[] = [
  ...EULER_ENTRIES,
  NINE_POINT_ENTRY,
  ORTHIC_ENTRY,
  ...EXCENTRAL_ENTRIES,
  TANGENT_LENGTH_ENTRY,
  SYMMEDIAN_ENTRY,
];

export function* definitions(env: LibraryEnv): Ticking<Definitions> {
  const defs = new Definitions(env);
  let work = 0;
  for (const o of env.doc.objects) {
    defs.addObject(o.id, o.def);
    if (++work % BATCH === 0) yield undefined;
  }
  for (const p of env.points) {
    defs.addPoint(p);
    if (++work % BATCH === 0) yield undefined;
  }
  return defs;
}

interface Attempt {
  readonly source: StandardFact['source'];
  readonly statement: Statement;
}

function* attempts(defs: Definitions): Generator<Attempt | undefined, void, unknown> {
  const { env } = defs;
  for (const triangle of env.triangles) {
    yield undefined;
    const view = new Triangle(triangle, defs);
    if (!view.proper(...view.vertices)) continue;
    for (const { name, reason, requires, match } of ENTRIES) {
      yield undefined;
      if (!requires.every((r) => view.role(r) !== undefined)) continue;
      for (const statement of match(view)) {
        if (statement)
          yield { statement, source: { name, reason, triangle, parents: statement.parents } };
        else yield undefined;
      }
    }
  }
}

/** Bound even unsuccessful searches, and announce each cutoff that stopped the search. */
export function* triangleLibrary(env: LibraryEnv): Ticking<LibraryReport> {
  const caps: string[] = [];
  const facts = new Map<string, StandardFact>();
  const defs = yield* definitions(env);
  let count = 0;
  for (const s of attempts(defs)) {
    if (count >= env.patternLimit) {
      caps.push(`Checked ${String(count)} triangle patterns before reaching the pattern limit.`);
      break;
    }
    if (++count % BATCH === 0) yield undefined;
    if (!s) continue;
    const { statement, source } = s;
    const spec = env.kinds.get(statement.kind);
    if (!spec || env.screen.decide(spec, statement.args).kind !== 'true') continue;
    const fact = asFact(makeCandidate(spec, [...statement.args]));
    if (facts.has(fact.key)) continue;
    if (facts.size >= env.factLimit) {
      caps.push(
        `Kept ${String(facts.size)} standard triangle facts before reaching the fact limit.`,
      );
      break;
    }
    facts.set(fact.key, { fact, source });
  }
  return { facts: [...facts.values()], caps };
}
