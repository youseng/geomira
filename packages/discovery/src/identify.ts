/** ADR-0108. Convert matches to equality tests. Only keep a role after its equality is shown. */
import type { CheckEnv } from './local-check';
import type { Unit } from './group';
import { nearbySteps } from './nearby';
import type { KnownPoint } from './patterns';
import { ProbePool } from './probe-pool';
import type { Ticking } from './ticking';
import type { FoundFact, Recognition } from './types';
import { deriveSeed } from '@geomira/num/rng';

interface Plan {
  readonly definitions: KnownPoint[];
  readonly roles: Map<string, Recognition[]>;
  readonly units: Unit[];
}

/** The same tested equality can be used for a side shared by several triangles. */
export function* identify(e: CheckEnv, matches: readonly Recognition[]): Ticking<Plan> {
  const plan: Plan = { definitions: [], roles: new Map(), units: [] };
  const pool = new ProbePool(e.job.doc, e.env.registry);
  const proposed: { r: Recognition; id: number }[] = [];
  for (const r of matches) {
    if (r.byDefinition) plan.definitions.push({ ...r, byDefinition: true });
    else proposed.push({ r, id: pool.add(r.expression) });
  }
  const kind = e.kinds.get('equal');
  if (!kind || proposed.length === 0) return plan;
  const screen = yield* nearbySteps(pool.document(), e.env.registry, deriveSeed(e.job.seed, 0));
  if ('reason' in screen) return plan;
  for (const { r, id } of proposed) {
    yield undefined;
    const args = [{ id: r.point }, { id }];
    if (screen.decide(kind, args).kind !== 'true') continue;
    const c = pool.candidate(kind, args);
    const roles = plan.roles.get(c.key);
    if (roles) {
      roles.push(r);
      continue;
    }
    plan.roles.set(c.key, [r]);
    plan.units.push({ ...c, identification: r, parts: [c], construction: false });
  }
  return plan;
}

/** An absent, rejected or capped test cannot supply a theorem premise. */
export function knownPoints(plan: Plan, shown: readonly FoundFact[]): KnownPoint[] {
  const points = [...plan.definitions];
  for (const f of shown) {
    if (!f.identification) continue;
    for (const r of plan.roles.get(f.key) ?? [])
      points.push({ ...r, byDefinition: false, factKey: f.key });
  }
  return points;
}
