/** A result must hold on the current drawing and in the local job, for the exact claim printed. */
import { precisionSteps, type GuardedScreen } from './precision';
import { screenSteps } from '@geomira/claims/screen';
import { evalClaim } from '@geomira/claims/eval-claim';
import { callsOf } from '@geomira/claims/expr-path';
import { hypothesesInFigure } from '@geomira/claims/figure-hypotheses';
import { challenges, jointChallenges, sliderChallenges } from './challenges';
import { runJob } from '@geomira/claims/job';
import type { ClaimKinds } from '@geomira/claims/kind-registry';
import { closureOf } from '@geomira/claims/probes';
import type { Verdict } from '@geomira/claims/verdict';
import type { Document } from '@geomira/kernel/document';
import { refsOf } from '@geomira/kernel/expr';
import { deriveSeed } from '@geomira/num/rng';
import type { Ticking } from './ticking';
import { claimArgsOf, type DiscoveryEnv, type Fact, type FindJob } from './types';

export interface CheckEnv {
  readonly job: FindJob;
  readonly env: DiscoveryEnv;
  readonly kinds: ClaimKinds;
  readonly n: number;
  readonly screen?: GuardedScreen;
}

export function withFact(
  doc: Document,
  f: Pick<Fact, 'kind' | 'args' | 'expressions'>,
): { doc: Document; id: number } {
  const id = doc.nextId;
  return {
    doc: {
      ...doc,
      nextId: id + 1,
      claims: [...doc.claims, { id, kind: f.kind, args: claimArgsOf(f) }],
    },
    id,
  };
}

/**
 * A distance or side comparison can switch branches even when its roots remain well apart.
 * Challenge single and joint motions in the free inputs’ own charts. The extra
 * checks can only veto an answer. Nondecisions and rejected hypotheses never count as evidence.
 */
function* branchChallenge(
  e: CheckEnv & { screen: GuardedScreen },
  f: Fact,
  w: ReturnType<typeof withFact>,
): Ticking<string | undefined> {
  const args = claimArgsOf(f);
  const dependencies = closureOf(w.doc, args.flatMap(refsOf));
  const defs = w.doc.objects.filter((o) => dependencies.has(o.id)).map((o) => o.def);
  const symbols = [...args, ...defs];
  const branch = symbols.some((expr) =>
    // Condition paths encode their branch in the mode and ranking point.
    callsOf(expr).some(
      ({ call }) =>
        call.tool === 'condition_path' || call.selectors.some((s) => s.kind !== 'other'),
    ),
  );
  // An ordinary angle can change lift and an incidence can leave a range without a selector.
  const sensitive = branch || ['angle_eq', 'angle_sum', 'angle_diff', 'on'].includes(f.kind);
  const slider = symbols.some((expr) => callsOf(expr).some(({ call }) => call.tool === 'param'));
  if (!sensitive && !slider) return undefined;
  const { screen } = e;
  const probes = sensitive ? [challenges, jointChallenges] : [];
  if (slider) probes.push(sliderChallenges);
  for (const probe of probes)
    for (const d of probe(w.doc, screen, dependencies)) {
      yield undefined;
      if (
        d.assumptions.length &&
        hypothesesInFigure(d, e.env.registry).some((h) => h.status !== 'holds')
      )
        continue;
      if (evalClaim(d, w.id, e.env.registry, { kinds: e.kinds }).value === 'false')
        return probe === sliderChallenges
          ? 'changes across the slider range'
          : 'changes on a nearby branch';
    }
  return undefined;
}

/** Retain only the check summary. Sample documents have no place in discovery results. */
function summary(v: Verdict): Verdict {
  const { example, counterexample, ...rest } = v;
  return example === undefined && counterexample === undefined ? v : rest;
}

/** One local test from the budget. A string is the reason a candidate was not confirmed. */
export function* checkFact(e: CheckEnv, f: Fact, run: number): Ticking<Verdict | string> {
  const w = withFact(e.job.doc, f);
  const it = runJob(
    {
      kind: 'testClaim',
      regime: 'local',
      doc: w.doc,
      claim: w.id,
      seed: deriveSeed(e.job.seed, run + 1),
      n: e.n,
    },
    {
      registry: e.env.registry,
      kinds: e.kinds,
      ...(e.env.entropy === undefined ? {} : { entropy: e.env.entropy }),
    },
  );
  for (let r = it.next(); ; r = it.next()) {
    if (r.done !== true) {
      yield undefined;
      continue;
    }
    if (r.value.kind !== 'verdict')
      return r.value.kind === 'invalid' ? r.value.reason : 'cancelled';
    const v = r.value.verdict;
    if (v.kind !== 'holds') return v.kind;
    if (v.current?.value !== 'true') return 'does not hold in this drawing';
    const screen =
      e.screen ?? (yield* screenSteps(e.job.doc, e.env.registry, deriveSeed(e.job.seed, 0)));
    const kind = e.kinds.get(f.kind);
    if ('reason' in screen || !kind) return 'cannot check this drawing';
    const p = e.screen?.precision ?? (yield* precisionSteps(e.job.doc, e.env.registry, screen.ctx));
    if (p.rejects(screen, kind, claimArgsOf(f))) return 'separated at higher precision';
    return (yield* branchChallenge({ ...e, screen }, f, w)) ?? summary(v);
  }
}
