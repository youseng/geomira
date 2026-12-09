/**
 * Law L3 for the condition tools with selectors (ADR-0087). A call of sees on a line has up
 * to four candidates, so without a selector it is Undefined (ambiguous) in every field
 * (ADR-0043) and the generic oracle (l3-oracle.test.ts) can compare no defined value. Here
 * the planned figures of helpers/l3-plans-conditions.ts (a dyadic P on a short segment, the
 * condition's data built from P, so P is an exact solution) are evaluated with random
 * selectors: low-level along(±) / orient(±) (one slot), near(Q) / far_from(Q) (a ranker over
 * all slots), or none. FloatField agrees with RationalField (same kind, same Undefined
 * reason, numbers within 1e-9 relative) wherever no float decision saw a quantity within the
 * band (helpers/laws.ts bandWatch); every tool compares at least 50 defined samples.
 */
import { FloatField } from '@geomira/num/float-field';
import { rational, tryToNumber, type Rational } from '@geomira/num/rational';
import { RationalField } from '@geomira/num/rational-field';
import { createRng, deriveSeed, type Rng } from '@geomira/num/rng';
import { describe, expect, it } from 'vitest';
import { evaluate } from '../../src/evaluate';
import { call, lit, type Selector } from '../../src/expr';
import { numbersOf, type Capability, type Value } from '../../src/value';
import { Builder, REGISTRY, contextOf } from '../helpers/doc';
import { LAW_TIMEOUT, bandWatch, lawCount } from '../helpers/laws';
import { CONDITION_PLANNED, conditionPlan } from '../helpers/l3-plans-conditions';

const SAMPLES = lawCount(1200);
const MIN_DEFINED = lawCount(50);
const TOLERANCE = 1e-9;

const CAPS: Readonly<Record<string, readonly (readonly Capability[])[]>> = {
  sees: [
    ['linear', 'point', 'point', 'number'],
    ['linear', 'point', 'point', 'point', 'point', 'point'],
  ],
  dist_line: [['linear', 'linear', 'number']],
  area_point: [['linear', 'point', 'point', 'number']],
  sq_sum: [['linear', 'point', 'point', 'number']],
};

function sign(rng: Rng): 1 | -1 {
  return rng.nextFloat() < 0.5 ? 1 : -1;
}

function selectors(b: Builder, rng: Rng): Selector[] {
  const k = rng.nextInt(5);
  if (k === 0) return [];
  if (k === 1) return [{ kind: 'along', sign: sign(rng) }];
  if (k === 2)
    return [
      { kind: 'orient', sign: sign(rng) },
      { kind: 'along', sign: sign(rng) },
    ];
  const q = b.add(
    `N${String(b.doc.objects.length)}`,
    call('point', [
      lit(rational(BigInt(rng.nextInt(64) - 32), 4n)),
      lit(rational(BigInt(rng.nextInt(64) - 32), 4n)),
    ]),
  );
  return [k === 3 ? { kind: 'near', p: q } : { kind: 'far_from', p: q }];
}

function disagreement(f: Value<number>, r: Value<Rational>, scale: number): string | undefined {
  if (f.kind !== r.kind) return `kinds ${f.kind} vs ${r.kind}`;
  if (f.kind === 'undefined' && r.kind === 'undefined' && f.reason !== r.reason)
    return `reasons "${f.reason}" vs "${r.reason}"`;
  const [fs, rs] = [numbersOf(f), numbersOf(r)];
  if (fs.length !== rs.length) return 'shapes differ';
  for (const [i, x] of fs.entries()) {
    const e = rs[i] === undefined ? undefined : tryToNumber(rs[i]);
    if (e === undefined || !(Math.abs(x - e) <= TOLERANCE * Math.max(1, Math.abs(e), scale)))
      return `component ${String(i)}: ${String(x)} vs ${String(e)}`;
  }
  return undefined;
}

describe(
  `L3 (ADR-0087): condition tools with selectors, exact oracle (${String(SAMPLES)} samples)`,
  { timeout: LAW_TIMEOUT },
  () => {
    for (const [t, tool] of CONDITION_PLANNED.entries()) {
      it(tool, () => {
        let [defined, agree, excluded] = [0, 0, 0];
        const watch = bandWatch(FloatField);
        for (let k = 0; k < SAMPLES; k += 1) {
          const rng = createRng(deriveSeed(87, t * 1_000_000 + k));
          const options = CAPS[tool] ?? [];
          const caps = options[rng.nextInt(options.length)] ?? [];
          const b = new Builder();
          const args = conditionPlan(b, rng, tool, caps);
          if (args === undefined) continue;
          const x = b.add('x', call(tool, args, selectors(b, rng)));
          const ctx = contextOf(b.doc);
          watch.reset();
          const fv = evaluate(b.doc, REGISTRY, watch.field, ctx).values.get(x.id);
          const rv = evaluate(b.doc, REGISTRY, RationalField, ctx).values.get(x.id);
          if (fv === undefined || rv === undefined) throw new Error('missing value');
          if (rv.kind === 'inexact') continue;
          if (watch.touched()) {
            excluded += 1;
            continue;
          }
          expect(disagreement(fv, rv, ctx.scale), `${tool} sample ${String(k)}`).toBeUndefined();
          if (rv.kind === 'undefined') agree += 1;
          else defined += 1;
        }
        process.stdout.write(
          `L3 conditions ${tool}: ${String(defined)} defined + ${String(agree)} Undefined agree, ${String(excluded)} excluded (band)\n`,
        );
        expect(defined).toBeGreaterThanOrEqual(MIN_DEFINED);
      });
    }
  },
);
