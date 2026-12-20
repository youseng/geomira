# Discovery in the public browser

The [goal benchmark](discovery-final.md) and [published steps](discovery-solutions.md) let each search finish. The main tables use the last run with [Reim’s theorem](../adr/0257-reim.md). This additional check times **What is special?** through the public interface. The app requests a stop at 20 seconds. A checked relation may still need ranking when that happens.

## Method

Use the public hosted build under `/geomira/` from the [release change](../adr/0111-public-discovery.md) with the [interruption handling](../adr/0234-interrupted-ranking.md). Open a fresh Playwright Chromium page for each drawing, select the bundled example through **ISL Examples**, switch to **Objects** and click **What is special?** once. Keep the saved claim list intact. The app chooses its own seed. The search receives no extra references. The timings run from the click request to the caps appearing. They include interaction and delivery, exclude opening the app and are specific to this machine.

Observe the worker messages and the displayed list. Require no warm-up, one `find`, no `testClaim` or `branchFix`, no page errors and no fallback. Check the count of unfolded tier 1 and tier 2 cards against the returned findings. When a ranking comparison stops, check that the unfinished cards are collapsed, then open and close the group by keyboard and verify its member count.

After the search, match the returned keys and expressions using the [frozen criteria](discovery-metrics.md), including equality links and groups. Independently evaluate every returned statement here and on 50 fresh placements. Apply the additional [interval check](discovery-solution-protocol.md) on those drawings. The audit does not contribute to browser time.

## Retrieval

Hits include folded findings. The incomplete column is the subset behind **Ranking incomplete**. The hidden count is separate and gets no credit. A dash means there was no eligible goal or reference. Each example has at most one prespecified solution step.

All 156 selected step outcomes matched the completed search, including every tier assignment. Of the 115 eligible saved goals, 114 also matched. The exception was [2025 G3](../../examples/isl/isl-2025-g3.geo), where the browser returned the goal in **Ranking incomplete**. The completed search places it in the short consequences.

### Saved goals

<!-- prettier-ignore -->
| Set | Hits / eligible | In standard fold | Hidden | Incomplete |
| --- | --- | --- | --- | --- |
| Shortlist 2006–2015 | 33 / 41 | 1 | 0 | 0 |
| Shortlist 2016–2025 | 38 / 60 | 0 | 13 | 1 |
| IMO | 11 / 14 | 0 | 1 | 0 |
| Hold-out | 49 / 74 | 0 | 14 | 1 |
| All | 82 / 115 | 1 | 14 | 1 |

### Steps from published solutions

<!-- prettier-ignore -->
| Set | Hits / eligible | In standard fold | Hidden | Incomplete |
| --- | --- | --- | --- | --- |
| Shortlist 2006–2015 | 41 / 71 | 12 | 15 | 0 |
| Shortlist 2016–2025 | 27 / 69 | 1 | 15 | 0 |
| IMO | 8 / 16 | 1 | 3 | 0 |
| Hold-out | 35 / 85 | 2 | 18 | 0 |
| All | 76 / 156 | 14 | 33 | 0 |

## Browser timing and evidence

<!-- prettier-ignore -->
| Set | Drawings | Stopped | Empty lists | Median s | p90 s | Max s | Errors / links |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Shortlist 2006–2015 | 76 | 0 | 6 | 2.99 | 8.77 | 16.35 | 0 / 1089 |
| Shortlist 2016–2025 | 76 | 4 | 4 | 6.3 | 14.05 | 20.59 | 0 / 1457 |
| IMO | 17 | 1 | 1 | 5.69 | 17.9 | 20.57 | 0 / 279 |
| Hold-out | 93 | 5 | 5 | 6.06 | 14.05 | 20.59 | 0 / 1736 |
| All | 169 | 5 | 11 | 4.6 | 12.79 | 20.59 | 0 / 2825 |

Of 144,075 additional interval evaluations, 144,047 were compatible, 0 conflicted, 28 were unavailable and 0 were undefined. An unavailable calculation supplies no interval evidence.

An earlier run during concurrent validation reached the time limit on 49 of 169 drawings. On two development examples at 390 × 664 the stop left eight and six unfinished comparisons respectively. Both groups opened by keyboard. All 23 statements in those two runs passed the independent audit.

## Immediate consequences in the browser

Apply the [syntactic checks](discovery-explanations.md#direct-restatements) to the statements actually returned by the worker. Count individual links once, in the order received, including every link of each equality class. The first five rows below are disjoint. The last row covers the construction and consequence lists available for inspection. A zero in the first five rows rules out that direct pattern only. The [reader study](discovery-readings/README.md) covers other forms of repetition.

<!-- prettier-ignore -->
| Place | Links | Equal halves | Midpoint on line | Radii | On one circle | Known supplements |
| --- | --- | --- | --- | --- | --- | --- |
| Open, tiers 1 and 2 | 2175 | 0 | 0 | 0 | 0 | 0 |
| Placement fold | 69 | 0 | 0 | 0 | 0 | 0 |
| Ranking incomplete | 84 | 0 | 0 | 0 | 0 | 0 |
| Identifications | 346 | 0 | 0 | 0 | 0 | 0 |
| Standard groups | 151 | 0 | 0 | 0 | 0 | 0 |
| Hidden | 189432 | 56 | 56 | 261 | 524 | 1844 |

## Repeat runs and machine load

The following searches used fresh application seeds. Other computations can affect whether a search finishes. The first run used the public switch with nested timers in the worker and the [original progress counter](../adr/0253-interrupted-confirmations.md) alongside other validation jobs. The second run used the corrected counter and the [message scheduler](../adr/0254-worker-slice-scheduling.md) in the public candidate. The last run adds the [Reim rule](../adr/0257-reim.md) with the same scheduler. Seeds and processor load also varied, so we cannot attribute the difference to a single cause.

<!-- prettier-ignore -->
| Run | Reached limit | Median s | Goals | Steps | Partial cards | Failed / checked | Immediate repeats |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Original scheduler | 27 | 8.06 | 83 / 115 | 74 / 156 | 498 | 0 / 2852 | 0 |
| Message scheduler | 7 | 5.59 | 82 / 115 | 74 / 156 | 135 | 0 / 2798 | 0 |
| With Reim’s theorem | 5 | 4.6 | 82 / 115 | 76 / 156 | 62 | 0 / 2825 | 0 |

Five drawings reached the limit in both the first and last runs. In the last run, all 5,530 local-test progress events had the current test number within the announced total. The [focused tests](../../packages/discovery/test/confirmation-progress.test.ts) also interrupt a check directly and verify the counters after group retries.

## Twenty or thirty seconds

### Release candidate

The default is **20 seconds**. The browser returned 164 of 169 searches in less than 20 seconds. We replayed all five stopped searches with both limits, alternating which limit ran first. We timed each fresh worker from startup until it returned a result. This excludes page actions. Each pair used the same document, seed and 200-sample setting. The first round used each recorded seed. The second used 12035 throughout and reversed the order of the two limits. The jobs used the release worker on a shared machine. These are selected slow cases, so their finish rates do not estimate the rate across drawings.

<!-- prettier-ignore -->
| Round | Limit | Finished | Completed checks | Awaiting ranking | Saved goals | Solution steps | Errors / links |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 20 s | 1 / 5 | 246 | 49 | 3 / 4 | 1 / 5 | 0 / 210 |
| 1 | 30 s | 4 / 5 | 291 | 0 | 2 / 4 | 1 / 5 | 0 / 206 |
| 2 | 20 s | 2 / 5 | 273 | 35 | 2 / 4 | 1 / 5 | 0 / 201 |
| 2 | 30 s | 4 / 5 | 291 | 0 | 2 / 4 | 1 / 5 | 0 / 206 |
| Combined | 20 s | 3 / 10 | 519 | 84 | 5 / 8 | 2 / 10 | 0 / 411 |
| Combined | 30 s | 8 / 10 | 582 | 0 | 4 / 8 | 2 / 10 | 0 / 412 |

The results below use the [same scoring rules](discovery-metrics.md). T1 to T4 count toward retrieval, including incomplete results in a fold. A dash means no eligible target. A change reads from 20 to 30 seconds. A stop can arrive after the last candidate check while the worker orders the results.

<!-- prettier-ignore -->
| Round | Drawing | 20 s | 30 s | Awaiting ranking at 20 / 30 | Goal | Step |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | isl-2017-g6 | 20.02 stop | 30.43 stop | 5 / 0 | – | miss |
| 1 | isl-2023-g6 | 20.07 stop | 28.00 done | 28 / 0 | miss | miss |
| 1 | isl-2023-g7 | 20.15 stop | 26.46 done | 0 / 0 | T1 | T1 |
| 1 | isl-2025-g3 | 20.05 stop | 20.61 done | 16 / 0 | T1 → hidden | miss |
| 1 | imo-2015-p4 | 13.70 done | 13.00 done | 0 / 0 | T1 | hidden |
| 2 | isl-2017-g6 | 20.04 stop | 30.49 stop | 10 / 0 | – | miss |
| 2 | isl-2023-g6 | 20.07 stop | 27.16 done | 25 / 0 | miss | miss |
| 2 | isl-2023-g7 | 20.36 stop | 23.15 done | 0 / 0 | T1 | T1 |
| 2 | isl-2025-g3 | 17.77 done | 17.34 done | 0 / 0 | hidden | miss |
| 2 | imo-2015-p4 | 11.25 done | 11.49 done | 0 / 0 | T1 | hidden |

Across the ten matched pairs, 30 seconds let eight searches finish, up from three. It cleared all 84 pending rankings. Neither round gained a selected step. Both limits found the step in 2023 G7. The one changed goal was 2025 G3 in the first round. At 20 seconds it was still awaiting ranking. At 30 seconds it had moved into the short consequences.

We kept 20 seconds for the public search. It covered 164 of 169 drawings on this machine. Extra time helped on some large drawings, particularly with ranking, but even 30 seconds left 2017 G6 unfinished in both rounds. A slower device or a busy browser can reach the limit earlier in the search.

### Earlier run before the Reim configuration

In the earlier run with the same scheduler, 162 of 169 finder runs finished before a stop. The numbers in this section refer to that build. We replayed the seven stopped inputs at both limits. The longer limit finished 12 of 14 replays, compared with 6 at 20 seconds. It changed the number of cards awaiting ranking from 106 to 0. The examples were selected for being slow, so these replay rates apply only to the selected drawings.

The two rounds followed the same worker and seed protocol as the release candidate. Both used all seven drawings.

<!-- prettier-ignore -->
| Round | Limit | Finished | Completed checks | Awaiting ranking | Saved goals | Solution steps | Errors / links |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 20 s | 3 / 7 | 376 | 48 | 5 / 6 | 3 / 7 | 0 / 290 |
| 1 | 30 s | 6 / 7 | 419 | 0 | 4 / 6 | 3 / 7 | 0 / 312 |
| 2 | 20 s | 3 / 7 | 370 | 58 | 5 / 6 | 3 / 7 | 0 / 304 |
| 2 | 30 s | 6 / 7 | 419 | 0 | 4 / 6 | 3 / 7 | 0 / 312 |
| Combined | 20 s | 6 / 14 | 746 | 106 | 10 / 12 | 6 / 14 | 0 / 594 |
| Combined | 30 s | 12 / 14 | 838 | 0 | 8 / 12 | 6 / 14 | 0 / 624 |

The results below use the [same scoring rules](discovery-metrics.md). T1 to T4 count toward retrieval, including incomplete results in a fold. A dash means no eligible target. A change reads from 20 to 30 seconds. A stop can arrive after the last candidate check while the worker orders the results.

<!-- prettier-ignore -->
| Round | Drawing | 20 s | 30 s | Awaiting ranking at 20 / 30 | Goal | Step |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | isl-2012-g1 | 18.22 done | 20.11 done | 0 / 0 | T3 | T1 |
| 1 | isl-2017-g6 | 20.03 stop | 30.57 stop | 5 / 0 | – | miss |
| 1 | isl-2018-g7 | 9.11 done | 9.11 done | 0 / 0 | T1 | T1 |
| 1 | isl-2022-g5 | 15.65 done | 15.69 done | 0 / 0 | T1 | miss |
| 1 | isl-2023-g6 | 20.13 stop | 26.04 done | 0 / 0 | miss | miss |
| 1 | isl-2023-g7 | 20.07 stop | 25.71 done | 21 / 0 | T1 | T1 |
| 1 | isl-2025-g3 | 20.09 stop | 24.83 done | 22 / 0 | T1 → hidden | miss |
| 2 | isl-2012-g1 | 18.61 done | 25.43 done | 0 / 0 | T3 | T1 |
| 2 | isl-2017-g6 | 20.07 stop | 30.39 stop | 5 / 0 | – | miss |
| 2 | isl-2018-g7 | 8.84 done | 8.46 done | 0 / 0 | T1 | T1 |
| 2 | isl-2022-g5 | 15.79 done | 17.52 done | 0 / 0 | T1 | miss |
| 2 | isl-2023-g6 | 20.04 stop | 27.78 done | 30 / 0 | miss | miss |
| 2 | isl-2023-g7 | 20.13 stop | 24.66 done | 0 / 0 | T1 | T1 |
| 2 | isl-2025-g3 | 20.04 stop | 22.68 done | 23 / 0 | T1 → hidden | miss |

The same three selected solution steps appeared at both limits in both rounds. The saved goal in 2025 G3 was inside **Ranking incomplete** at 20 seconds. In both longer searches it moved to the short consequences after the finder checked the dependencies, so it stopped counting as a hit. In 2017 G6 even 30 seconds triggered a stop. These results support a 20-second default for the full set. The longer limit helped finish ranking the slowest drawings.

A time limit is a request to stop the search. In the original trial 160 results appeared in under 20 seconds. Two other searches finished without a stop and their results appeared just after 20 seconds. Completed searches can still reach a separate limit such as the maximum number of candidate tests.

The [short configuration labels](../adr/0255-configuration-names.md) use the same worker. A separate check on desktop and at 390 × 664 opened the nine-point circle group, verified the name beside **Configuration**, added its statement as a claim and undid the edit. Dragging a point and entering a claim dispatched no search. The button and the `discover` command each dispatched one. Editing a claim after a search marked its results stale.

## Other bundled examples

The same hosted check covered the eight built-in examples outside the two contest sets. Seven searches returned in under seven seconds. On the [nine-point circle](../../examples/nine-point-circle.geo), the worker returned the nine-point relation in tier 4 even though the search ran out of time. The independent checks found no failures across 46 links. These examples contribute to none of the contest totals.

<!-- prettier-ignore -->
| Drawing | Seed | Seconds | Stopped | Awaiting ranking | Errors / links |
| --- | --- | --- | --- | --- | --- |
| euler-line | 4025900625 | 1.47 | no | 0 | 0 / 3 |
| feuerbach | 2139944139 | 2.93 | no | 0 | 0 / 9 |
| incenter-excenter | 1728243991 | 2.47 | no | 0 | 0 / 4 |
| miquel | 602960905 | 2.04 | no | 0 | 0 / 1 |
| nine-point-circle | 3811541006 | 20.44 | yes | 9 | 0 / 22 |
| radical-axes | 1791763980 | 1.01 | no | 0 | 0 / 1 |
| reflection-layer | 3238747144 | 6.64 | no | 0 | 0 / 2 |
| simson | 2656566380 | 2.46 | no | 0 | 0 / 4 |

## Special positions on a phone-sized screen

Repeat the public Chromium check with **Special positions** at 390 × 664 using touch emulation. These are desktop browser timings at that viewport. This run includes the saved claims, the original assumptions and a fresh seed for each drawing. Require an idle start, one `hunt`, no fallback, no other discovery job, no retired command and no page errors. Time the search until the result appears. Require the count of shortlisted candidates, the count of confirmed positions, the stop notice, the empty state and each evidence label to agree with the worker response.

For every position, focus **View**, press Enter and check the preview number and focus on **Close view**. Press Escape, require focus back on the same button and compare the text after the previews with the original drawing. For every proposed edit run [the same independent checks](../../scripts/discovery-review/positions.ts) on the recorded input and result as in the [fixed-seed run](discovery-positions.md). The statement must be false before the move, then true after printing and reopening the proposed drawing with its evidence intact. Preserve the assumptions and check object availability.

The shortlist can contain untried candidates. A search can suggest several positions, each with several statements. Times exclude the preview and reopening checks.

<!-- prettier-ignore -->
| Set | Drawings | Stopped | Shortlisted | With moves | Previews | Statements | Errors | Median s | p90 s | Max s |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Shortlist 2006–2015 | 76 | 0 | 1824 | 46 | 161 | 439 | 0 | 2.99 | 7.5 | 19.3 |
| Shortlist 2016–2025 | 76 | 0 | 1780 | 44 | 152 | 436 | 0 | 4.36 | 10.48 | 14.61 |
| IMO | 17 | 0 | 398 | 9 | 22 | 69 | 0 | 3.76 | 10.89 | 10.9 |
| All drawings | 169 | 0 | 4002 | 99 | 335 | 944 | 0 | 3.6 | 8.71 | 19.3 |

<details>
<summary>Special positions by drawing and seed</summary>

<!-- prettier-ignore -->
| Drawing | Seed | ms | Stopped | Shortlisted | Previews | Statements | Errors |
| --- | --- | --- | --- | --- | --- | --- | --- |
| isl-2006-g1 | 1235052312 | 13950 | no | 24 | 0 | 0 | 0 |
| isl-2006-g10 | 3336811610 | 910 | no | 24 | 12 | 12 | 0 |
| isl-2006-g2 | 2048349673 | 12205 | no | 24 | 1 | 1 | 0 |
| isl-2006-g3 | 3543904857 | 2530 | no | 24 | 5 | 14 | 0 |
| isl-2006-g4 | 1083893088 | 2017 | no | 24 | 0 | 0 | 0 |
| isl-2006-g5 | 1330870269 | 1483 | no | 24 | 0 | 0 | 0 |
| isl-2006-g6 | 1174881620 | 3090 | no | 24 | 0 | 0 | 0 |
| isl-2006-g7 | 3907725536 | 2513 | no | 24 | 2 | 4 | 0 |
| isl-2006-g8 | 230453012 | 1583 | no | 24 | 12 | 23 | 0 |
| isl-2006-g9 | 1917408470 | 3020 | no | 24 | 0 | 0 | 0 |
| isl-2007-g1 | 121049876 | 944 | no | 24 | 0 | 0 | 0 |
| isl-2007-g2 | 4114537296 | 3094 | no | 24 | 0 | 0 | 0 |
| isl-2007-g3 | 1848830831 | 2422 | no | 24 | 3 | 3 | 0 |
| isl-2007-g4 | 2861633180 | 4554 | no | 24 | 1 | 1 | 0 |
| isl-2007-g5 | 3075304284 | 8182 | no | 24 | 0 | 0 | 0 |
| isl-2007-g6 | 3491060965 | 1129 | no | 24 | 0 | 0 | 0 |
| isl-2007-g7 | 1847437735 | 2461 | no | 24 | 2 | 10 | 0 |
| isl-2007-g8 | 3288827322 | 5475 | no | 24 | 2 | 16 | 0 |
| isl-2008-g1 | 191746810 | 3686 | no | 24 | 1 | 14 | 0 |
| isl-2008-g2 | 637175414 | 6895 | no | 24 | 2 | 4 | 0 |
| isl-2008-g3 | 446392479 | 19301 | no | 24 | 0 | 0 | 0 |
| isl-2008-g4 | 4077472428 | 3010 | no | 24 | 2 | 4 | 0 |
| isl-2008-g6 | 429125093 | 1476 | no | 24 | 7 | 10 | 0 |
| isl-2008-g7 | 1100448633 | 3988 | no | 24 | 1 | 1 | 0 |
| isl-2009-g1 | 4240438490 | 1935 | no | 24 | 0 | 0 | 0 |
| isl-2009-g2 | 4156628833 | 1912 | no | 24 | 2 | 6 | 0 |
| isl-2009-g3 | 2859121602 | 2986 | no | 24 | 2 | 3 | 0 |
| isl-2009-g4 | 2560901562 | 3000 | no | 24 | 7 | 21 | 0 |
| isl-2009-g5 | 3295937040 | 928 | no | 24 | 11 | 22 | 0 |
| isl-2009-g6 | 4181477009 | 3929 | no | 24 | 0 | 0 | 0 |
| isl-2009-g7 | 3015580355 | 1561 | no | 24 | 1 | 2 | 0 |
| isl-2009-g8 | 1170549673 | 978 | no | 24 | 0 | 0 | 0 |
| isl-2010-g1 | 3220990473 | 2908 | no | 24 | 2 | 24 | 0 |
| isl-2010-g2 | 3056776338 | 4023 | no | 24 | 7 | 12 | 0 |
| isl-2010-g3 | 3879291781 | 2985 | no | 24 | 6 | 12 | 0 |
| isl-2010-g4 | 4240890773 | 2981 | no | 24 | 0 | 0 | 0 |
| isl-2010-g5 | 382987413 | 3484 | no | 24 | 1 | 1 | 0 |
| isl-2010-g6 | 3388390080 | 1516 | no | 24 | 0 | 0 | 0 |
| isl-2010-g7 | 1505085043 | 7086 | no | 24 | 1 | 2 | 0 |
| isl-2011-g1 | 3516337924 | 1960 | no | 24 | 1 | 4 | 0 |
| isl-2011-g2 | 934799039 | 1571 | no | 24 | 2 | 18 | 0 |
| isl-2011-g3 | 509483427 | 6659 | no | 24 | 2 | 4 | 0 |
| isl-2011-g4 | 1959214583 | 1435 | no | 24 | 2 | 18 | 0 |
| isl-2011-g5 | 1695362084 | 5518 | no | 24 | 2 | 4 | 0 |
| isl-2011-g6 | 738797161 | 899 | no | 24 | 0 | 0 | 0 |
| isl-2011-g7 | 4181430823 | 4527 | no | 24 | 0 | 0 | 0 |
| isl-2011-g8 | 3766028561 | 3979 | no | 24 | 3 | 3 | 0 |
| isl-2012-g1 | 1316882547 | 4597 | no | 24 | 1 | 2 | 0 |
| isl-2012-g2 | 943139943 | 2794 | no | 24 | 12 | 46 | 0 |
| isl-2012-g3 | 1811955769 | 2978 | no | 24 | 5 | 12 | 0 |
| isl-2012-g4 | 3620255992 | 2052 | no | 24 | 0 | 0 | 0 |
| isl-2012-g5 | 179343436 | 3029 | no | 24 | 0 | 0 | 0 |
| isl-2012-g6 | 2799352819 | 3581 | no | 24 | 0 | 0 | 0 |
| isl-2012-g7 | 2454935699 | 3495 | no | 24 | 0 | 0 | 0 |
| isl-2012-g8 | 2755966721 | 2023 | no | 24 | 5 | 7 | 0 |
| isl-2013-g1 | 846634496 | 1889 | no | 24 | 3 | 16 | 0 |
| isl-2013-g2 | 1602701110 | 3998 | no | 24 | 0 | 0 | 0 |
| isl-2013-g3 | 3766114699 | 2545 | no | 24 | 2 | 4 | 0 |
| isl-2013-g4 | 2955931983 | 12760 | no | 24 | 3 | 5 | 0 |
| isl-2013-g5 | 2237786641 | 2953 | no | 24 | 1 | 6 | 0 |
| isl-2013-g6 | 3325090746 | 1908 | no | 24 | 1 | 1 | 0 |
| isl-2014-g1 | 3626288794 | 8707 | no | 24 | 3 | 22 | 0 |
| isl-2014-g2 | 1229830999 | 4068 | no | 24 | 3 | 5 | 0 |
| isl-2014-g3 | 688535371 | 4228 | no | 24 | 0 | 0 | 0 |
| isl-2014-g4 | 3730105484 | 940 | no | 24 | 0 | 0 | 0 |
| isl-2014-g5 | 3615522461 | 5489 | no | 24 | 0 | 0 | 0 |
| isl-2014-g6 | 1574753665 | 7504 | no | 24 | 1 | 3 | 0 |
| isl-2014-g7 | 664254253 | 5526 | no | 24 | 0 | 0 | 0 |
| isl-2015-g1 | 74819695 | 2612 | no | 24 | 1 | 5 | 0 |
| isl-2015-g2 | 3400656882 | 3601 | no | 24 | 0 | 0 | 0 |
| isl-2015-g3 | 1038462893 | 2910 | no | 24 | 0 | 0 | 0 |
| isl-2015-g4 | 4250914549 | 1935 | no | 24 | 7 | 15 | 0 |
| isl-2015-g5 | 3107205724 | 3518 | no | 24 | 0 | 0 | 0 |
| isl-2015-g6 | 1158326766 | 3718 | no | 24 | 0 | 0 | 0 |
| isl-2015-g7 | 1075106724 | 8183 | no | 24 | 2 | 2 | 0 |
| isl-2015-g8 | 1362231911 | 1450 | no | 24 | 6 | 15 | 0 |
| isl-2016-g1 | 3393958723 | 1451 | no | 24 | 0 | 0 | 0 |
| isl-2016-g2 | 1247625415 | 2906 | no | 24 | 3 | 15 | 0 |
| isl-2016-g3 | 187069557 | 948 | no | 24 | 8 | 10 | 0 |
| isl-2016-g4 | 3894802905 | 2122 | no | 24 | 0 | 0 | 0 |
| isl-2016-g5 | 2714459403 | 5137 | no | 24 | 0 | 0 | 0 |
| isl-2016-g6 | 1135577470 | 8629 | no | 24 | 0 | 0 | 0 |
| isl-2016-g7 | 402686455 | 6763 | no | 24 | 0 | 0 | 0 |
| isl-2016-g8 | 756555126 | 6268 | no | 24 | 1 | 2 | 0 |
| isl-2017-g1 | 42634747 | 6058 | no | 24 | 0 | 0 | 0 |
| isl-2017-g2 | 1222152762 | 4239 | no | 24 | 4 | 8 | 0 |
| isl-2017-g3 | 3391128806 | 3134 | no | 24 | 5 | 19 | 0 |
| isl-2017-g4 | 590684491 | 6386 | no | 24 | 1 | 2 | 0 |
| isl-2017-g5 | 339576380 | 5745 | no | 24 | 0 | 0 | 0 |
| isl-2017-g6 | 3119523143 | 11848 | no | 24 | 1 | 1 | 0 |
| isl-2017-g7 | 1923911848 | 10726 | no | 24 | 0 | 0 | 0 |
| isl-2018-g1 | 2295215084 | 2556 | no | 24 | 3 | 5 | 0 |
| isl-2018-g2 | 2324120151 | 932 | no | 24 | 0 | 0 | 0 |
| isl-2018-g3 | 700600205 | 1036 | no | 24 | 2 | 2 | 0 |
| isl-2018-g4 | 2038416164 | 7109 | no | 24 | 6 | 17 | 0 |
| isl-2018-g5 | 2855441540 | 3643 | no | 24 | 0 | 0 | 0 |
| isl-2018-g6 | 963272420 | 1607 | no | 14 | 0 | 0 | 0 |
| isl-2018-g7 | 1747530106 | 6144 | no | 24 | 0 | 0 | 0 |
| isl-2019-g1 | 2196510156 | 3369 | no | 24 | 0 | 0 | 0 |
| isl-2019-g2 | 3515053878 | 5161 | no | 24 | 4 | 17 | 0 |
| isl-2019-g3 | 2846986710 | 14605 | no | 24 | 0 | 0 | 0 |
| isl-2019-g4 | 574962992 | 2511 | no | 24 | 5 | 20 | 0 |
| isl-2019-g5 | 2558098465 | 5077 | no | 24 | 0 | 0 | 0 |
| isl-2019-g6 | 3769760059 | 4020 | no | 24 | 0 | 0 | 0 |
| isl-2019-g7 | 2513359131 | 4006 | no | 24 | 2 | 6 | 0 |
| isl-2019-g8 | 915502368 | 918 | no | 24 | 10 | 18 | 0 |
| isl-2020-g1 | 1368092799 | 1924 | no | 24 | 2 | 12 | 0 |
| isl-2020-g2 | 3754791293 | 14527 | no | 24 | 3 | 8 | 0 |
| isl-2020-g3 | 2374794037 | 13192 | no | 24 | 1 | 2 | 0 |
| isl-2020-g4 | 2937314291 | 1508 | no | 24 | 5 | 10 | 0 |
| isl-2020-g5 | 135638226 | 940 | no | 5 | 0 | 0 | 0 |
| isl-2020-g6 | 1807614565 | 2433 | no | 24 | 0 | 0 | 0 |
| isl-2020-g7 | 831431479 | 6684 | no | 24 | 0 | 0 | 0 |
| isl-2020-g8 | 3605994455 | 6164 | no | 24 | 0 | 0 | 0 |
| isl-2021-g1 | 1203859526 | 906 | no | 24 | 0 | 0 | 0 |
| isl-2021-g2 | 4244737091 | 4593 | no | 24 | 0 | 0 | 0 |
| isl-2021-g4 | 1280775573 | 4032 | no | 24 | 9 | 33 | 0 |
| isl-2021-g5 | 1405294273 | 7263 | no | 24 | 0 | 0 | 0 |
| isl-2021-g6 | 989984759 | 463 | no | 24 | 0 | 0 | 0 |
| isl-2021-g7 | 3084383728 | 10485 | no | 24 | 1 | 2 | 0 |
| isl-2021-g8 | 3023762727 | 4509 | no | 24 | 1 | 1 | 0 |
| isl-2022-g1 | 824734213 | 5714 | no | 24 | 0 | 0 | 0 |
| isl-2022-g2 | 188054867 | 2922 | no | 24 | 2 | 8 | 0 |
| isl-2022-g3 | 2714091138 | 4514 | no | 24 | 7 | 15 | 0 |
| isl-2022-g4 | 1424793954 | 3595 | no | 24 | 2 | 8 | 0 |
| isl-2022-g5 | 3780852035 | 4990 | no | 24 | 2 | 2 | 0 |
| isl-2022-g6 | 1849248661 | 3062 | no | 24 | 1 | 3 | 0 |
| isl-2022-g7 | 863554665 | 5112 | no | 24 | 2 | 10 | 0 |
| isl-2022-g8 | 2769239134 | 6609 | no | 16 | 4 | 6 | 0 |
| isl-2023-g1 | 3122147309 | 2042 | no | 24 | 2 | 3 | 0 |
| isl-2023-g2 | 3474729850 | 3965 | no | 24 | 2 | 4 | 0 |
| isl-2023-g3 | 2403161565 | 7535 | no | 24 | 12 | 33 | 0 |
| isl-2023-g4 | 1631599555 | 5121 | no | 24 | 2 | 11 | 0 |
| isl-2023-g5 | 2537418627 | 2159 | no | 24 | 5 | 22 | 0 |
| isl-2023-g6 | 1135366758 | 7032 | no | 24 | 0 | 0 | 0 |
| isl-2023-g7 | 2685909462 | 5997 | no | 24 | 3 | 15 | 0 |
| isl-2023-g8 | 2777562302 | 1904 | no | 24 | 0 | 0 | 0 |
| isl-2024-g1 | 1220184255 | 2419 | no | 24 | 12 | 41 | 0 |
| isl-2024-g2 | 3008520736 | 4490 | no | 24 | 2 | 8 | 0 |
| isl-2024-g3 | 3110518203 | 11336 | no | 24 | 1 | 5 | 0 |
| isl-2024-g4 | 3863024575 | 4971 | no | 24 | 0 | 0 | 0 |
| isl-2024-g5 | 2511935976 | 4018 | no | 24 | 1 | 2 | 0 |
| isl-2024-g6 | 1226125915 | 5056 | no | 24 | 1 | 2 | 0 |
| isl-2024-g7 | 3408365616 | 8104 | no | 24 | 0 | 0 | 0 |
| isl-2024-g8 | 3459868626 | 3614 | no | 24 | 2 | 3 | 0 |
| isl-2025-g1 | 658018414 | 3550 | no | 24 | 0 | 0 | 0 |
| isl-2025-g2 | 4111330270 | 3586 | no | 24 | 3 | 8 | 0 |
| isl-2025-g3 | 2698802650 | 5963 | no | 24 | 0 | 0 | 0 |
| isl-2025-g4 | 3121372996 | 3068 | no | 24 | 5 | 12 | 0 |
| isl-2025-g5 | 411531423 | 11186 | no | 24 | 0 | 0 | 0 |
| isl-2025-g6 | 718209748 | 3962 | no | 24 | 1 | 4 | 0 |
| isl-2025-g7 | 3730268910 | 3454 | no | 17 | 1 | 1 | 0 |
| imo-2015-p3 | 69339544 | 3045 | no | 24 | 0 | 0 | 0 |
| imo-2015-p4 | 2059288224 | 2901 | no | 24 | 0 | 0 | 0 |
| imo-2016-p1 | 1071721928 | 1999 | no | 24 | 0 | 0 | 0 |
| imo-2017-p4 | 4157465488 | 2602 | no | 24 | 4 | 8 | 0 |
| imo-2018-p1 | 709792059 | 3043 | no | 24 | 1 | 8 | 0 |
| imo-2018-p6 | 3629646284 | 962 | no | 14 | 0 | 0 | 0 |
| imo-2019-p2 | 57815244 | 10896 | no | 24 | 0 | 0 | 0 |
| imo-2019-p6 | 3353173806 | 5099 | no | 24 | 2 | 6 | 0 |
| imo-2020-p1 | 2291690712 | 10887 | no | 24 | 3 | 11 | 0 |
| imo-2021-p3 | 1103129635 | 9093 | no | 24 | 1 | 2 | 0 |
| imo-2021-p4 | 4523649 | 5651 | no | 24 | 0 | 0 | 0 |
| imo-2022-p4 | 3422415628 | 7230 | no | 24 | 0 | 0 | 0 |
| imo-2023-p2 | 3267026185 | 5135 | no | 24 | 2 | 11 | 0 |
| imo-2023-p6 | 2202034861 | 1616 | no | 24 | 0 | 0 | 0 |
| imo-2024-p4 | 3740532235 | 3758 | no | 24 | 2 | 8 | 0 |
| imo-2025-p2 | 941846090 | 3138 | no | 24 | 5 | 12 | 0 |
| imo-2026-p2 | 957551558 | 9827 | no | 24 | 2 | 3 | 0 |

</details>

## Per drawing

T1–T4 give the tier in the worker result. T5 denotes a hidden match. Partial gives the count of relations awaiting a comparison, including any matched goal or step named in the next column. The card count includes collapsed groups.

<!-- prettier-ignore -->
| Drawing | Seed | ms | Stopped | Cards | Partial | Incomplete matches | Goals | Step | Errors / links |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| isl-2006-g1 | 1226573497 | 1484 | no | 1 | 0 | – | – | T1 | 0 / 1 |
| isl-2006-g10 | 617113538 | 948 | no | 0 | 0 | – | – | miss | 0 / 0 |
| isl-2006-g2 | 1761012930 | 2462 | no | 2 | 0 | – | T1 | T1 | 0 / 2 |
| isl-2006-g3 | 4027096206 | 3107 | no | 5 | 0 | – | T1 | T1 | 0 / 6 |
| isl-2006-g4 | 2805271040 | 2452 | no | 3 | 0 | – | T1 | T5 | 0 / 5 |
| isl-2006-g5 | 2068798746 | 11281 | no | 23 | 0 | – | – | T1 | 0 / 48 |
| isl-2006-g6 | 972428527 | 6125 | no | 10 | 0 | – | – | T5 | 0 / 30 |
| isl-2006-g7 | 518118903 | 9125 | no | 27 | 0 | – | – | T5 | 0 / 49 |
| isl-2006-g8 | 1149816185 | 892 | no | 1 | 0 | – | – | T4 | 0 / 2 |
| isl-2006-g9 | 689749943 | 8024 | no | 5 | 0 | – | – | T4 | 0 / 28 |
| isl-2007-g1 | 1708781452 | 3910 | no | 5 | 0 | – | – | T1 | 0 / 19 |
| isl-2007-g2 | 640455093 | 2467 | no | 5 | 0 | – | – | T4 | 0 / 19 |
| isl-2007-g3 | 1404257243 | 1430 | no | 1 | 0 | – | miss | miss | 0 / 2 |
| isl-2007-g4 | 2844274126 | 1407 | no | 2 | 0 | – | miss | miss | 0 / 2 |
| isl-2007-g5 | 1753397594 | 8616 | no | 11 | 0 | – | – | T1 | 0 / 29 |
| isl-2007-g6 | 610033249 | 349 | no | 0 | 0 | – | – | – | 0 / 0 |
| isl-2007-g7 | 754545998 | 2375 | no | 5 | 0 | – | – | T5 | 0 / 15 |
| isl-2007-g8 | 2909274182 | 7438 | no | 19 | 0 | – | T1 | T1 | 0 / 31 |
| isl-2008-g1 | 3255063858 | 6067 | no | 19 | 0 | – | – | T2 | 0 / 19 |
| isl-2008-g2 | 2025424848 | 2414 | no | 2 | 0 | – | – | T5 | 0 / 6 |
| isl-2008-g3 | 266218409 | 2398 | no | 0 | 0 | – | miss | miss | 0 / 0 |
| isl-2008-g4 | 1836417167 | 3967 | no | 12 | 0 | – | T1 | T1 | 0 / 17 |
| isl-2008-g6 | 881670107 | 377 | no | 0 | 0 | – | – | miss | 0 / 0 |
| isl-2008-g7 | 791244543 | 1922 | no | 4 | 0 | – | T1 | T1 | 0 / 4 |
| isl-2009-g1 | 3854366351 | 874 | no | 1 | 0 | – | – | miss | 0 / 1 |
| isl-2009-g2 | 2161115401 | 1399 | no | 1 | 0 | – | miss | miss | 0 / 1 |
| isl-2009-g3 | 2794139424 | 2918 | no | 5 | 0 | – | T1 | T4 | 0 / 9 |
| isl-2009-g4 | 33595390 | 2427 | no | 6 | 0 | – | T1 | T1 | 0 / 10 |
| isl-2009-g5 | 2079221590 | 2933 | no | 11 | 0 | – | – | miss | 0 / 13 |
| isl-2009-g6 | 2714691885 | 3440 | no | 8 | 0 | – | T1 | T4 | 0 / 12 |
| isl-2009-g7 | 3523400564 | 2634 | no | 7 | 0 | – | – | T1 | 0 / 14 |
| isl-2009-g8 | 3335523872 | 7860 | no | 6 | 0 | – | T1 | T1 | 0 / 14 |
| isl-2010-g1 | 3064473470 | 7069 | no | 11 | 0 | – | T1 | T4 | 0 / 17 |
| isl-2010-g2 | 1626148869 | 1925 | no | 3 | 0 | – | – | – | 0 / 4 |
| isl-2010-g3 | 950731534 | 3426 | no | 1 | 0 | – | – | T4 | 0 / 5 |
| isl-2010-g4 | 1549846009 | 2926 | no | 5 | 0 | – | T1 | T4 | 0 / 11 |
| isl-2010-g5 | 1931794164 | 1400 | no | 2 | 0 | – | miss | miss | 0 / 2 |
| isl-2010-g6 | 2212796541 | 1389 | no | 1 | 0 | – | – | T4 | 0 / 3 |
| isl-2010-g7 | 616700624 | 2955 | no | 0 | 0 | – | – | miss | 0 / 0 |
| isl-2011-g1 | 1338252104 | 2116 | no | 4 | 0 | – | – | T5 | 0 / 4 |
| isl-2011-g2 | 2913149415 | 2423 | no | 4 | 0 | – | – | – | 0 / 4 |
| isl-2011-g3 | 2901370591 | 9539 | no | 24 | 0 | – | T1 | T1 | 0 / 42 |
| isl-2011-g4 | 1024700771 | 6531 | no | 16 | 0 | – | T1 | T1 | 0 / 45 |
| isl-2011-g5 | 881554954 | 7995 | no | 11 | 0 | – | – | T1 | 0 / 31 |
| isl-2011-g6 | 2986224944 | 7041 | no | 11 | 0 | – | T3 | T5 | 0 / 37 |
| isl-2011-g7 | 777468122 | 6650 | no | 19 | 0 | – | T4 | T4 | 0 / 32 |
| isl-2011-g8 | 2828405972 | 2383 | no | 4 | 0 | – | T1 | T1 | 0 / 4 |
| isl-2012-g1 | 3931834962 | 16346 | no | 25 | 0 | – | T3 | T1 | 0 / 48 |
| isl-2012-g2 | 1272536687 | 7150 | no | 8 | 0 | – | T1 | T5 | 0 / 24 |
| isl-2012-g3 | 1634490790 | 7629 | no | 13 | 0 | – | T1 | T1 | 0 / 49 |
| isl-2012-g4 | 4153898245 | 4038 | no | 8 | 0 | – | T1 | T1 | 0 / 13 |
| isl-2012-g5 | 1291742818 | 3492 | no | 6 | 0 | – | T1 | T1 | 0 / 21 |
| isl-2012-g6 | 96555945 | 1943 | no | 2 | 0 | – | T1 | T5 | 0 / 3 |
| isl-2012-g7 | 217613582 | 3979 | no | 2 | 0 | – | – | miss | 0 / 2 |
| isl-2012-g8 | 691169525 | 2041 | no | 3 | 0 | – | – | T1 | 0 / 3 |
| isl-2013-g1 | 1698366591 | 5491 | no | 6 | 0 | – | T1 | T5 | 0 / 6 |
| isl-2013-g2 | 3774802198 | 8773 | no | 8 | 0 | – | miss | T1 | 0 / 21 |
| isl-2013-g3 | 1090532194 | 1883 | no | 0 | 0 | – | – | – | 0 / 0 |
| isl-2013-g4 | 3272093368 | 2997 | no | 4 | 0 | – | T1 | T1 | 0 / 4 |
| isl-2013-g5 | 1967601785 | 3971 | no | 11 | 0 | – | T1 | T1 | 0 / 17 |
| isl-2013-g6 | 2415459505 | 1657 | no | 4 | 0 | – | – | miss | 0 / 4 |
| isl-2014-g1 | 3579257714 | 2989 | no | 5 | 0 | – | T1 | T5 | 0 / 17 |
| isl-2014-g2 | 2773378782 | 1904 | no | 3 | 0 | – | – | T4 | 0 / 7 |
| isl-2014-g3 | 1328358523 | 6770 | no | 13 | 0 | – | T1 | T1 | 0 / 34 |
| isl-2014-g4 | 2392142038 | 900 | no | 1 | 0 | – | – | T1 | 0 / 1 |
| isl-2014-g5 | 3752765980 | 1420 | no | 1 | 0 | – | miss | T5 | 0 / 1 |
| isl-2014-g6 | 2459317397 | 4988 | no | 6 | 0 | – | – | miss | 0 / 10 |
| isl-2014-g7 | 3276181158 | 3471 | no | 4 | 0 | – | miss | miss | 0 / 13 |
| isl-2015-g1 | 3779310242 | 3995 | no | 6 | 0 | – | T1 | T5 | 0 / 16 |
| isl-2015-g2 | 366042777 | 13494 | no | 11 | 0 | – | T1 | T5 | 0 / 20 |
| isl-2015-g3 | 1312929158 | 4530 | no | 7 | 0 | – | T1 | T4 | 0 / 23 |
| isl-2015-g4 | 869337299 | 1391 | no | 1 | 0 | – | – | miss | 0 / 1 |
| isl-2015-g5 | 863040073 | 11731 | no | 17 | 0 | – | T1 | T1 | 0 / 20 |
| isl-2015-g6 | 2766283089 | 3089 | no | 6 | 0 | – | T1 | T1 | 0 / 6 |
| isl-2015-g7 | 94488292 | 9977 | no | 22 | 0 | – | – | T5 | 0 / 54 |
| isl-2015-g8 | 1831118742 | 1403 | no | 2 | 0 | – | – | – | 0 / 2 |
| isl-2016-g1 | 3817847500 | 9577 | no | 15 | 0 | – | T1 | T5 | 0 / 28 |
| isl-2016-g2 | 2500058577 | 5764 | no | 6 | 0 | – | T1 | T5 | 0 / 31 |
| isl-2016-g3 | 3657516461 | 866 | no | 2 | 0 | – | – | – | 0 / 2 |
| isl-2016-g4 | 4113665869 | 6668 | no | 13 | 0 | – | T5 | T1 | 0 / 41 |
| isl-2016-g5 | 2842698766 | 7622 | no | 15 | 0 | – | T1 | miss | 0 / 15 |
| isl-2016-g6 | 4220255951 | 8554 | no | 13 | 0 | – | T5 | T5 | 0 / 13 |
| isl-2016-g7 | 2516372779 | 11109 | no | 20 | 0 | – | T1 | T1 | 0 / 51 |
| isl-2016-g8 | 766943385 | 2176 | no | 1 | 0 | – | – | – | 0 / 1 |
| isl-2017-g1 | 3891605161 | 2344 | no | 5 | 0 | – | T5 | miss | 0 / 5 |
| isl-2017-g2 | 3138878217 | 1410 | no | 3 | 0 | – | T1 | T4 | 0 / 3 |
| isl-2017-g3 | 2961495567 | 3988 | no | 11 | 0 | – | – | T1 | 0 / 11 |
| isl-2017-g4 | 1670416916 | 7039 | no | 15 | 0 | – | T1 | T1 | 0 / 46 |
| isl-2017-g5 | 2529949813 | 5991 | no | 9 | 0 | – | T1 | T1 | 0 / 11 |
| isl-2017-g6 | 2476597378 | 20591 | yes | 28 | 0 | – | – | miss | 0 / 60 |
| isl-2017-g7 | 1401981874 | 9200 | no | 17 | 0 | – | miss | T1 | 0 / 31 |
| isl-2018-g1 | 3452571777 | 2943 | no | 3 | 0 | – | T1 | miss | 0 / 3 |
| isl-2018-g2 | 2092974357 | 2930 | no | 4 | 0 | – | T1 | miss | 0 / 23 |
| isl-2018-g3 | 3164780977 | 1392 | no | 1 | 0 | – | – | – | 0 / 3 |
| isl-2018-g4 | 89111334 | 7003 | no | 11 | 0 | – | T5, miss | T5 | 0 / 23 |
| isl-2018-g5 | 157170834 | 4944 | no | 10 | 0 | – | T1 | miss | 0 / 24 |
| isl-2018-g6 | 3894838644 | 874 | no | 0 | 0 | – | miss | – | 0 / 0 |
| isl-2018-g7 | 4020017906 | 6947 | no | 10 | 0 | – | T1 | T1 | 0 / 38 |
| isl-2019-g1 | 2430450350 | 1946 | no | 3 | 0 | – | T1 | T5 | 0 / 3 |
| isl-2019-g2 | 1386851365 | 4526 | no | 7 | 0 | – | T1 | T5 | 0 / 9 |
| isl-2019-g3 | 1707580832 | 3046 | no | 2 | 0 | – | T1 | miss | 0 / 3 |
| isl-2019-g4 | 2878724447 | 3566 | no | 2 | 0 | – | – | miss | 0 / 7 |
| isl-2019-g5 | 971234251 | 953 | no | 0 | 0 | – | – | miss | 0 / 0 |
| isl-2019-g6 | 3556092447 | 6084 | no | 12 | 0 | – | – | miss | 0 / 45 |
| isl-2019-g7 | 3049493353 | 7633 | no | 17 | 0 | – | T1 | T2 | 0 / 43 |
| isl-2019-g8 | 978285652 | 381 | no | 0 | 0 | – | – | – | 0 / 0 |
| isl-2020-g1 | 2227557569 | 3043 | no | 2 | 0 | – | miss | miss | 0 / 5 |
| isl-2020-g2 | 357306328 | 2457 | no | 3 | 0 | – | T5 | T3 | 0 / 5 |
| isl-2020-g3 | 3714585099 | 5489 | no | 4 | 0 | – | T1 | miss | 0 / 12 |
| isl-2020-g4 | 313264422 | 978 | no | 0 | 0 | – | – | – | 0 / 0 |
| isl-2020-g5 | 3649988184 | 6521 | no | 7 | 0 | – | – | T1 | 0 / 14 |
| isl-2020-g6 | 3888671563 | 4686 | no | 5 | 0 | – | T1 | miss | 0 / 9 |
| isl-2020-g7 | 4186798648 | 7617 | no | 10 | 0 | – | miss, miss | miss | 0 / 10 |
| isl-2020-g8 | 2633781663 | 13850 | no | 17 | 0 | – | T1 | T1 | 0 / 37 |
| isl-2021-g1 | 3677526793 | 5019 | no | 8 | 0 | – | T1 | T5 | 0 / 8 |
| isl-2021-g2 | 1032247363 | 12739 | no | 21 | 0 | – | – | T2 | 0 / 34 |
| isl-2021-g4 | 2764607960 | 3965 | no | 3 | 0 | – | T1 | T1 | 0 / 6 |
| isl-2021-g5 | 2476927067 | 1966 | no | 1 | 0 | – | miss | miss | 0 / 1 |
| isl-2021-g6 | 176681213 | 2002 | no | 2 | 0 | – | – | – | 0 / 9 |
| isl-2021-g7 | 3695884155 | 2956 | no | 5 | 0 | – | T1 | T1 | 0 / 9 |
| isl-2021-g8 | 3425841039 | 2487 | no | 1 | 0 | – | T1 | miss | 0 / 1 |
| isl-2022-g1 | 4178432925 | 6764 | no | 6 | 0 | – | T1 | T1 | 0 / 15 |
| isl-2022-g2 | 1847573931 | 8201 | no | 5 | 0 | – | T1 | T5 | 0 / 12 |
| isl-2022-g3 | 2125780515 | 8364 | no | 5 | 0 | – | T1 | T5 | 0 / 17 |
| isl-2022-g4 | 3126055480 | 13712 | no | 11 | 0 | – | T5 | T1 | 0 / 15 |
| isl-2022-g5 | 858983820 | 17861 | no | 14 | 0 | – | T1 | miss | 0 / 40 |
| isl-2022-g6 | 1319397990 | 5459 | no | 9 | 0 | – | – | T1 | 0 / 18 |
| isl-2022-g7 | 3801872624 | 10630 | no | 7 | 0 | – | T1 | miss | 0 / 10 |
| isl-2022-g8 | 2294147430 | 15740 | no | 10 | 0 | – | – | T5 | 0 / 29 |
| isl-2023-g1 | 704626300 | 4977 | no | 8 | 0 | – | T1 | T1 | 0 / 8 |
| isl-2023-g2 | 2711433188 | 11614 | no | 7 | 0 | – | T5 | miss | 0 / 30 |
| isl-2023-g3 | 1039001584 | 3953 | no | 5 | 0 | – | T1 | T1 | 0 / 9 |
| isl-2023-g4 | 4162933874 | 4730 | no | 5 | 0 | – | T1 | T1 | 0 / 7 |
| isl-2023-g5 | 626990358 | 4498 | no | 4 | 0 | – | miss | miss | 0 / 13 |
| isl-2023-g6 | 728956475 | 20451 | yes | 3 | 39 | – | miss | miss | 0 / 49 |
| isl-2023-g7 | 4112276060 | 20447 | yes | 30 | 0 | – | T1 | T1 | 0 / 59 |
| isl-2023-g8 | 1212192645 | 11470 | no | 28 | 0 | – | – | T1 | 0 / 49 |
| isl-2024-g1 | 140885273 | 5746 | no | 5 | 0 | – | T1 | T1 | 0 / 8 |
| isl-2024-g2 | 2483848628 | 10121 | no | 13 | 0 | – | T5 | miss | 0 / 20 |
| isl-2024-g3 | 3296528467 | 9698 | no | 12 | 0 | – | T1 | T5 | 0 / 19 |
| isl-2024-g4 | 3313002201 | 8116 | no | 6 | 0 | – | T5 | miss | 0 / 22 |
| isl-2024-g5 | 297424042 | 2464 | no | 2 | 0 | – | T5 | T5 | 0 / 2 |
| isl-2024-g6 | 2071383331 | 8189 | no | 12 | 0 | – | T5 | miss | 0 / 18 |
| isl-2024-g7 | 4256431418 | 19061 | no | 20 | 0 | – | T1 | miss | 0 / 59 |
| isl-2024-g8 | 762979282 | 11055 | no | 13 | 0 | – | – | T1 | 0 / 43 |
| isl-2025-g1 | 1603063735 | 6061 | no | 9 | 0 | – | T1 | T1 | 0 / 9 |
| isl-2025-g2 | 3843853490 | 8603 | no | 14 | 0 | – | T5 | T5 | 0 / 36 |
| isl-2025-g3 | 329479678 | 20533 | yes | 3 | 23 | goal | T1 | miss | 0 / 42 |
| isl-2025-g4 | 2490949823 | 14053 | no | 21 | 0 | – | T1 | T5 | 0 / 25 |
| isl-2025-g5 | 2703540187 | 13892 | no | 9 | 0 | – | T5 | T1 | 0 / 17 |
| isl-2025-g6 | 2519968510 | 10347 | no | 9 | 0 | – | T1 | T5 | 0 / 13 |
| isl-2025-g7 | 3567643551 | 6552 | no | 8 | 0 | – | – | miss | 0 / 11 |
| imo-2015-p3 | 1076843723 | 5686 | no | 6 | 0 | – | T1 | T1 | 0 / 6 |
| imo-2015-p4 | 438486555 | 20570 | yes | 14 | 0 | – | T1 | T5 | 0 / 23 |
| imo-2016-p1 | 1619944918 | 17902 | no | 18 | 0 | – | T1 | T5 | 0 / 35 |
| imo-2017-p4 | 2654161289 | 2596 | no | 3 | 0 | – | T1 | T4 | 0 / 3 |
| imo-2018-p1 | 1366970350 | 5708 | no | 3 | 0 | – | – | miss | 0 / 3 |
| imo-2018-p6 | 531655816 | 1201 | no | 0 | 0 | – | miss | – | 0 / 0 |
| imo-2019-p2 | 402898455 | 3163 | no | 2 | 0 | – | T1 | miss | 0 / 3 |
| imo-2019-p6 | 2859827126 | 10891 | no | 17 | 0 | – | T1 | T2 | 0 / 43 |
| imo-2020-p1 | 815980371 | 1415 | no | 1 | 0 | – | T1 | miss | 0 / 1 |
| imo-2021-p3 | 531092155 | 3537 | no | 5 | 0 | – | T1 | T1 | 0 / 9 |
| imo-2021-p4 | 292344588 | 12786 | no | 21 | 0 | – | – | T2 | 0 / 34 |
| imo-2022-p4 | 1092199462 | 5073 | no | 6 | 0 | – | T1 | T1 | 0 / 15 |
| imo-2023-p2 | 2766626436 | 4597 | no | 5 | 0 | – | T1 | T1 | 0 / 7 |
| imo-2023-p6 | 962785093 | 12860 | no | 28 | 0 | – | – | T1 | 0 / 49 |
| imo-2024-p4 | 1961111661 | 8087 | no | 13 | 0 | – | T5 | miss | 0 / 20 |
| imo-2025-p2 | 711805289 | 12407 | no | 21 | 0 | – | T1 | T5 | 0 / 25 |
| imo-2026-p2 | 3306809137 | 2528 | no | 1 | 0 | – | miss | miss | 0 / 3 |
