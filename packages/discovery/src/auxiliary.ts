/** A fair and bounded supplementary scan over the existing kinds, with inline arguments. */
import { axes, polars, otherPoints, projections } from './auxiliary-circles';
import { deriveSeed } from '@geomira/num/rng';
import {
  bisectors,
  crossings,
  directions,
  midpoints,
  type Attempts,
  type Proposal,
} from './auxiliary-search';
import { auxiliaryView, type AuxView } from './auxiliary-view';
import type { State } from './find-state';
import { nearbySteps } from './nearby';
import { ProbePool } from './probe-pool';
import { grouped } from './text';
import type { Ticking } from './ticking';
import type { Unit } from './group';
import type { DiscoveryEnv, FindJob } from './types';

function* collect(v: AuxView): Ticking<Proposal[]> {
  const rows: Proposal[] = [];
  const s = v.s;
  const scans = new Map<string, Attempts>([
    ['bisectors', bisectors(v)],
    ['intersections', crossings(v)],
    ['directions', directions(v)],
    ['midpoints', midpoints(v)],
    ['power', axes(v)],
    ['polar', polars(v)],
    ['other', otherPoints(v)],
    ['feet', projections(v)],
  ]);
  let seen = 0;
  while (scans.size > 0) {
    for (const [name, g] of scans) {
      const step = g.next();
      if (step.done) {
        scans.delete(name);
        continue;
      }
      if (seen >= s.budget.inlineLimit) {
        s.caps.push(`Checked ${grouped(seen)} auxiliary candidates (limit reached)`);
        return rows;
      }
      if (++seen % 32 === 0) yield undefined;
      if (step.value === undefined) continue;
      if (rows.length >= s.budget.factLimit) {
        s.caps.push(`Kept ${grouped(rows.length)} auxiliary matches (limit reached)`);
        return rows;
      }
      rows.push(step.value);
    }
  }
  return rows;
}

export function* auxiliaryUnits(job: FindJob, env: DiscoveryEnv, s: State): Ticking<Unit[]> {
  const view = yield* auxiliaryView(job, env, s);
  const proposals = yield* collect(view);
  if (proposals.length === 0) return [];
  const pool = new ProbePool(job.doc, env.registry);
  const tests = proposals.map((p) => ({
    kind: s.kinds.get(p.kind),
    args: p.args.map((e) => ({ id: e.kind === 'ref' ? e.id : pool.add(e) })),
  }));
  const screen = yield* nearbySteps(pool.document(), env.registry, deriveSeed(job.seed, 0));
  if ('reason' in screen) return [];
  const units = new Map<string, Unit>();
  for (const { kind, args } of tests) {
    yield undefined;
    if (!kind || screen.decide(kind, args).kind !== 'true') continue;
    const c = pool.candidate(kind, args);
    units.set(c.key, { ...c, construction: false, parts: [c] });
  }
  return [...units.values()];
}
