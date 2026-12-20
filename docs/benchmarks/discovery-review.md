# Independent checks of discovery

The reviewers worked separately from the implementers. Mathematical reviewers used synthetic drawings. The rules reviewer saw the diff, public build changes and repository requirements. The simulated readers saw geometry input and results in order. They received no internal explanations, reference solutions or retrieval scores. [ADR-0188](../adr/0188-review-evidence.md) describes the release criteria.

## Mathematical review

These cases failed on earlier revisions. The linked tests exercise the corrected behavior. Run the relevant file with `pnpm exec vitest run <file>` from the root.

| Finding                                                                                                                                                                | Check in the revised search                                                                                                                                                                                                                                                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A distance threshold scaled by a far point confuses circles of radii 0.01 and 0.02.                                                                                    | The [ADR-0065 reproduction](../../scripts/discovery-benchmark/benchmark.test.ts) excludes the equality. Separate [near coincidences](../../scripts/discovery-benchmark/near-coincidences.test.ts) cover a secant mistaken for a tangent, close nonrational lengths, a near incenter, a rotation and off-circle contact.                                                                              |
| Reordering defining points on a conic changed what counted as the same glider. A projection through the pencil vertex could transfer a ratio to the wrong section.     | [Conic parameters](../../packages/discovery/test/conic-anchors.test.ts) retain their reference frame. A [pencil section](../../packages/discovery/test/pencil-guards.test.ts) must miss its vertex.                                                                                                                                                                                                  |
| Large coordinates erased differences. A near parallel intersection became a premise at infinity. Two relations failed on a different branch after 200 local successes. | Require [resolved enclosures](../../packages/discovery/test/precision-boundaries.test.ts) and [construction evidence at infinity](../../packages/discovery/test/ideal-premise.test.ts). Probe [motions of every link](../../packages/discovery/test/branch-inputs.test.ts).                                                                                                                          |
| A projective stretch takes a cyclic harmonic square to a nonharmonic rectangle. Nearly coincident directions could supply the wrong angle sign.                        | [Point ratios](../../packages/discovery/test/projective-ratios.test.ts) under projective maps require collinearity. [Orientation checks](../adr/0160-reliable-orientations.md) also cover nonisolated intersections.                                                                                                                                                                                 |
| Repeated squaring and contracting a displacement can make distinct lengths appear equal, even with small integer inputs.                                               | The calculation tracks [lost contributions](../../packages/discovery/test/precision-convergence.test.ts), [nested geometric constructions](../../packages/discovery/test/geometric-convergence.test.ts) and [degree conversions](../../packages/discovery/test/angular-convergence.test.ts). [Deeper cuts](../../packages/discovery/test/deep-cuts.test.ts) test both sides of the resolution limit. |
| Two points just off a circle justified a correct length equality by two invalid tangents. A fractional center index rounded to 1.                                      | Require [valid premises](../../packages/discovery/test/construction-preconditions.test.ts), including anonymous terms, and a [resolved integer index](../../packages/discovery/test/kimberling-index.test.ts).                                                                                                                                                                                       |
| An early singular foot or repeated chord endpoint suppressed later valid witnesses. Reversing a diameter could repeat a radius.                                        | Check [the feet](../../packages/discovery/test/configuration-radii.test.ts) and [the third mark](../../packages/discovery/test/auxiliary-reflection.test.ts) before keeping a witness. Count the extra attempts against the original caps.                                                                                                                                                           |

The independent ratio check at `08c0f07` accepted 180 positive queries, refused 162 negative mutations and replayed all 746 positive angle routes among 114,842 queries. A geometry review at `bbc81e3` checked 288 positive and 288 negative tangencies, 96 radii over rational and prime fields, 240 equilateral conclusions and 708 parallel-chord conclusions. It found no false implication. It identified gaps in the committed mirror and mutation tests, now covered by [ADR-0179](../adr/0179-mirrors-and-substitutions.md).

The review of hidden explanations at `7a5fa16` also checked the pedal circle, the equilateral radius ratio, incenter and excenter contacts, and reflected chords. A repeated bound term could delay screening. [Registration now reuses argument slots](../../packages/discovery/test/bound-terms.test.ts). The original and named nested forms both reached screening on step 38 in the reviewer's rerun.

### Double contacts and repeated auxiliary points

A later reviewer used synthetic diagrams at `c8aa4a1` and checked the correction in [ADR-0227](../adr/0227-distinct-auxiliary-points.md). Two tangent circles can have a repeated root. A second calculation of P gave a true tangency at P, yet the explanation incorrectly called it a new contact. In a separate family, translating an existing mark by a large vector and back could make the same point look new to a secant or reflection search.

The reviewer tried three scales of the [double root](../../packages/discovery/test/contact-transfer.test.ts) and six instances of cancellation, then repeated the latter construction with a genuinely different point. The independent calculation rejected all nine duplicates. All three positive controls kept the relevant proposal. The 36 focused tests passed.

The same review checked 504 Miquel configurations, 128 choices of tangent rays, 210 inversion cases including displaced centers, 32 bisector projections and 192 axis examples. The circle tests used rational arithmetic. The direction and orientation checks used 32,400 direction pairs, 128,164 choices of half-turn and 128,880 signed turns. The tangency grid included 906 proper transfers, 88 double roots, 560 collapsed crossings and 46 degenerate target triples.

### Repeated expressions and interrupted work

A fresh geometry review of [symmetric lengths](../../packages/discovery/test/symmetric-halves.test.ts) and [angle bisectors](../../packages/discovery/test/bisect-halves.test.ts) found that one syntax object occupying two input slots could make a premise refer to the wrong point. Reuse a point expression, put the first occurrence into the construction, and move the second independently. The shortcut could still explain a relation broken by that move. [ADR-0244](../adr/0244-ambiguous-free-expressions.md) keeps positional keys and withholds ambiguous identity lookups. The reviewer reran all three examples and their controls. Of 3,696 general implication queries, 177 returned explanations and every one retained the required premises. The total including shared inputs, controls, tangencies, scale and degeneracies was 3,841.

The same reviewer checked [interleaved work](../adr/0237-check-configurations-during-the-long-scan.md) on two generators in 8,192 runs. Of 92 full jobs, 20 finished normally, 36 stopped and 36 were cancelled. The checks included interruptions during ranking and the listing of consequences.

### Chords and perpendicular feet

The review of the [contact rules](../../packages/discovery/test/contact-chord.test.ts) and [projection equivalences](../../packages/discovery/test/projection-alias.test.ts) used only synthetic inputs. A fresh reviewer checked 1,704 cases and 7,894 uses of premises. Of these cases, 240 gave an explanation and 1,464 were declined. Every accepted conclusion passed an independent evaluation. The checks covered all pairs of contact witnesses, the order of the polar and circle arguments, grouped or imported derivations, displaced parallels, near tangency, collapsed inputs and 190 queries through the full explanation path.

On the development drawings, two radical axes through the same contact as a tangent became short consequences in 2007 G8. In 2013 G1 the earlier crossing and a collinearity explain three projections onto the same line. The [second rule](../adr/0248-alternate-names-for-one-foot.md) also checks a diameter endpoint. The right angle used to identify the projection would be undefined there.

### Angles, projections and arc membership

The latest geometry reviewer used 402,726 synthetic angle queries, 8,400 projection probes, 540 conic classifications and 336 measurement cases. One shortcut confused a circle with an arc of that circle. Draw the upper semicircle with diameter from A = (−5, 0) to B = (5, 0) and project B onto the line from A to (5, −10). Its foot (0, −5) lies on the opposite semicircle. The ordinary screen rejected the wrong half, but the old shortcut could still hide a true statement about a restricted range.

The [corrected shortcut](../adr/0266-diameter-arc-range.md) requires the full circle. The [regressions](../../packages/discovery/test/diameter-foot.test.ts) exercise both choices of arc. A separate rules reviewer found duplicate parallels through different names, a direct converse waiting behind derived variants, a rotation used for one reflection test and a stale library count. The [priority and identity checks](../adr/0267-alternate-angle-order.md) now include reflected controls and complete searches. The [library table](../STATUS.md#standard-entries-for-maintainer-review) distinguishes recognition, explanation and grouping.

### Replaying the baseline failures

The original goal benchmark produced one failure. Checking **all 169 drawings**, including those with no saved claim, exposed two more. The table gives the 1-based statement position in the original audit stream and the first failed fresh draw for that statement. All three were numerical disagreements on development drawings. At `5457845` none appeared in the results. I also submitted the exact original expressions to the new checker.

| Drawing                                       | Statement         | Position | Draw | New check                                            |
| --------------------------------------------- | ----------------- | -------: | ---: | ---------------------------------------------------- |
| [2012 G7](../../examples/isl/isl-2012-g7.geo) | ∡ABI = ∡IBE       |       16 |   42 | Unresolved near contact, also withheld on inspection |
| 2012 G7                                       | ∠DJC − ∠JUD = 90° |       27 |    9 | Mixed                                                |
| [2013 G2](../../examples/isl/isl-2013-g2.geo) | ∡ATN = ∡YAT       |       17 |   50 | Mixed                                                |

The first angle equality can follow from the two ideal tangents. Near contact the construction can return the midpoint of two contacts. The original numerical disagreement remained possible when opening a hidden consequence even after the main ranking was clean. The [first correction](../adr/0250-nearby-contacts.md) adds a challenge between ordinary samples. Only the first expression was still stored after this change. It could no longer be promoted on inspection.

### Very short changes of branch

Another independent reviewer found two synthetic drawings with four incorrect leading statements. A slider changed the selected contact twice, and unrelated sliders in a selector consumed the search budget in another drawing. All four statements passed 200 exact checks and failed at valid positions over the rationals. The [new tests](../../packages/discovery/test/contact-crossing.test.ts) reproduce the failures, including the equality and parallelism in the complete search. They also cover scaled circular coordinates, a pole inside a motion, distance assumptions, an inline tangent with a sibling expression, polar and diameter constructions and both families of common tangents.

The [revised search](../adr/0251-crossing-a-contact.md) follows the arguments of the contact and checks the branches on either side. Replaying both drawings withheld all four incorrect statements. Every remaining statement involving the affected point was true at the adverse position.

I also varied the slider displacement to $g(u-a)^2 - 0.001$ in the test drawing, with $u$ initially 0.072. For $a$ in `0, 0.01, 0.022, 0.034, 0.048, 0.06, 0.0705, −0.006` and $g$ in `1, 5, 10, 20, 30, 40, 50, 60, 100, 500, 1000, 10000, 100000, 1000000`, 100 of 112 trials were true at the start and false at $u=a$. The original local job returned mixed on 52, ordinary motion checks rejected 16, and the contact challenge caught the remaining 32. The [stable controls](../../packages/discovery/test/near-contact-motion.test.ts) still pass.

## Special positions and engineering rules

The independent rules review at `569d1e4` included the staged public controls. The cases below use both the original and the proposed drawings.

| Finding                                                                                                                             | Regression                                                                                                                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Numeric cancellation could make a proposed coincidence or an additional collinearity false. A true coincidence could appear as new. | [Check each relationship on both drawings](../../packages/discovery/test/position-new-facts.test.ts), including an initially degenerate triple.                                                              |
| A new scale after motion could make a previously defined line vanish. Motion of a circle glider could exceed the half-scale bound.  | [Re-evaluate the moved drawing](../../packages/discovery/test/position-validity.test.ts) and [bound the actual displacement after rounding](../../packages/discovery/test/position-displacement.test.ts).    |
| The exact target of a position could lend its label to a numerical companion.                                                       | Retain the [individual results](../../packages/discovery/test/position-rungs.test.ts) and display [each level of evidence](../../apps/web/test/discovery-position-evidence.test.tsx).                        |
| A factor of 16 was local to the checker. An add-only export test was missing from the change inventory.                             | The factor now lives in [the tolerance module](../../packages/num/src/tolerance.ts), with its value intact. [STATUS](../STATUS.md#changed-frozen-tests) records the export changes under ADRs 0110 and 0160. |

The review also covered purity, source size, dependencies, terminology, seeded randomness and the ADR record. The final repository checks repeat the automated rules.

A separate review of the public switch reproduced two misleading outcomes. The [startup tests](../../apps/web/test/public-discovery.test.ts) keep a worker silent, cancel a search and let the page take over. They also send two successive startup errors. [ADR-0245](../adr/0245-worker-startup-cancellation.md) preserves the request and ignores errors from the discarded worker. A triangle stopped at the first original-position check used to say four candidates were solved. The [reproduction](../../apps/web/test/discovery-position-evidence.test.tsx) now reports four shortlisted candidates and zero confirmed positions. [ADR-0246](../adr/0246-report-shortlisted-candidates.md) also displays the budget. The oversized circle-path test was split without removing checks.

### Interrupted local tests and offline diagnostics

A further review of the candidate at `b85805a` reproduced two progress errors.
Stopping on the first local test of a triangle with its orthocenter, centroid
and circumcenter reported one completed test. Retrying four parts of a
failed collinearity could report five tests out of one. The
[confirmation tests](../../packages/discovery/test/confirmation-progress.test.ts)
now require the count of finished checks and the revised retry total within
the configured limit. [ADR-0253](../adr/0253-interrupted-confirmations.md)
preserves the sampling order.

The same review found two gaps in the separate [audit](discovery-explanations.md).
A three-point circle could be read as a center and radius. A hidden
derivation could cite a premise from a later result without raising an
error. The [negative controls](../../scripts/discovery-review/explanations.test.ts)
now also check an anonymous center, a named diameter, the three-point
spelling with an inline argument, a construction entry citing a displayed
fact and a reference filed under the wrong result.

## What reaches a solver

The [seven center identifications](discovery-center-review.md) questioned by a second simulated reader passed an independent check of the formulas, 896 fresh placements and 672 additional controls. Some different catalog numbers refer to the same point in isosceles triangles. Even correct labels can be repetitive.

The [seeded 20-drawing panel](discovery-panel.md) preserves every rating, including 44 trivial and 25 standard cards in the first two tiers. A reviewer can count a repeated link against a whole class. [Focused titles](../adr/0185-mixed-equalities-after-display.md) distinguish a new link from earlier ones while preserving the full list. [Recognitions](../adr/0215-group-identifications-of-one-point.md) show **Configuration** and group the names of one point. Routine consequences of a [known circle](../../packages/discovery/test/cyclic-trivia.test.ts), [two equidistant marks](../../packages/discovery/test/axis-extension.test.ts) or a [confirmed right angle](../../packages/discovery/test/bisector-crossing.test.ts) have short derivations. A local order condition can still carry information beyond incidence on the full line.

The [second simulated panel](discovery-panel-followup.md) lists all 39 trivial and 37 standard cards it rated above tier 3. On the same 130 cards, this panel and the [earlier archive readers](https://github.com/youseng/geomira/tree/1a6283847e90e3e8c06f1c4aa216ef39f1e59973/docs/benchmarks/discovery-readings) agreed on 98 individual ratings and on 113 judgments of whether a result was useful or key. Repetitions persist. In drawing 7 the reader recognized the same argument behind seven different cyclicities. A reflection of an argument alone does not establish every incidence and order condition in the reflected diagram.

The [final simulated panel](discovery-panel-final.md) rated 155 cards, including 130 in the first two tiers. In these tiers the reader called 32 cards trivial, 35 standard, 36 useful and 27 key. Of the 19 first cards, 16 were useful or key and two were trivial. One drawing returned no cards. Only three of the twenty lists changed from the second panel. Some differences reflect reader judgment.

The [comparison of the two latest versions](discovery-results.md#what-changed-with-the-angle-and-configuration-rules) lists the twelve new hits and the three steps that moved into the inspection list. Ten gains were cyclicities. This includes two pairs of drawings for the same problems. The 2025 pair illustrates a remaining ranking issue. Each drawing lists the circle needed in Solution 2 after seventeen earlier results.

All [38 hidden matches](discovery-hidden.md) remained accessible, with their reasons, without any change to their scores. This test used the normal inspection path, then independently evaluated each matching statement at the drawing and at 50 fresh valid placements.

A browser run on a phone-sized viewport hit its time limit with 17 checked relations and no completed comparisons. The [interrupted ranking](../adr/0234-interrupted-ranking.md) now keeps the checked items in a separate disclosure. A later stop while listing consequences leaves completed rankings in place.

## Limits

A finite check can miss a branch change. The internal claim tester alone can still accept the deliberately contracting false length in the angular example above. Use its figure with the local tester and compare OP with YX. Discovery adds the independent veto and withholds that result. Current-figure checks, discovery evidence and internal multi-figure tests answer different questions. The public builds keep the last control unavailable.
