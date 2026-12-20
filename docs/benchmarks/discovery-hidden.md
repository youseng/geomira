# What an inspection can recover

A hidden match is a miss in both the [saved-goal benchmark](discovery-final.md) and the [solution review](discovery-solutions.md). This follow-up asks whether a solver could still open the matching entry and see its reason. It counts **only hidden targets**. It does not add any credit to the displayed results.

The [inspector](../../packages/discovery/src/inspect.ts) took the first matching stored entry on each search, using the ordinary public inspection path without a time limit. An entry in the construction list can follow from definitions and their consequences alone. Other entries are filed under an earlier displayed result. The app withholds the statement if local checking or the explanation fails.

<!-- prettier-ignore -->
| Target | Hidden | Under construction | Under results | Opened | Withheld | Audit failures |
| --- | --- | --- | --- | --- | --- | --- |
| Saved goal | 15 | 0 | 15 | 15 | 0 | 0 |
| Solution step | 35 | 13 | 22 | 35 | 0 | 0 |
| All | 50 | 13 | 37 | 50 | 0 | 0 |

Each revealed statement was checked again on the current drawing and on 50 independent local placements. This tests the actual stored expression, which may use a different order of arguments or contain more members than the target. The additional interval check had 2,550 compatible results, 0 conflicts and 0 unavailable or undefined evaluations.

## Where to look

Ranks refer to the complete, seeded run. “Result 3, item 2” means the second consequence of the third result in benchmark order. Construction items appear in a separate list. Class and configuration folds can group results, and app seeds and time limits can change the list. Cost is the internal [derivation cost](../adr/0107-discovery-derivations.md), with 20 as the threshold for a long route.

<!-- prettier-ignore -->
| Drawing | Target | Matched expression | Location | Inspection | Cost | Actual statement |
| --- | --- | --- | --- | --- | --- | --- |
| [isl-2006-g4](../../examples/isl/isl-2006-g4.geo) | Step | `∡CDJ = ∡KLA` | Result 3, item 11 | numeric, 200/200 | 4 | `∡JDC = ∡ALK` |
| [isl-2006-g6](../../examples/isl/isl-2006-g6.geo) | Step | `collinear(E, D, B)` | Construction, item 4 | numeric, 200/200 | 12 | `collinear(D, E, B)` |
| [isl-2006-g7](../../examples/isl/isl-2006-g7.geo) | Step | `parallel(p_a, line(B, C))` | Result 31, item 1 | numeric, 200/200 | 3 | `parallel(p_a, line(B, C))` |
| [isl-2007-g7](../../examples/isl/isl-2007-g7.geo) | Step | `∡KID = ∡IAD` | Result 10, item 1 | numeric, 200/200 | 2 | `∡DAI = ∡DIK` |
| [isl-2008-g2](../../examples/isl/isl-2008-g2.geo) | Step | `concyclic(C, D, F, E)` | Result 2, item 5 | numeric, 197/200 | 3 | `concyclic(D, C, E, F)` |
| [isl-2011-g1](../../examples/isl/isl-2011-g1.geo) | Step | `∠C'LB' + ∠CAB = 180` | Construction, item 270 | numeric, 200/200 | 4 | `∠B'LC' + ∠BAC = 180` |
| [isl-2011-g6](../../examples/isl/isl-2011-g6.geo) | Step | `AD = DF` | Result 10, item 3 | numeric, 200/200 | 1 | `DF = AD` |
| [isl-2012-g2](../../examples/isl/isl-2012-g2.geo) | Step | `∠FDG = ∠FBE` | Construction, item 416 | numeric, 200/200 | 11 | `∠FDG = ∠EBF` |
| [isl-2012-g6](../../examples/isl/isl-2012-g6.geo) | Step | `concyclic(A, E, F, P)` | Construction, item 8 | numeric, 200/200 | 13 | `concyclic(A, F, E, P)` |
| [isl-2013-g1](../../examples/isl/isl-2013-g1.geo) | Step | `on(A, radical_axis(ω_1, ω_2))` | Result 3, item 1 | exact over Q, 200/200 | 3 | `on(A, radical_axis(ω_1, ω_2))` |
| [isl-2014-g1](../../examples/isl/isl-2014-g1.geo) | Step | `∠BMP = ∠NCQ` | Result 5, item 18 | numeric, 200/200 | 11 | `∠QCN = ∠BMP` |
| [isl-2014-g5](../../examples/isl/isl-2014-g5.geo) | Step | `∠BAC = ∠HAD` | Construction, item 84 | numeric, 200/200 | 8 | `∠DAH = ∠CAB` |
| [isl-2015-g1](../../examples/isl/isl-2015-g1.geo) | Step | `concyclic(B, G, C, H)` | Construction, item 38 | exact over Q, 200/200 | 9 | `concyclic(B, C, H, G)` |
| [isl-2015-g2](../../examples/isl/isl-2015-g2.geo) | Step | `∠KFA = ∠AGL` | Result 6, item 7 | numeric, 197/200 | 1 | `∠AGL = ∠AFK` |
| [isl-2015-g7](../../examples/isl/isl-2015-g7.geo) | Step | `∠QWV = ∠VUP` | Result 20, item 41 | numeric, 200/200 | 12 | `∠VWQ = ∠VUP` |
| [isl-2016-g1](../../examples/isl/isl-2016-g1.geo) | Step | `concyclic(E, F, M, X)` | Result 17, item 6 | numeric, 200/200 | 10 | `concyclic(F, E, M, X)` |
| [isl-2016-g2](../../examples/isl/isl-2016-g2.geo) | Step | `∡FIB = ∡ICB` | Result 6, item 5 | numeric, 200/200 | 11 | `∡BIF = ∡BCI` |
| [isl-2016-g4](../../examples/isl/isl-2016-g4.geo) | Goal | `on(J, w)` | Result 13, item 7 | numeric, 200/200 | 1 | `on(J, w)` |
| [isl-2016-g6](../../examples/isl/isl-2016-g6.geo) | Goal | `perpendicular(line(P, Q), line(A, C))` | Result 13, item 1 | numeric, 200/200 | 2 | `perpendicular(line(A, C), line(P, Q))` |
| [isl-2016-g6](../../examples/isl/isl-2016-g6.geo) | Step | `on(Q, ω)` | Result 8, item 13 | numeric, 200/200 | 1 | `on(Q, ω)` |
| [isl-2017-g1](../../examples/isl/isl-2017-g1.geo) | Goal | `concurrent(m, line(A, C), line(B, D))` | Result 3, item 1 | numeric, 200/200 | 2 | `concurrent(m, line(B, D), line(C, A))` |
| [isl-2017-g2](../../examples/isl/isl-2017-g2.geo) | Step | `parallel(line(R, J), line(A, R'))` | Construction, item 292 | numeric, 200/200 | 19 | `parallel(line(R, J), line(R', A))` |
| [isl-2018-g4](../../examples/isl/isl-2018-g4.geo) | Goal | `concurrent(line(A, A_2), line(B, B_2), line(C, C_2))` | Result 2, item 2 | exact over Q, 200/200 | 3 | `concurrent(a, b, c)` |
| [isl-2018-g4](../../examples/isl/isl-2018-g4.geo) | Step | `∡BA_1C = ∡B_2A_1C_2` | Result 11, item 48 | exact over Q, 200/200 | 8 | `∡B_2A_1C_2 = ∡BA_1C` |
| [isl-2019-g1](../../examples/isl/isl-2019-g1.geo) | Step | `on(T, Γ)` | Result 2, item 8 | exact over Q, 200/200 | 1 | `on(T, Γ)` |
| [isl-2019-g2](../../examples/isl/isl-2019-g2.geo) | Step | `∡FDB = ∡CDE` | Result 4, item 19 | exact over Q, 200/200 | 7 | `∡EDC = ∡BDF` |
| [isl-2020-g2](../../examples/isl/isl-2020-g2.geo) | Goal | `AQ = BQ` | Result 3, item 1 | numeric, 200/200 | 1 | `AQ = BQ` |
| [isl-2021-g1](../../examples/isl/isl-2021-g1.geo) | Step | `concyclic(A, B, C, R)` | Result 1, item 1 | exact over Q, 200/200 | 13 | `concyclic(A, B, C, R)` |
| [isl-2022-g2](../../examples/isl/isl-2022-g2.geo) | Step | `∡ABC = ∡CBX` | Construction, item 63 | exact over Q, 200/200 | 14 | `∡CBX = ∡ABC` |
| [isl-2022-g3](../../examples/isl/isl-2022-g3.geo) | Step | `∠CBD = ∠AQD` | Result 5, item 4 | numeric, 200/200 | 3 | `∠CBD = ∠AQD` |
| [isl-2022-g4](../../examples/isl/isl-2022-g4.geo) | Goal | `tangent(line(D, Z), u)` | Result 13, item 4 | exact over Q, 200/200 | 4 | `tangent(line(D, Z), u)` |
| [isl-2022-g8](../../examples/isl/isl-2022-g8.geo) | Step | `concyclic(B, I, J, B')` | Result 9, item 1 | numeric, 200/200 | 13 | `concyclic(I, J, B, B')` |
| [isl-2023-g2](../../examples/isl/isl-2023-g2.geo) | Goal | `on(E, ω)` | Result 3, item 7 | numeric, 200/200 | 1 | `on(E, ω)` |
| [isl-2024-g2](../../examples/isl/isl-2024-g2.geo) | Goal | `∠KIL + ∠YPX = 180°` | Result 11, item 33 | numeric, 200/200 | 2 | `∠KIL + ∠XPY = 180` |
| [isl-2024-g3](../../examples/isl/isl-2024-g3.geo) | Step | `concyclic(C, E, K, L)` | Result 15, item 2 | numeric, 200/200 | 1 | `concyclic(C, E, K, L)` |
| [isl-2024-g4](../../examples/isl/isl-2024-g4.geo) | Goal | `parallel(line(P, Q), line(A, B))` | Result 1, item 1 | exact over Q, 200/200 | 4 | `parallel(line(A, B), line(P, Q))` |
| [isl-2024-g5](../../examples/isl/isl-2024-g5.geo) | Goal | `∠WAY = ∠ZAX` | Result 1, item 3 | numeric, 200/200 | 1 | `∠XAZ = ∠WAY` |
| [isl-2024-g5](../../examples/isl/isl-2024-g5.geo) | Step | `∠ZAK = ∠IAY` | Result 2, item 4 | numeric, 200/200 | 1 | `∠KAZ = ∠IAY` |
| [isl-2024-g6](../../examples/isl/isl-2024-g6.geo) | Goal | `∠BAJ = ∠JAC` | Result 1, item 17 | numeric, 200/200 | 17 | `∠CAJ = ∠BAJ` |
| [isl-2025-g2](../../examples/isl/isl-2025-g2.geo) | Goal | `perpendicular(line(B, Y), line(C, X))` | Result 4, item 1 | numeric, 200/200 | 2 | `perpendicular(line(B, Y), line(C, X))` |
| [isl-2025-g2](../../examples/isl/isl-2025-g2.geo) | Step | `∠BI_CY = ∠XI_BC` | Construction, item 370 | numeric, 200/200 | 16 | `∠CI_BX = ∠BI_CY` |
| [isl-2025-g3](../../examples/isl/isl-2025-g3.geo) | Goal | `perpendicular(line(C, X), line(A, B))` | Result 5, item 1 | exact over Q, 200/200 | 10 | `perpendicular(line(A, B), line(C, X))` |
| [isl-2025-g4](../../examples/isl/isl-2025-g4.geo) | Step | `concyclic(D, A, M, P)` | Construction, item 253 | numeric, 200/200 | 8 | `concyclic(M, A, D, P)` |
| [isl-2025-g5](../../examples/isl/isl-2025-g5.geo) | Goal | `∠DRO = ∠ORB` | Result 7, item 1 | numeric, 200/200 | 7 | `∠BRO = ∠DRO` |
| [isl-2025-g6](../../examples/isl/isl-2025-g6.geo) | Step | `on(Q, Ω)` | Result 10, item 25 | exact over Q, 200/200 | 1 | `on(Q, Ω)` |
| [imo-2015-p4](../../examples/imo/imo-2015-p4.geo) | Step | `∠KFA = ∠BGE` | Construction, item 771 | numeric, 200/200 | 15 | `∠BGE = ∠AFK` |
| [imo-2016-p1](../../examples/imo/imo-2016-p1.geo) | Step | `concyclic(E, F, M, X)` | Result 21, item 38 | numeric, 200/200 | 14 | `concyclic(F, E, M, X)` |
| [imo-2017-p4](../../examples/imo/imo-2017-p4.geo) | Step | `parallel(line(R, K), line(A, T))` | Construction, item 292 | numeric, 200/200 | 19 | `parallel(line(R, K), line(T, A))` |
| [imo-2024-p4](../../examples/imo/imo-2024-p4.geo) | Goal | `∠KIL + ∠YPX = 180°` | Result 11, item 32 | numeric, 200/200 | 2 | `∠KIL + ∠XPY = 180` |
| [imo-2025-p2](../../examples/imo/imo-2025-p2.geo) | Step | `concyclic(D, A, M, P)` | Construction, item 253 | numeric, 200/200 | 8 | `concyclic(M, A, D, P)` |

## Reproduction

Save the following at the checkout root as `inspect-matches.ts`. Run `pnpm exec tsx inspect-matches.ts` for the whole archive, or append drawing names to limit the search. This run used the drawings containing tier 5 goals or hidden steps in the two reference tables. The comparison checks the target after the ordinary search. Output indices start at zero. The audit uses the one-based target index in the sequence of saved goals followed by the additional step.

```ts
import { readFileSync } from 'node:fs';
import { claimKindRegistry } from './packages/claims/src/kind-registry';
import { inspectHidden, type HiddenLocation } from './packages/discovery/src/inspect';
import { drain } from './packages/discovery/src/ticking';
import {
  claimArgsOf,
  type Fact,
  type FactList,
  type FindResult,
} from './packages/discovery/src/types';
import { createRegistry } from './packages/kernel/src/registry';
import { printClaim } from './packages/lang/src/print-claim';
import { cryptoSource } from './packages/num/src/rng';
import { matcher } from './scripts/discovery-benchmark/match';
import { readFigure, run, score } from './scripts/discovery-benchmark/measure';
import { inspectLink } from './scripts/discovery-review/precision';
import type { Selection } from './scripts/discovery-review/review';

const registry = createRegistry();
const entropy = cryptoSource((b) => crypto.getRandomValues(b));
const choices: Selection[] = JSON.parse(
  readFileSync('docs/benchmarks/solution-steps.json', 'utf8'),
);
const filter = new Set(process.argv.slice(2));
function locate(result: FindResult, matches: (f: Fact) => boolean): HiddenLocation {
  function at(list?: FactList<Fact>) {
    return list ? [...list.shown, ...(list.remaining ?? [])].findIndex(matches) : -1;
  }
  const index = at(result.construction);
  if (index >= 0) return { owner: 'construction', index };
  for (const [owner, f] of result.facts.entries()) {
    const found = at(f.consequences);
    if (found >= 0) return { owner, index: found };
  }
  throw Error('Missing entry.');
}

function measure({ figure, claim }: Selection) {
  const source = readFileSync('examples/' + figure.slice(0, 3) + '/' + figure + '.geo', 'utf8');
  const { doc, goals } = readFigure(source, registry);
  const { result } = run(doc, registry);
  const extra = claim
    ? readFigure(source + '\nclaim ' + claim + '\n', registry).goals.slice(-1)
    : [];
  for (const [i, g] of [...goals, ...extra].entries()) {
    const [s] = score({ doc, goals: [g] }, registry, result);
    if (!s || s.reason || s.tier !== 5) continue;
    const loc = locate(result, matcher(doc, registry, claimKindRegistry(), g).matches);
    const record = {
      figure,
      target: i < goals.length ? 'Goal' : 'Step',
      claim: s.statement,
      ...loc,
    };
    const x = drain(inspectHidden(doc, result, loc, { registry, entropy }));
    if ('reason' in x) {
      console.log(JSON.stringify({ ...record, withheld: x.reason }));
      continue;
    }
    const check = inspectLink(doc, registry, x, i + 1);
    const actual = printClaim(doc, x.kind, claimArgsOf(x));
    console.log(
      JSON.stringify({
        ...record,
        actual,
        cost: x.derivation?.cost,
        rule: x.derivation?.rule,
        parents: x.parents.length,
        rungs: x.rungs,
        ...check,
      }),
    );
    if (check.failure || check.tally.excluded) process.exitCode = 1;
  }
}
for (const item of choices) if (!filter.size || filter.has(item.figure)) measure(item);
```
