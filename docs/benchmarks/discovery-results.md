# What the finder surfaces in Olympiad drawings

This review covers [every bundled diagram](../examples-source.md) in the 2006–2025 Shortlists and 2015–2026 IMO sets. It examines 169 drawings, including the 44 with no saved goal. Four Shortlist questions without a specific diagram are outside the archive. The 76 older Shortlist drawings form the development set. The other 93 drawings are the hold-out set.

Two independent questions matter to a solver. Does the finder surface a relation used by a published solution? When it does, how much routine material comes first? The [frozen protocol](discovery-metrics.md) removes all stored goals before discovery. A separate [reference selection](discovery-solution-protocol.md) supplies one step from one solution per drawing where possible. The finder sees neither the reference nor the ratings.

## How often it helps

On the 93 hold-out drawings, the new finder surfaced **48 of 74** eligible saved goals, up from 36. It met the ranking targets with one result ahead of the goal at the median and six at the 90th percentile. It missed the 90% retrieval target and left 15 goals among the short consequences. Of the other 11, six passed the independent motion check and five failed it. See the [goal-by-goal results](discovery-solutions.md#saved-goals). The finder never uses saved goals when ranking relations.

Across all drawings it surfaced **76 of 156** eligible intermediate steps from published solutions, up from 26. Of these, 65 appeared in the first ten results. In the [browser trial](discovery-browser.md), 5 of 169 searches reached the time limit. The browser returned 82 / 115 eligible goals and 76 / 156 intermediate steps. Each of the 156 eligible step outcomes matched the complete search, including its tier. The browser counted one extra goal, 2025 G3, in **Ranking incomplete**. After ranking, it moved to the short consequences. We [replayed the five stopped searches](discovery-browser.md#twenty-or-thirty-seconds) twice at 20 and 30 seconds, matching the seed in each pair. The longer limit let eight of ten searches finish, up from three, with no additional selected step.

The [coverage report](discovery-coverage.md) accounts for every numbered Shortlist geometry problem from 2006 through 2025, including the four without drawings. Sixteen IMO problems have Shortlist versions. Two overlap with development. Counting each problem once and removing development leaves 77 newer problems. On those, the finder returned 37 / 61 eligible goals and 27 / 70 selected steps.

## Saved goals before and after

The number ahead is conditional on a hit. Errors count failures of the independent check on each displayed statement, including class links and folded members. The time columns give the median and slowest search in milliseconds, excluding the audit.

<!-- prettier-ignore -->
| Set | Finder | Found | Of these, folded | Hidden | Ahead, median / p90 | Errors / links | ms, median / max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Development | Original | 16/41 (39.0%) | 0 | 3 | 1 / 3 | 1/949 | 3394.2 / 10293.4 |
| Development | Current | 33/41 (80.5%) | 1 | 0 | 0 / 7 | 0/830 | 4450.1 / 20853.5 |
| Hold-out | Original | 36/74 (48.6%) | 0 | 12 | 1 / 4 | 0/1648 | 2371.0 / 22517.7 |
| Hold-out | Current | 48/74 (64.9%) | 0 | 15 | 1 / 6 | 0/1431 | 6696.8 / 35351.0 |

To compare time, we ran the two versions in sequence on the same machine with the same processor affinity, with Node 22.24.0 and pnpm 10.28.0. The [original run](discovery-baseline.md) retains its own times. The original non-timing cells matched, including the original failure. The rerun with Reim’s theorem kept every goal rank from the prior version and added two checked configuration entries in 2017 G2 and its IMO version. Other jobs shared the machine. One run per version cannot measure timing variance.

The original failure came from a near coincidence. The [reproductions](discovery-review.md#replaying-the-baseline-failures) cover it and two more on drawings without saved goals. In the wider check, all 2,798 displayed statements passed on the current drawing and 50 fresh valid placements per statement. These are finite local checks. A change of branch or a distant placement can change the relation.

## Where a matching result appears

Counts in the first, first three and first ten columns are cumulative. They follow the benchmark order, with each class counted once and each group expanded in place. A match within an equality class can require opening the card. The Hits column includes the listed members of standard folds. A hidden match earns no credit. Absent means no match in any tier.

### Selected solution step

<!-- prettier-ignore -->
| Set | Hits / eligible | First | First three | First ten | In standard fold | Hidden | Absent |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Shortlist 2006–2015 | 41 / 71 | 11 | 24 | 35 | 12 | 15 | 15 |
| Shortlist 2016–2025 | 27 / 69 | 4 | 15 | 24 | 1 | 15 | 27 |
| IMO 2015–2026 | 8 / 16 | 1 | 5 | 6 | 1 | 3 | 5 |
| Hold-out | 35 / 85 | 5 | 20 | 30 | 2 | 18 | 32 |
| All | 76 / 156 | 16 | 44 | 65 | 14 | 33 | 47 |

### Saved goal

<!-- prettier-ignore -->
| Set | Hits / eligible | First | First three | First ten | In standard fold | Hidden | Absent |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Shortlist 2006–2015 | 33 / 41 | 18 | 27 | 30 | 1 | 0 | 8 |
| Shortlist 2016–2025 | 37 / 60 | 16 | 26 | 35 | 0 | 14 | 9 |
| IMO 2015–2026 | 11 / 14 | 6 | 7 | 10 | 0 | 1 | 2 |
| Hold-out | 48 / 74 | 22 | 33 | 45 | 0 | 15 | 11 |
| All | 81 / 115 | 40 | 60 | 75 | 1 | 15 | 19 |

The [comparison with the original finder](discovery-step-comparison.md) lists both gains and losses. The [reference report](discovery-solutions.md) gives the expression, solution page and stability checks. See also the [original](discovery-baseline.md) and [current](discovery-final.md) goal benchmarks.

[IMO 2017 P4](../../examples/imo/imo-2017-p4.geo) and [Shortlist 2017 G2](../../examples/isl/isl-2017-g2.geo) are the same problem with different labels. In the IMO drawing, **Reim’s theorem** gives RK parallel to AT, a step in [Solution 2](https://www.imo-official.org/assets/documents/problems/2017/IMO2017SL.pdf#page=60). Both versions previously listed this among the construction facts. They now count as two visible steps in the drawing totals and one in the distinct problem totals.

In [2009 G4](../../examples/isl/isl-2009-g4.geo), the saved goal is tangency. The second result gives `on(F, polar(E, w))`. Solution 3 uses this incidence for the power calculation on [page 58](https://www.imo-official.org/assets/documents/problems/2009/IMO2009SL.pdf#page=58). The file contains no polar object.

## What comes before a match

Independent **simulated** readers rated each tier 1 and 2 card without the selected steps, scores or derivations. Readers could see the original problem text and saved claims, so they could recognize the requested conclusion. They did not see the solution-step selections. We joined the [ratings](discovery-readings/README.md) to the matches afterward, by drawing and result index. “Earlier trivial” counts hits with at least one earlier **open** card rated trivial. It excludes placements inside folds and individual links inside a stronger class. A hit can itself be routine. For example, a published solution can explicitly use a one-step observation.

<!-- prettier-ignore -->
| Target | Set | Earlier trivial / hits | Hits in tiers 1–2 | Trivial | Standard | Useful | Key |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Step | Shortlist 2006–2015 | 8 / 41 | 29 | 4 | 10 | 7 | 8 |
| Step | Shortlist 2016–2025 | 9 / 27 | 25 | 4 | 6 | 9 | 6 |
| Step | IMO 2015–2026 | 2 / 8 | 7 | 2 | 2 | 1 | 2 |
| Step | Hold-out | 11 / 35 | 32 | 6 | 8 | 10 | 8 |
| Step | All | 19 / 76 | 61 | 10 | 18 | 17 | 16 |
| Goal | Shortlist 2006–2015 | 4 / 33 | 30 | 0 | 0 | 0 | 30 |
| Goal | Shortlist 2016–2025 | 7 / 37 | 37 | 0 | 1 | 0 | 36 |
| Goal | IMO 2015–2026 | 0 / 11 | 11 | 0 | 0 | 0 | 11 |
| Goal | Hold-out | 7 / 48 | 48 | 0 | 1 | 0 | 47 |
| Goal | All | 11 / 81 | 78 | 0 | 1 | 0 | 77 |

## The first open card

This view skips folded placements. It covers only tiers 1 and 2. Four rating columns describe the first open card. The last two count drawings with at least one card rated useful or key among the first three open cards or anywhere in these two tiers. These opinions describe the whole card. They cannot establish that a particular route requires that step.

<!-- prettier-ignore -->
| Set | Has open card / drawings | Trivial | Standard | Useful | Key | First three | Anywhere |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Shortlist 2006–2015 | 62 / 76 | 2 | 20 | 12 | 28 | 51 | 52 |
| Shortlist 2016–2025 | 69 / 76 | 5 | 13 | 20 | 31 | 57 | 63 |
| IMO 2015–2026 | 16 / 17 | 2 | 3 | 3 | 8 | 13 | 15 |
| Hold-out | 85 / 93 | 7 | 16 | 23 | 39 | 70 | 78 |
| All | 147 / 169 | 9 | 36 | 35 | 67 | 121 | 130 |

Across all positions, readers marked 344 of 1,141 (30.1%) open cards trivial. Among the 80 missed solution steps, 58 drawings still had a useful or key card in the first three. The [complete readings](discovery-readings/README.md#all-readings) list every judgment and the individual trivial links in mixed classes.

## Trivial claims and configurations

The [inspection check](discovery-hidden.md) opened all 15 hidden goals and 33 hidden solution steps and checked their explanations. Every hidden goal was filed under a displayed result. The construction list accounted for 11 hidden solution steps and the other 22 were under results. Each match passed the current check and 50 fresh evaluations. None receives credit as a visible match.

The [explanation check](discovery-explanations.md) found 1,878 explicit opposite-angle supplements on already known cyclic quadrilaterals. All were hidden. No displayed link matched the direct checks for these sums, equal halves or collinearity at a midpoint, two radii or points on one named circle. The scanner recognizes named terms and explicit equalities. Longer arguments and equivalent rephrasings can still feel trivial. The archive readers called 344 of 1,141 open cards trivial.

For instance, in [2011 G6](../../examples/isl/isl-2011-g6.geo), the construction makes AB and AC equal, and D halves AC. The short explanation for `BA = 2·AD` now stays under construction facts. Standard structures such as the nine-point circle can still appear under **Configuration**.

In a [separate comparison](discovery-guarantees.md), no initially visible link in tiers 1 and 2 directly repeated a registered tool guarantee. Two such links were in the details of larger equality classes.

The [first panel](discovery-panel.md), [second panel](discovery-panel-followup.md) and [archive readings](discovery-readings/README.md) give the individual ratings, including disagreements. A separate [center check](discovery-center-review.md) tested all seven identifications questioned by the second reader.

## Checking the results

The [browser trial](discovery-browser.md) keeps the actual time limit. The benchmark lets jobs finish. The [special position check](discovery-positions.md) tests proposed edits after reopening each drawing. The [independent review](discovery-review.md) records false positives found during development, their regressions and the limits of finite checks.

To reproduce the counts, use the tier and number above from the two per-drawing tables. Rank is one plus that number. For a tier 1 or 2 hit, use the card with that number in the corresponding year of the readings. For preceding cards and the first open card, skip rows labelled **Placement fold**. The initial review and any later reassessments are recorded in the readings.
