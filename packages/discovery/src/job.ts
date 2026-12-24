/**
 * The discovery jobs behind one entry point (ADR-0035 decision 15, ADR-0036 decision 6), for
 * the worker and the page's time-sliced fallback: `find`, `hunt` and `branchFix`, each a pure
 * generator with SPEC §16's protocol (progress after every bounded step; `cancel`; `stop` for
 * the host's time budget).
 */
import { inlineCommands } from '@geomira/kernel/command-expand';
import { restoreCommands } from '@geomira/kernel/command-restore';
import type { Document } from '@geomira/kernel/document';
import { assertNever } from '@geomira/num/assert';
import { runBranchFix, type BranchFixJob, type BranchFixOutcome } from './branch-fix';
import { runFind } from './find';
import { runHunt, type HuntJob, type HuntOutcome } from './hunt';
import type {
  DiscoveryCommand,
  DiscoveryEnv,
  DiscoveryProgress,
  FindJob,
  FindOutcome,
} from './types';

export type DiscoveryJob = FindJob | HuntJob | BranchFixJob;

export type DiscoveryOutcome = FindOutcome | HuntOutcome | BranchFixOutcome;

/** The positions found in `doc` as positions of the figure given, which uses its commands. */
function* asWritten(
  written: Document,
  doc: Document,
  hunt: Generator<DiscoveryProgress, HuntOutcome, DiscoveryCommand>,
): Generator<DiscoveryProgress, HuntOutcome, DiscoveryCommand> {
  const r = yield* hunt;
  if (r.kind !== 'positions' || doc === written) return r;
  const positions = r.positions.flatMap((p) => {
    const own = restoreCommands(written, doc, p.doc);
    return own === undefined ? [] : [{ ...p, doc: own }];
  });
  return { ...r, positions };
}

/** Runs any discovery job. */
export function runDiscoveryJob(
  job: DiscoveryJob,
  env: DiscoveryEnv,
): Generator<DiscoveryProgress, DiscoveryOutcome, DiscoveryCommand> {
  // Findings are looked for in the constructions a command stands for, so what holds by its
  // steps is known to be so; the objects are the figure's own (ADR-0279).
  const doc = inlineCommands(job.doc, env.registry);
  switch (job.kind) {
    case 'find':
      return runFind({ ...job, doc }, env);
    case 'hunt':
      return asWritten(job.doc, doc, runHunt({ ...job, doc }, env));
    case 'branchFix':
      // Its result is the figure itself with other branches, so the uses stay as written.
      return runBranchFix(job, { ...env, registry: env.registry.forDocument(job.doc) });
    default:
      return assertNever(job, 'discovery job');
  }
}
