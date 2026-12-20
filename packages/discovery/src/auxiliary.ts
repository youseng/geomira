/** A fair and bounded supplementary scan over the existing kinds, with inline arguments. */
import { reflectedSections } from './auxiliary-axis';
import { centerAngles } from './auxiliary-angles';
import { definitions } from './triangle-library';
import { axes, polars, otherPoints, projections, newMarks } from './auxiliary-circles';
import { centerCircles, contactLengths } from './auxiliary-contacts';
import { reflectedChords } from './auxiliary-reflection';
import { sections } from './auxiliary-sections';
import { pairedSecants } from './auxiliary-secants';
import { reflectedDisplacements } from './auxiliary-displacements';
import { contactTransfer } from './contact-transfer';
import { configurationRadii } from './configuration-radii';
import { desargues } from './desargues';
import { reim } from './reim';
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
import { ninePointRadii } from './ninepoint-auxiliary';
import type { KnownPoint, LibraryEnv } from './patterns';
import { ProbePool } from './probe-pool';
import { grouped } from './text';
import type { Ticking } from './ticking';
import type { Unit } from './group';
import type { BaseTriangle, DiscoveryEnv, FindJob } from './types';

/** Every unsuccessful lookup consumes an attempt. All patterns still share
 * the global auxiliary allowance. The label is also the visible limit text. */
function* bounded(v: AuxView, label: string, scan: Attempts): Attempts {
  let count = 0;
  for (const p of scan) {
    if (count >= v.s.budget.patternLimit) {
      v.s.caps.push(`Checked ${grouped(count)} ${label} (limit reached)`);
      return;
    }
    count++;
    yield p;
  }
}

function* collect(v: AuxView, library: LibraryEnv): Ticking<Proposal[]> {
  const rows: Proposal[] = [];
  const s = v.s;
  const defs = yield* definitions(library);
  const scans = new Map<string, Attempts>([
    ['bisectors', bisectors(v)],
    ['intersections', crossings(v)],
    ['directions', directions(v)],
    ['midpoints', midpoints(v)],
    ['power', axes(v)],
    ['polar', polars(v)],
    ['other', otherPoints(v)],
    ['feet', projections(v)],
    ['perspective', desargues(v, library.triangles)],
    ['centers', centerCircles(v)],
    ['contacts', contactLengths(v)],
    ['radii', ninePointRadii(v, library)],
    [
      'configuration lengths',
      bounded(v, 'radius and contact patterns', configurationRadii(v, library, defs)),
    ],
    ['sections', bounded(v, 'triangle section patterns', sections(v))],
    [
      'paired secants',
      bounded(v, 'second intersections of secants', pairedSecants(v, library.doc)),
    ],
    ['reflections', bounded(v, 'chord reflections', reflectedChords(v))],
    ['reim', bounded(v, 'Reim patterns', reim(v, library))],
    ['transfer', bounded(v, 'transfers of tangency', contactTransfer(v))],
    ['displacements', bounded(v, 'reflected displacements', reflectedDisplacements(v))],
    ['axis cuts', bounded(v, 'cuts on symmetry axes', reflectedSections(v, library.doc))],
    ['angles', bounded(v, 'center and foot angles', centerAngles(v, defs))],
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

export function* auxiliaryUnits(
  job: FindJob,
  env: DiscoveryEnv,
  s: State,
  triangles: readonly BaseTriangle[] = [],
  points: readonly KnownPoint[] = [],
): Ticking<Unit[]> {
  const view = yield* auxiliaryView(job, env, s);
  const proposals = yield* collect(view, {
    doc: job.doc,
    registry: env.registry,
    ...s.budget,
    screen: s.screen,
    kinds: s.kinds,
    knowledge: s.knowledge,
    triangles,
    points,
  });
  if (proposals.length === 0) return [];
  const pool = new ProbePool(job.doc, env.registry);
  const tests = proposals.map((p) => ({
    kind: s.kinds.get(p.kind),
    standard: p.standard,
    expressions: p.args,
    args: p.args.map((e) =>
      e.kind === 'lit' ? { lit: e.value } : { id: e.kind === 'ref' ? e.id : pool.add(e) },
    ),
  }));
  const screen = yield* nearbySteps(pool.document(), env.registry, deriveSeed(job.seed, 0));
  if ('reason' in screen) return [];
  const units = new Map<string, Unit>();
  for (const { kind, args, standard, expressions } of tests) {
    yield undefined;
    if (!kind || screen.decide(kind, args).kind !== 'true') continue;
    if (!newMarks(view, expressions)) continue;
    const c = pool.candidate(kind, args);
    if (!units.has(c.key) || standard)
      units.set(c.key, {
        ...c,
        construction: false,
        parts: [c],
        ...(standard ? { standard } : {}),
      });
  }
  return [...units.values()];
}
