/** A result must hold on the current drawing and in the local job, for the exact claim printed. */
import { LOCAL_SIGMA } from '@geomira/claims/constants';
import { evalClaim } from '@geomira/claims/eval-claim';
import { callsOf } from '@geomira/claims/expr-path';
import { hypothesesInFigure } from '@geomira/claims/figure-hypotheses';
import { findFree, readFree, writeFree } from '@geomira/claims/free';
import { runJob } from '@geomira/claims/job';
import type { ClaimKinds } from '@geomira/claims/kind-registry';
import { closureOf } from '@geomira/claims/probes';
import type { Verdict } from '@geomira/claims/verdict';
import type { Document } from '@geomira/kernel/document';
import { refsOf } from '@geomira/kernel/expr';
import { figureDiameter } from '@geomira/kernel/figure-size';
import { add, fromNumber } from '@geomira/num/rational';
import { deriveSeed } from '@geomira/num/rng';
import type { Ticking } from './ticking';
import { claimArgsOf, type DiscoveryEnv, type Fact, type FindJob } from './types';

export interface CheckEnv {
  readonly job: FindJob;
  readonly env: DiscoveryEnv;
  readonly kinds: ClaimKinds;
  readonly n: number;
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
 * Challenge one free point at a time on the local Gaussian's four-sigma circle. The extra
 * checks can only veto an answer. Nondecisions and rejected hypotheses never count as evidence.
 */
const RAYS = 8;
const POINTS = 8;

function* branchChallenge(e: CheckEnv, f: Fact, w: ReturnType<typeof withFact>): Ticking<boolean> {
  const size = figureDiameter(w.doc);
  if (size === undefined || !(size > 0) || !Number.isFinite(size)) return true;
  const args = claimArgsOf(f);
  const dependencies = closureOf(w.doc, args.flatMap(refsOf));
  const defs = w.doc.objects.filter((o) => dependencies.has(o.id)).map((o) => o.def);
  const branch = [...args, ...defs].some((expr) =>
    callsOf(expr).some(({ call }) => call.selectors.some((s) => s.kind !== 'other')),
  );
  // The ordinary angle changes its lift at a collinearity even without a selector.
  if (!branch && !['angle_eq', 'angle_sum', 'angle_diff'].includes(f.kind)) return true;
  const points = findFree(w.doc, () => undefined)
    .filter((p) => p.kind === 'point' && dependencies.has(p.id))
    .slice(0, POINTS);
  const distance = 4 * LOCAL_SIGMA * size;
  for (const input of points) {
    const [x, y] = readFree(w.doc, input) ?? [];
    if (x === undefined || y === undefined) continue;
    for (let i = 0; i < RAYS; i++) {
      yield undefined;
      const phi = (i * 2 * Math.PI) / RAYS;
      const values = [
        add(x, fromNumber(distance * Math.cos(phi))),
        add(y, fromNumber(distance * Math.sin(phi))),
      ];
      const d = writeFree(w.doc, [{ input, values }]);
      if (
        d.assumptions.length &&
        hypothesesInFigure(d, e.env.registry).some((h) => h.status !== 'holds')
      )
        continue;
      if (evalClaim(d, w.id, e.env.registry, { kinds: e.kinds }).value === 'false') return false;
    }
  }
  return true;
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
    if (!(yield* branchChallenge(e, f, w))) return 'changes on a nearby branch';
    return summary(v);
  }
}
