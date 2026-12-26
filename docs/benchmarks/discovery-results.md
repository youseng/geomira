# What the finder surfaces in Olympiad drawings

This review covers [every bundled diagram](../examples-source.md) in the 2006–2025 Shortlists and 2015–2026 IMO sets. It examines 169 drawings, including the 44 with no saved goal. Four Shortlist questions without a specific diagram are outside the archive. The 76 older Shortlist drawings form the development set. The other 93 drawings are the hold-out set.

Two independent questions matter to a solver. Does the finder surface a relation used by a published solution? When it does, how much routine material comes first? The [frozen protocol](discovery-metrics.md) removes all stored goals before discovery. A separate [reference selection](discovery-solution-protocol.md) supplies one step from one solution per drawing where possible. The finder sees neither the reference nor the ratings.

Turn on **More actions (⋯) → Discovery (beta)** to try these drawings. The measurements below used the same searches before the switch was added.

## How often it helps

On the 93 hold-out drawings, the new finder surfaced **49 of 74** eligible saved goals, up from 36. It met the ranking targets with one result ahead of the goal at the median and six at the 90th percentile. It missed the 90% retrieval target and left 14 goals among the short consequences. Of the other 11, six passed the independent motion check and five failed it. See the [goal-by-goal results](discovery-solutions.md#saved-goals). The finder never uses saved goals when ranking relations.

Across all drawings it surfaced **85 of 156** eligible intermediate steps from published solutions, up from 26. Of these, 71 appeared in the first ten results. In the [breakdown by condition](discovery-by-kind.md), cyclicity improved from 2 to 30 of 40 steps. Equal lengths went from 11 to 15 of 22. Nine of the 14 ordinary angle equalities were hidden.

The [browser trial](discovery-browser.md) finished 168 of 169 searches within 20 seconds. It matched all 82 visible goals and 85 visible intermediate steps in the full run. In [34 paired trials](discovery-browser.md#twenty-or-thirty-seconds) on the 17 slowest drawings, increasing the limit from 20 to 30 seconds let three more searches finish. It added no eligible goal or selected step.

The [coverage report](discovery-coverage.md) accounts for every numbered Shortlist geometry problem from 2006 through 2025, including the four without drawings. Sixteen IMO problems have Shortlist versions. Two overlap with development. Counting each problem once and removing development leaves 77 newer problems. On those, the finder returned 38 / 61 eligible goals and 30 / 70 selected steps.

## Saved goals before and after

The number ahead is conditional on a hit. Errors count failures of the independent check on each displayed statement, including class links and folded members. The time columns give the median and slowest search in milliseconds, excluding the audit.

<!-- prettier-ignore -->
| Set | Finder | Found | Of these, folded | Hidden | Ahead, median / p90 | Errors / links | ms, median / max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Development | Original | 16/41 (39.0%) | 0 | 3 | 1 / 3 | 1/949 | 2664.5 / 7100.9 |
| Development | Current | 33/41 (80.5%) | 1 | 0 | 0 / 7 | 0/759 | 3318.6 / 15954.4 |
| Hold-out | Original | 36/74 (48.6%) | 0 | 12 | 1 / 4 | 0/1648 | 1856.3 / 9745.8 |
| Hold-out | Current | 49/74 (66.2%) | 0 | 14 | 1 / 6 | 0/1414 | 4382.2 / 25414.5 |

To compare time, we ran the two versions in sequence on the same machine with the same processor affinity, with Node 22.24.0 and pnpm 10.28.0. The [original run](discovery-baseline.md) retains its own times. The original non-timing cells matched, including the original failure. The [earlier checkpoint](https://github.com/youseng/geomira/blob/1a6283847e90e3e8c06f1c4aa216ef39f1e59973/docs/benchmarks/discovery-results.md) recovered 48/74 hold-out goals. The latest run moved one more goal out of the hidden tier. Other jobs shared the machine. One run per version cannot measure timing variance.

The original failure came from a near coincidence. The [reproductions](discovery-review.md#replaying-the-baseline-failures) cover it and two more on drawings without saved goals. In the wider check, all 2628 displayed statements passed on the current drawing and 50 fresh valid placements per statement. These are finite local checks. A change of branch or a distant placement can change the relation.

## Where a matching result appears

Counts in the first, first three and first ten columns are cumulative. They follow the benchmark order, with each class counted once and each group expanded in place. A match within an equality class can require opening the card. The Hits column includes the listed members of standard folds. A hidden match earns no credit. Absent means no match in any tier.

### Selected solution step

<!-- prettier-ignore -->
| Set | Hits / eligible | First | First three | First ten | In standard fold | Hidden | Absent |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Shortlist 2006–2015 | 45 / 71 | 11 | 24 | 39 | 14 | 11 | 15 |
| Shortlist 2016–2025 | 30 / 69 | 4 | 14 | 25 | 2 | 12 | 27 |
| IMO 2015–2026 | 10 / 16 | 1 | 5 | 7 | 2 | 1 | 5 |
| Hold-out | 40 / 85 | 5 | 19 | 32 | 4 | 13 | 32 |
| All | 85 / 156 | 16 | 43 | 71 | 18 | 24 | 47 |

### Saved goal

<!-- prettier-ignore -->
| Set | Hits / eligible | First | First three | First ten | In standard fold | Hidden | Absent |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Shortlist 2006–2015 | 33 / 41 | 18 | 27 | 30 | 1 | 0 | 8 |
| Shortlist 2016–2025 | 38 / 60 | 16 | 26 | 36 | 0 | 13 | 9 |
| IMO 2015–2026 | 11 / 14 | 6 | 7 | 10 | 0 | 1 | 2 |
| Hold-out | 49 / 74 | 22 | 33 | 46 | 0 | 14 | 11 |
| All | 82 / 115 | 40 | 60 | 76 | 1 | 14 | 19 |

The [comparison with the original finder](discovery-step-comparison.md) lists both gains and losses. The [reference report](discovery-solutions.md) gives the expression, solution page and stability checks. See also the [original](discovery-baseline.md) and [current](discovery-final.md) goal benchmarks.

[IMO 2017 P4](../../examples/imo/imo-2017-p4.geo) and [Shortlist 2017 G2](../../examples/isl/isl-2017-g2.geo) are the same problem with different labels. In the IMO drawing, **Reim’s theorem** gives RK parallel to AT, a step in [Solution 2](https://www.imo-official.org/assets/documents/problems/2017/IMO2017SL.pdf#page=60). Both versions previously listed this among the construction facts. They now count as two visible steps in the drawing totals and one in the distinct problem totals.

In [2009 G4](../../examples/isl/isl-2009-g4.geo), the saved goal is tangency. The second result gives `on(F, polar(E, w))`. Solution 3 uses this incidence for the power calculation on [page 58](https://www.imo-official.org/assets/documents/problems/2009/IMO2009SL.pdf#page=58). The file contains no polar object.

## What changed with the angle and configuration rules

The [previous checkpoint](https://github.com/youseng/geomira/blob/1a6283847e90e3e8c06f1c4aa216ef39f1e59973/docs/benchmarks/discovery-solutions.md) found 76 of 156 steps. The current run found 85. Twelve hidden steps surfaced, including ten cyclicities. Three former hits moved to locations in the [inspection list](discovery-hidden.md). Each still passed the local and independent checks. The same reference expressions and the same drawings were used throughout.

Ranks below start at **1** and count the members of configuration groups in order. A usable result can come late. In particular, the cyclicity in 2025 G4 and its IMO counterpart is eighteenth in both. The [full comparison](discovery-step-comparison.md) uses the original finder as its baseline.

<!-- prettier-ignore -->
| Drawing | Selected step | Previous | Current | If hidden now |
| --- | --- | --- | --- | --- |
| [isl-2006-g6](../../examples/isl/isl-2006-g6.geo) | `collinear(E, D, B)` | Hidden | T2 · #7 | – |
| [isl-2008-g2](../../examples/isl/isl-2008-g2.geo) | `concyclic(C, D, F, E)` | Hidden | T2 · #2 | – |
| [isl-2009-g7](../../examples/isl/isl-2009-g7.geo) | `∡YCI = ∡ICX` | T1 · #3 | Hidden | Construction, item 46 |
| [isl-2012-g6](../../examples/isl/isl-2012-g6.geo) | `concyclic(A, E, F, P)` | Hidden | T4 · #2 | – |
| [isl-2013-g1](../../examples/isl/isl-2013-g1.geo) | `on(A, radical_axis(ω_1, ω_2))` | Hidden | T4 · #5 | – |
| [isl-2015-g1](../../examples/isl/isl-2015-g1.geo) | `concyclic(B, G, C, H)` | Hidden | T2 · #4 | – |
| [isl-2016-g1](../../examples/isl/isl-2016-g1.geo) | `concyclic(E, F, M, X)` | Hidden | T2 · #9 | – |
| [isl-2018-g7](../../examples/isl/isl-2018-g7.geo) | `on(P, u)` | T1 · #5 | Hidden | Result 6, item 1 |
| [isl-2021-g1](../../examples/isl/isl-2021-g1.geo) | `concyclic(A, B, C, R)` | Hidden | T2 · #9 | – |
| [isl-2022-g4](../../examples/isl/isl-2022-g4.geo) | `parallel(line(A, Z), line(B, C))` | T1 · #2 | Hidden | Result 17, item 1 |
| [isl-2022-g8](../../examples/isl/isl-2022-g8.geo) | `concyclic(B, I, J, B')` | Hidden | T2 · #8 | – |
| [isl-2024-g3](../../examples/isl/isl-2024-g3.geo) | `concyclic(C, E, K, L)` | Hidden | T2 · #17 | – |
| [isl-2025-g4](../../examples/isl/isl-2025-g4.geo) | `concyclic(D, A, M, P)` | Hidden | T2 · #18 | – |
| [imo-2016-p1](../../examples/imo/imo-2016-p1.geo) | `concyclic(E, F, M, X)` | Hidden | T2 · #10 | – |
| [imo-2025-p2](../../examples/imo/imo-2025-p2.geo) | `concyclic(D, A, M, P)` | Hidden | T2 · #18 | – |

## Why the finder missed a match

The tables above count a goal or step as missed whenever it did not appear in tiers 1–4. The [direct checks](discovery-solutions.md) ask a different question. Does the reference hold at the saved coordinates and on 50 fresh local placements? We run these checks after discovery. They do not change the denominator.

A **hidden** match was filed under the construction or an earlier result. **Passed but absent** means the statement passed all direct checks and was missing from all five tiers. For example, it may call for an extra intersection or another expression outside the search. The last two columns count failures of the reference itself at the saved position or after a local change. A failure can be specific to a choice of branch or to a numerical placement in the example.

<!-- prettier-ignore -->
| Target | Set | Outside tiers 1–4 | Hidden | Passed but absent | False at start | Failed nearby |
| --- | --- | --- | --- | --- | --- | --- |
| Goal | Shortlist 2006–2015 | 8 | 0 | 0 | 0 | 8 |
| Goal | Shortlist 2016–2025 | 22 | 13 | 6 | 0 | 3 |
| Goal | IMO | 3 | 1 | 0 | 0 | 2 |
| Goal | All | 33 | 14 | 6 | 0 | 13 |
| Step | Shortlist 2006–2015 | 26 | 11 | 2 | 3 | 10 |
| Step | Shortlist 2016–2025 | 39 | 12 | 26 | 0 | 1 |
| Step | IMO | 6 | 1 | 4 | 1 | 0 |
| Step | All | 71 | 24 | 32 | 4 | 11 |

In [IMO 2026 P2](../discovery.md#a-movable-example-from-imo-2026-p2) the original drawing places K numerically. On moving K right by 0.01, two of the required angles fail and OM and ON differ by about 0.009655. In a [separate movable construction](imo-2026-p2-movable.geo) both points depend on intersections. The finder returned `NO = MO` as its second result and checked 200 local placements. The file has the three angle checks and no saved conclusion. Only the original is scored.

### Checking the angles-only construction

The [angles-only worksheet](imo-2026-p2-angles.geo) has no claims or constructed circles. For each integer k from −20 to 20, set AP/AC to 0.202682230358654 + 0.005k and run a separate search. All three original angle equalities and the four interior conditions held in these 41 positions.

In every search, `NO = MO` was second. BNPL, CMQK, BCPQ and MNPQ took positions 4–7 under **Circle from angles**. All 328 displayed statements passed the separate check at the current position and on 50 fresh samples each. The [selected step](discovery-solutions.md) ∠BKM + ∠ACK = 180° was hidden in each search. [How to inspect it](../discovery.md#construct-by-angles).

The [four-check worksheet](imo-2026-p2-four-checks.geo) instead keeps the original free K. Adding the three angle checks leaves the conclusion absent from the search. The worksheets do not enter the archive totals.

### Two more midpoints

In [this variation](imo-2026-p2-midpoints.geo) a solver adds U and V, the midpoints of BQ and CP. The file has no saved claims or constructed circles. At all 41 positions the finder put `concyclic(A, K, L, U, V)` second, `NO = MO` third and the four **Circle from angles** results fifth through eighth. All 369 displayed statements passed the same independent checks.

The [radical axis argument](../discovery.md#find-a-step-toward-the-proof) uses that five-point circle to prove the conclusion. The search supplied the circle after the two extra points were drawn. The choice of midpoints and the proof are supplied in the guide. A [worksheet with 17 checks](imo-2026-p2-radical-axes.geo) lets readers inspect the intermediate claims. These additional searches and checks are separate from the contest scores.

## What comes before a match

Independent **simulated** readers rated each tier 1 and 2 card without the selected steps, scores or derivations. Readers could see the original problem text and saved claims, so they could recognize the requested conclusion. They did not see the solution-step selections. We joined the [ratings](discovery-readings/README.md) to the matches afterward, by drawing and result index. “Earlier trivial” counts hits with at least one earlier **open** card rated trivial. It excludes placements inside folds and individual links inside a stronger class. A hit can itself be routine. For example, a published solution can explicitly use a one-step observation.

<!-- prettier-ignore -->
| Target | Set | Earlier trivial / hits | Hits in tiers 1–2 | Trivial | Standard | Useful | Key |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Step | Shortlist 2006–2015 | 8 / 45 | 31 | 3 | 10 | 8 | 10 |
| Step | Shortlist 2016–2025 | 12 / 30 | 27 | 2 | 8 | 10 | 7 |
| Step | IMO 2015–2026 | 4 / 10 | 8 | 1 | 2 | 3 | 2 |
| Step | Hold-out | 16 / 40 | 35 | 3 | 10 | 13 | 9 |
| Step | All | 24 / 85 | 66 | 6 | 20 | 21 | 19 |
| Goal | Shortlist 2006–2015 | 3 / 33 | 30 | 0 | 0 | 0 | 30 |
| Goal | Shortlist 2016–2025 | 4 / 38 | 38 | 0 | 0 | 0 | 38 |
| Goal | IMO 2015–2026 | 1 / 11 | 11 | 0 | 0 | 0 | 11 |
| Goal | Hold-out | 5 / 49 | 49 | 0 | 0 | 0 | 49 |
| Goal | All | 8 / 82 | 79 | 0 | 0 | 0 | 79 |

## The first open card

This view skips folded placements. It covers only tiers 1 and 2. Four rating columns describe the first open card. The last two count drawings with at least one card rated useful or key among the first three open cards or anywhere in these two tiers. These opinions describe the whole card. They cannot establish that a particular route requires that step.

<!-- prettier-ignore -->
| Set | Has open card / drawings | Trivial | Standard | Useful | Key | First three | Anywhere |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Shortlist 2006–2015 | 60 / 76 | 1 | 18 | 13 | 28 | 50 | 52 |
| Shortlist 2016–2025 | 69 / 76 | 5 | 10 | 20 | 34 | 60 | 64 |
| IMO 2015–2026 | 16 / 17 | 2 | 2 | 3 | 9 | 13 | 15 |
| Hold-out | 85 / 93 | 7 | 12 | 23 | 43 | 73 | 79 |
| All | 145 / 169 | 8 | 30 | 36 | 71 | 123 | 131 |

Across all positions, readers marked 232 of 1,119 (20.7%) open cards trivial. Among the 71 missed solution steps, 49 drawings still had a useful or key card in the first three. The [complete readings](discovery-readings/README.md#all-readings) list every judgment and the individual trivial links in mixed classes.

## Trivial claims and configurations

A new circle inferred from angles can be a solution step. In [2008 G2](../../examples/isl/isl-2008-g2.geo) the cyclicity of C, D, F and E comes second. In [2015 G1](../../examples/isl/isl-2015-g1.geo) the cyclicity of B, G, C and H comes fourth. Both steps used to be hidden. The [converse rules](../discovery.md#automatic-search) keep the reverse direction separate. In [2013 G1](../../examples/isl/isl-2013-g1.geo) the fifth result identifies A on the **Radical axis** even though the drawing leaves that line unnamed.

The [inspection check](discovery-hidden.md) opened all 14 hidden goals and 24 hidden solution steps and checked their explanations. Every hidden goal was filed under a displayed result. The construction list accounted for 8 hidden solution steps and the other 16 were under results. Each match passed the current check and 50 fresh evaluations. None receives credit as a visible match.

The [explanation check](discovery-explanations.md) found 1,861 explicit opposite-angle supplements on already known cyclic quadrilaterals. All were hidden. No displayed link matched the direct checks for these sums, equal halves or collinearity at a midpoint, two radii or points on one named circle. The scanner recognizes named terms and explicit equalities. Longer arguments and equivalent rephrasings can still feel trivial. The archive readers called 232 of 1,119 open cards trivial.

For instance, in [2011 G6](../../examples/isl/isl-2011-g6.geo), the construction makes AB and AC equal, and D halves AC. The short explanation for `BA = 2·AD` now stays under construction facts. Standard structures such as the nine-point circle can still appear under **Configuration**.

In a [separate comparison](discovery-guarantees.md), no initially visible link in tiers 1 and 2 directly repeated a registered tool guarantee. Two such links were in the details of larger equality classes.

The [first panel](discovery-panel.md), [second panel](discovery-panel-followup.md), [final panel](discovery-panel-final.md) and [archive readings](discovery-readings/README.md) give the individual ratings, including disagreements. A separate [center check](discovery-center-review.md) tested all seven identifications questioned by the last two readers.

A change in reader can affect these counts. Between the previous and present [archive readings](discovery-readings/README.md#how-much-of-the-difference-comes-from-ratings), the number of open cards rated trivial fell from 344 to 232. Of the difference of 112, 53 came from revised ratings on cards with identical statements. The other 59 came from the change in which statements were visible.

## Checking the results

The [browser trial](discovery-browser.md) keeps the actual time limit. The benchmark lets jobs finish. The [special position check](discovery-positions.md) tests proposed edits after reopening each drawing. The [independent review](discovery-review.md) records false positives found during development, their regressions and the limits of finite checks.

To reproduce the counts, use the tier and number above from the two per-drawing tables. Rank is one plus that number. For a tier 1 or 2 hit, use the card with that number in the corresponding year of the readings. For preceding cards and the first open card, skip rows labelled **Placement fold**. The initial review and any later reassessments are recorded in the readings.
