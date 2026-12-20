/** Construction-only configuration patterns (ADR-0113). Confirmation belongs to the finder. */
import { makeCandidate } from './candidates';
import { asFact } from './confirm';
import { EQUILATERAL } from './configuration-library-equilateral';
import { TANGENT_ANGLES } from './configuration-library-tangent-angles';
import { MIQUEL } from './configuration-library-miquel';
import { RADICAL_AXIS } from './configuration-library-radical-axis';
import { RADICAL_CENTER } from './configuration-library-radical-center';
import { SIMSON } from './configuration-library-simson';
import { SPIRAL } from './configuration-library-spiral';
import { ConfigurationView, type Configuration, type Proposal } from './configuration-library-view';
import type { LibraryEnv, LibraryReport, StandardFact } from './patterns';
import { grouped } from './text';
import type { Ticking } from './ticking';

const ENTRIES: readonly Configuration[] = [
  SIMSON,
  MIQUEL,
  RADICAL_AXIS,
  RADICAL_CENTER,
  SPIRAL,
  EQUILATERAL,
  TANGENT_ANGLES,
];

function propose(env: LibraryEnv, entry: Configuration, p: Proposal): StandardFact | undefined {
  const kind = env.kinds.get(p.kind);
  const ids = p.ids.map((id) => ({ id }));
  const args = p.scale ? [...ids, { lit: p.scale }] : ids;
  if (kind === undefined || env.screen.decide(kind, args).kind !== 'true') return undefined;
  const { name, reason } = entry;
  const triangle = p.triangle === undefined ? {} : { triangle: p.triangle };
  return {
    fact: asFact(makeCandidate(kind, args)),
    source: { name, reason, parents: [], ...triangle },
  };
}

/** Interleave matchers so a dense family cannot spend the entire pattern budget first. */
export function* configurationLibrary(env: LibraryEnv): Ticking<LibraryReport> {
  const v = new ConfigurationView(env);
  yield* v.index();
  const running = new Map(ENTRIES.map((entry) => [entry, entry.match(v)]));
  const seen = new Set<string>();
  const facts: StandardFact[] = [];
  let attempts = 0;
  while (running.size > 0) {
    for (const [entry, steps] of running) {
      const step = steps.next();
      if (step.done) {
        running.delete(entry);
        continue;
      }
      if (attempts >= env.patternLimit)
        return { facts, caps: ['Configuration pattern limit reached (' + grouped(attempts) + ')'] };
      if (++attempts % 16 === 0) yield undefined;
      if (step.value === undefined) continue;
      const p = propose(env, entry, step.value);
      if (p === undefined || seen.has(p.fact.key)) continue;
      if (facts.length >= env.factLimit)
        return {
          facts,
          caps: ['Configuration fact limit reached (' + grouped(facts.length) + ')'],
        };
      facts.push(p);
      seen.add(p.fact.key);
    }
  }
  return { facts, caps: [] };
}
