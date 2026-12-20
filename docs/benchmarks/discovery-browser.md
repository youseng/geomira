# Discovery in the public browser

The [goal benchmark](discovery-final.md) and [published steps](discovery-solutions.md) let each search finish. This additional check times **What is special?** through the public interface. The app requests a stop at 20 seconds. A checked relation may still need ranking when that happens.

## Method

Use the public hosted build under `/geomira/` from the [release change](../adr/0111-public-discovery.md) with the [interruption handling](../adr/0234-interrupted-ranking.md). Open a fresh Playwright Chromium page for each drawing, select the bundled example through **ISL Examples**, switch to **Objects** and click **What is special?** once. Keep the saved claim list intact. The app chooses its own seed. The search receives no extra references. The timings run from the click request to the caps appearing. They include interaction and delivery, exclude opening the app and are specific to this machine.

Observe the worker messages and the displayed list. Require no warm-up, one `find`, no `testClaim` or `branchFix`, no page errors and no fallback. Check the count of unfolded tier 1 and tier 2 cards against the returned findings. When a ranking comparison stops, check that the unfinished cards are collapsed, then open and close the group by keyboard and verify its member count.

After the search, match the returned keys and expressions using the [frozen criteria](discovery-metrics.md), including equality links and groups. Independently evaluate every returned statement here and on 50 fresh placements. Apply the additional [interval check](discovery-solution-protocol.md) on those drawings. The audit does not contribute to browser time.

## Retrieval

Hits include folded findings. The incomplete column is the subset behind **Ranking incomplete**. The hidden count is separate and gets no credit. A dash means there was no eligible goal or reference. Each example has at most one prespecified solution step.

### Saved goals

<!-- prettier-ignore -->
| Set | Hits / eligible | In standard fold | Hidden | Incomplete |
| --- | --- | --- | --- | --- |
| Shortlist 2006–2015 | 33 / 41 | 1 | 0 | 1 |
| Shortlist 2016–2025 | 38 / 60 | 0 | 13 | 4 |
| IMO | 11 / 14 | 0 | 1 | 0 |
| Hold-out | 49 / 74 | 0 | 14 | 4 |
| All | 82 / 115 | 1 | 14 | 5 |

### Steps from published solutions

<!-- prettier-ignore -->
| Set | Hits / eligible | In standard fold | Hidden | Incomplete |
| --- | --- | --- | --- | --- |
| Shortlist 2006–2015 | 41 / 71 | 12 | 15 | 1 |
| Shortlist 2016–2025 | 26 / 69 | 0 | 16 | 2 |
| IMO | 7 / 16 | 0 | 4 | 0 |
| Hold-out | 33 / 85 | 0 | 20 | 2 |
| All | 74 / 156 | 12 | 35 | 3 |

## Browser timing and evidence

<!-- prettier-ignore -->
| Set | Drawings | Stopped | Empty lists | Median s | p90 s | Max s | Errors / links |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Shortlist 2006–2015 | 76 | 1 | 6 | 5.03 | 14.12 | 20.54 | 0 / 1098 |
| Shortlist 2016–2025 | 76 | 6 | 4 | 8.08 | 20.06 | 20.84 | 0 / 1425 |
| IMO | 17 | 0 | 1 | 5.32 | 16.09 | 18.48 | 0 / 275 |
| Hold-out | 93 | 6 | 5 | 7.71 | 17.36 | 20.84 | 0 / 1700 |
| All | 169 | 7 | 11 | 5.59 | 16.46 | 20.84 | 0 / 2798 |

Of 142,698 additional interval evaluations, 142,670 were compatible, 0 conflicted, 28 were unavailable and 0 were undefined. An unavailable calculation supplies no interval evidence.

An earlier run during concurrent validation reached the time limit on 49 of 169 drawings. On two development examples at 390 × 664 the stop left eight and six unfinished comparisons respectively. Both groups opened by keyboard. All 23 statements in those two runs passed the independent audit.

## Immediate consequences in the browser

Apply the [syntactic checks](discovery-explanations.md#direct-restatements) to the statements actually returned by the worker. Count individual links once, in the order received, including every link of each equality class. The first five rows below are disjoint. The last row covers the construction and consequence lists available for inspection. A zero in the first five rows rules out that direct pattern only. The [reader study](discovery-readings/README.md) covers other forms of repetition.

<!-- prettier-ignore -->
| Place | Links | Equal halves | Midpoint on line | Radii | On one circle | Known supplements |
| --- | --- | --- | --- | --- | --- | --- |
| Open, tiers 1 and 2 | 1965 | 0 | 0 | 0 | 0 | 0 |
| Placement fold | 69 | 0 | 0 | 0 | 0 | 0 |
| Ranking incomplete | 270 | 0 | 0 | 0 | 0 | 0 |
| Identifications | 345 | 0 | 0 | 0 | 0 | 0 |
| Standard groups | 149 | 0 | 0 | 0 | 0 | 0 |
| Hidden | 178999 | 56 | 56 | 261 | 524 | 1648 |

## Repeat runs and machine load

The following searches used fresh application seeds. Other computations can affect whether a search finishes. The first run used the public switch with nested timers in the worker and the [original progress counter](../adr/0253-interrupted-confirmations.md) alongside other validation jobs. The second run used the corrected counter and the [message scheduler](../adr/0254-worker-slice-scheduling.md) in the public candidate. The order of checks was unchanged. Seeds and processor load also varied, so we cannot attribute the difference to a single cause.

<!-- prettier-ignore -->
| Run | Reached limit | Median s | Goals | Steps | Partial cards | Failed / checked | Immediate repeats |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Original scheduler | 27 | 8.06 | 83 / 115 | 74 / 156 | 498 | 0 / 2852 | 0 |
| Message scheduler | 7 | 5.59 | 82 / 115 | 74 / 156 | 135 | 0 / 2798 | 0 |

5 drawings reached the limit both times. In the second run, all 7,340 local-test progress events had the current test number within the announced total. The [focused tests](../../packages/discovery/test/confirmation-progress.test.ts) also interrupt a check directly and verify the counters after group retries.

## Twenty or thirty seconds

The default is **20 seconds** for each search. In the complete browser trial 162 of 169 finder runs finished before a stop. For a closer look, replay the 7 stopped inputs at both 20 and 30 seconds. The longer limit finished 12 of 14 replays, compared with 6 at 20 seconds. It changed the number of cards awaiting ranking from 106 to 0. The examples were selected for being slow, so these replay rates apply only to the selected drawings.

Start a fresh hosted Chromium worker with the captured document and the usual 200 samples. Send a stop request at each deadline. Measure from worker start to the returned result, excluding page actions. The worker finishes the current slice before handling the request. Alternate which limit runs first. Use each drawing’s original seed in round 1. In round 2 use seed 12035 and reverse the order. Processor load varied. Compare hits across the two limits within a round. Each round uses the same seven drawings.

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
| isl-2006-g1 | 363108767 | 1446 | no | 1 | 0 | – | – | T1 | 0 / 1 |
| isl-2006-g10 | 345938091 | 916 | no | 0 | 0 | – | – | miss | 0 / 0 |
| isl-2006-g2 | 2745633938 | 2013 | no | 2 | 0 | – | T1 | T1 | 0 / 2 |
| isl-2006-g3 | 425273830 | 2991 | no | 5 | 0 | – | T1 | T1 | 0 / 6 |
| isl-2006-g4 | 2070978185 | 2595 | no | 3 | 0 | – | T1 | T5 | 0 / 5 |
| isl-2006-g5 | 1391168485 | 11546 | no | 23 | 0 | – | – | T1 | 0 / 48 |
| isl-2006-g6 | 386815945 | 7017 | no | 10 | 0 | – | – | T5 | 0 / 30 |
| isl-2006-g7 | 2412288121 | 13199 | no | 27 | 0 | – | – | T5 | 0 / 49 |
| isl-2006-g8 | 485155606 | 1423 | no | 1 | 0 | – | – | T4 | 0 / 2 |
| isl-2006-g9 | 3637324221 | 10306 | no | 5 | 0 | – | – | T4 | 0 / 28 |
| isl-2007-g1 | 3043348191 | 5572 | no | 5 | 0 | – | – | T1 | 0 / 19 |
| isl-2007-g2 | 2060565733 | 3452 | no | 5 | 0 | – | – | T4 | 0 / 19 |
| isl-2007-g3 | 2221683710 | 915 | no | 1 | 0 | – | miss | miss | 0 / 2 |
| isl-2007-g4 | 1683986384 | 1927 | no | 2 | 0 | – | miss | miss | 0 / 2 |
| isl-2007-g5 | 4277140565 | 14125 | no | 11 | 0 | – | – | T1 | 0 / 29 |
| isl-2007-g6 | 1160553335 | 1025 | no | 0 | 0 | – | – | – | 0 / 0 |
| isl-2007-g7 | 572221581 | 4555 | no | 5 | 0 | – | – | T5 | 0 / 15 |
| isl-2007-g8 | 1501441368 | 12213 | no | 19 | 0 | – | T1 | T1 | 0 / 31 |
| isl-2008-g1 | 3478652831 | 8192 | no | 19 | 0 | – | – | T2 | 0 / 19 |
| isl-2008-g2 | 1836923318 | 3575 | no | 2 | 0 | – | – | T5 | 0 / 6 |
| isl-2008-g3 | 2122569463 | 1439 | no | 0 | 0 | – | miss | miss | 0 / 0 |
| isl-2008-g4 | 1380504324 | 5455 | no | 12 | 0 | – | T1 | T1 | 0 / 17 |
| isl-2008-g6 | 787913914 | 897 | no | 0 | 0 | – | – | miss | 0 / 0 |
| isl-2008-g7 | 367253701 | 2957 | no | 4 | 0 | – | T1 | T1 | 0 / 4 |
| isl-2009-g1 | 3818846356 | 1406 | no | 1 | 0 | – | – | miss | 0 / 1 |
| isl-2009-g2 | 423719248 | 1435 | no | 1 | 0 | – | miss | miss | 0 / 1 |
| isl-2009-g3 | 1289959849 | 4145 | no | 5 | 0 | – | T1 | T4 | 0 / 9 |
| isl-2009-g4 | 2046243392 | 2971 | no | 6 | 0 | – | T1 | T1 | 0 / 10 |
| isl-2009-g5 | 2531067834 | 5105 | no | 11 | 0 | – | – | miss | 0 / 13 |
| isl-2009-g6 | 2682740078 | 5027 | no | 8 | 0 | – | T1 | T4 | 0 / 12 |
| isl-2009-g7 | 610618026 | 5038 | no | 7 | 0 | – | – | T1 | 0 / 14 |
| isl-2009-g8 | 2576222720 | 12905 | no | 6 | 0 | – | T1 | T1 | 0 / 14 |
| isl-2010-g1 | 3116907104 | 11431 | no | 11 | 0 | – | T1 | T4 | 0 / 17 |
| isl-2010-g2 | 4045077184 | 2441 | no | 3 | 0 | – | – | – | 0 / 4 |
| isl-2010-g3 | 2392265101 | 5519 | no | 1 | 0 | – | – | T4 | 0 / 5 |
| isl-2010-g4 | 234992592 | 4507 | no | 5 | 0 | – | T1 | T4 | 0 / 11 |
| isl-2010-g5 | 1517565774 | 2392 | no | 2 | 0 | – | miss | miss | 0 / 2 |
| isl-2010-g6 | 291867422 | 2075 | no | 1 | 0 | – | – | T4 | 0 / 3 |
| isl-2010-g7 | 743995636 | 5093 | no | 0 | 0 | – | – | miss | 0 / 0 |
| isl-2011-g1 | 896443297 | 2490 | no | 4 | 0 | – | – | T5 | 0 / 4 |
| isl-2011-g2 | 141590127 | 2427 | no | 4 | 0 | – | – | – | 0 / 4 |
| isl-2011-g3 | 2229357571 | 15849 | no | 24 | 0 | – | T1 | T1 | 0 / 42 |
| isl-2011-g4 | 1706310804 | 9230 | no | 16 | 0 | – | T1 | T1 | 0 / 45 |
| isl-2011-g5 | 2035983992 | 14311 | no | 11 | 0 | – | – | T1 | 0 / 31 |
| isl-2011-g6 | 4159574172 | 15032 | no | 11 | 0 | – | T3 | T5 | 0 / 37 |
| isl-2011-g7 | 1317864330 | 12444 | no | 19 | 0 | – | T4 | T4 | 0 / 32 |
| isl-2011-g8 | 3070083999 | 4207 | no | 4 | 0 | – | T1 | T1 | 0 / 4 |
| isl-2012-g1 | 3657860132 | 20538 | yes | 8 | 26 | goal, step | T1 | T1 | 0 / 57 |
| isl-2012-g2 | 931133532 | 7837 | no | 8 | 0 | – | T1 | T5 | 0 / 24 |
| isl-2012-g3 | 2634721346 | 7590 | no | 13 | 0 | – | T1 | T1 | 0 / 49 |
| isl-2012-g4 | 2552733161 | 5057 | no | 8 | 0 | – | T1 | T1 | 0 / 13 |
| isl-2012-g5 | 3413316397 | 5053 | no | 6 | 0 | – | T1 | T1 | 0 / 21 |
| isl-2012-g6 | 3528294084 | 2994 | no | 2 | 0 | – | T1 | T5 | 0 / 3 |
| isl-2012-g7 | 3393323479 | 5526 | no | 2 | 0 | – | – | miss | 0 / 2 |
| isl-2012-g8 | 2922780216 | 2963 | no | 3 | 0 | – | – | T1 | 0 / 3 |
| isl-2013-g1 | 2580855207 | 9104 | no | 6 | 0 | – | T1 | T5 | 0 / 6 |
| isl-2013-g2 | 2082527079 | 12701 | no | 8 | 0 | – | miss | T1 | 0 / 21 |
| isl-2013-g3 | 123889428 | 3586 | no | 0 | 0 | – | – | – | 0 / 0 |
| isl-2013-g4 | 3697808450 | 4330 | no | 4 | 0 | – | T1 | T1 | 0 / 4 |
| isl-2013-g5 | 2248004866 | 6248 | no | 11 | 0 | – | T1 | T1 | 0 / 17 |
| isl-2013-g6 | 3644812740 | 1483 | no | 4 | 0 | – | – | miss | 0 / 4 |
| isl-2014-g1 | 1940096709 | 4501 | no | 5 | 0 | – | T1 | T5 | 0 / 17 |
| isl-2014-g2 | 1772473780 | 4013 | no | 3 | 0 | – | – | T4 | 0 / 7 |
| isl-2014-g3 | 1905713137 | 10164 | no | 13 | 0 | – | T1 | T1 | 0 / 34 |
| isl-2014-g4 | 1371215951 | 1422 | no | 1 | 0 | – | – | T1 | 0 / 1 |
| isl-2014-g5 | 1170402162 | 1926 | no | 1 | 0 | – | miss | T5 | 0 / 1 |
| isl-2014-g6 | 3263686939 | 6033 | no | 6 | 0 | – | – | miss | 0 / 10 |
| isl-2014-g7 | 3695512764 | 6011 | no | 4 | 0 | – | miss | miss | 0 / 13 |
| isl-2015-g1 | 2936730306 | 5050 | no | 6 | 0 | – | T1 | T5 | 0 / 16 |
| isl-2015-g2 | 3555649785 | 16495 | no | 11 | 0 | – | T1 | T5 | 0 / 20 |
| isl-2015-g3 | 2853069538 | 6138 | no | 7 | 0 | – | T1 | T4 | 0 / 23 |
| isl-2015-g4 | 3223560863 | 2107 | no | 1 | 0 | – | – | miss | 0 / 1 |
| isl-2015-g5 | 244337860 | 19689 | no | 17 | 0 | – | T1 | T1 | 0 / 20 |
| isl-2015-g6 | 561564442 | 5337 | no | 6 | 0 | – | T1 | T1 | 0 / 6 |
| isl-2015-g7 | 639430729 | 17605 | no | 22 | 0 | – | – | T5 | 0 / 54 |
| isl-2015-g8 | 341347044 | 1422 | no | 2 | 0 | – | – | – | 0 / 2 |
| isl-2016-g1 | 689629240 | 15419 | no | 15 | 0 | – | T1 | T5 | 0 / 28 |
| isl-2016-g2 | 2343511791 | 7610 | no | 6 | 0 | – | T1 | T5 | 0 / 31 |
| isl-2016-g3 | 1560258808 | 954 | no | 2 | 0 | – | – | – | 0 / 2 |
| isl-2016-g4 | 4172661234 | 8602 | no | 13 | 0 | – | T5 | T1 | 0 / 41 |
| isl-2016-g5 | 3142377288 | 12743 | no | 15 | 0 | – | T1 | miss | 0 / 15 |
| isl-2016-g6 | 2638643480 | 17361 | no | 13 | 0 | – | T5 | T5 | 0 / 13 |
| isl-2016-g7 | 817224018 | 16547 | no | 20 | 0 | – | T1 | T1 | 0 / 51 |
| isl-2016-g8 | 2139461320 | 2444 | no | 1 | 0 | – | – | – | 0 / 1 |
| isl-2017-g1 | 2498030597 | 2931 | no | 5 | 0 | – | T5 | miss | 0 / 5 |
| isl-2017-g2 | 4015878372 | 2505 | no | 2 | 0 | – | T1 | T5 | 0 / 2 |
| isl-2017-g3 | 3329873937 | 6197 | no | 11 | 0 | – | – | T1 | 0 / 11 |
| isl-2017-g4 | 2231112001 | 11360 | no | 15 | 0 | – | T1 | T1 | 0 / 46 |
| isl-2017-g5 | 1760045310 | 8713 | no | 9 | 0 | – | T1 | T1 | 0 / 11 |
| isl-2017-g6 | 2456754403 | 20350 | yes | 6 | 5 | – | – | miss | 0 / 37 |
| isl-2017-g7 | 168081494 | 12416 | no | 17 | 0 | – | miss | T1 | 0 / 31 |
| isl-2018-g1 | 3603337557 | 5445 | no | 3 | 0 | – | T1 | miss | 0 / 3 |
| isl-2018-g2 | 309660563 | 6195 | no | 4 | 0 | – | T1 | miss | 0 / 23 |
| isl-2018-g3 | 1653390654 | 2276 | no | 1 | 0 | – | – | – | 0 / 3 |
| isl-2018-g4 | 780922872 | 14802 | no | 11 | 0 | – | T5, miss | T5 | 0 / 23 |
| isl-2018-g5 | 4213591486 | 9691 | no | 10 | 0 | – | T1 | miss | 0 / 24 |
| isl-2018-g6 | 2172813189 | 905 | no | 0 | 0 | – | miss | – | 0 / 0 |
| isl-2018-g7 | 1189917770 | 20837 | yes | 2 | 25 | goal, step | T1 | T1 | 0 / 50 |
| isl-2019-g1 | 2656134016 | 4339 | no | 3 | 0 | – | T1 | T5 | 0 / 3 |
| isl-2019-g2 | 3806074995 | 8307 | no | 7 | 0 | – | T1 | T5 | 0 / 9 |
| isl-2019-g3 | 3567097532 | 2992 | no | 2 | 0 | – | T1 | miss | 0 / 3 |
| isl-2019-g4 | 471122365 | 4517 | no | 2 | 0 | – | – | miss | 0 / 7 |
| isl-2019-g5 | 1769265417 | 982 | no | 0 | 0 | – | – | miss | 0 / 0 |
| isl-2019-g6 | 1739431521 | 12180 | no | 12 | 0 | – | – | miss | 0 / 45 |
| isl-2019-g7 | 11684975 | 14222 | no | 17 | 0 | – | T1 | T2 | 0 / 43 |
| isl-2019-g8 | 2534411023 | 963 | no | 0 | 0 | – | – | – | 0 / 0 |
| isl-2020-g1 | 3739392300 | 4029 | no | 2 | 0 | – | miss | miss | 0 / 5 |
| isl-2020-g2 | 3015209175 | 5014 | no | 3 | 0 | – | T5 | T3 | 0 / 5 |
| isl-2020-g3 | 3618800415 | 7735 | no | 4 | 0 | – | T1 | miss | 0 / 12 |
| isl-2020-g4 | 676140694 | 937 | no | 0 | 0 | – | – | – | 0 / 0 |
| isl-2020-g5 | 3335186481 | 10192 | no | 7 | 0 | – | – | T1 | 0 / 14 |
| isl-2020-g6 | 1498674690 | 5483 | no | 5 | 0 | – | T1 | miss | 0 / 9 |
| isl-2020-g7 | 1327745607 | 12256 | no | 10 | 0 | – | miss, miss | miss | 0 / 10 |
| isl-2020-g8 | 266267989 | 16666 | no | 17 | 0 | – | T1 | T1 | 0 / 37 |
| isl-2021-g1 | 633436295 | 5589 | no | 8 | 0 | – | T1 | T5 | 0 / 8 |
| isl-2021-g2 | 667963817 | 13042 | no | 21 | 0 | – | – | T2 | 0 / 34 |
| isl-2021-g4 | 3190551899 | 5022 | no | 3 | 0 | – | T1 | T1 | 0 / 6 |
| isl-2021-g5 | 2406968792 | 2477 | no | 1 | 0 | – | miss | miss | 0 / 1 |
| isl-2021-g6 | 3041567439 | 1974 | no | 2 | 0 | – | – | – | 0 / 9 |
| isl-2021-g7 | 142846446 | 2925 | no | 5 | 0 | – | T1 | T1 | 0 / 9 |
| isl-2021-g8 | 3076805203 | 2984 | no | 1 | 0 | – | T1 | miss | 0 / 1 |
| isl-2022-g1 | 1427613261 | 4659 | no | 6 | 0 | – | T1 | T1 | 0 / 15 |
| isl-2022-g2 | 3779534718 | 5550 | no | 5 | 0 | – | T1 | T5 | 0 / 12 |
| isl-2022-g3 | 2917102789 | 6845 | no | 5 | 0 | – | T1 | T5 | 0 / 17 |
| isl-2022-g4 | 3713592811 | 14664 | no | 11 | 0 | – | T5 | T1 | 0 / 15 |
| isl-2022-g5 | 3436950464 | 20609 | yes | 13 | 11 | goal | T1 | miss | 0 / 49 |
| isl-2022-g6 | 4020869304 | 7709 | no | 9 | 0 | – | – | T1 | 0 / 18 |
| isl-2022-g7 | 3616978707 | 12709 | no | 7 | 0 | – | T1 | miss | 0 / 10 |
| isl-2022-g8 | 3842193027 | 20485 | no | 10 | 0 | – | – | T5 | 0 / 29 |
| isl-2023-g1 | 1912189476 | 6623 | no | 8 | 0 | – | T1 | T1 | 0 / 8 |
| isl-2023-g2 | 2340293509 | 14290 | no | 7 | 0 | – | T5 | miss | 0 / 30 |
| isl-2023-g3 | 1949760604 | 6581 | no | 5 | 0 | – | T1 | T1 | 0 / 9 |
| isl-2023-g4 | 3143752910 | 5569 | no | 5 | 0 | – | T1 | T1 | 0 / 7 |
| isl-2023-g5 | 996629023 | 5074 | no | 4 | 0 | – | miss | miss | 0 / 13 |
| isl-2023-g6 | 2602041367 | 20398 | yes | 3 | 25 | – | miss | miss | 0 / 35 |
| isl-2023-g7 | 2994400349 | 20499 | yes | 8 | 20 | goal, step | T1 | T1 | 0 / 44 |
| isl-2023-g8 | 999931673 | 12730 | no | 28 | 0 | – | – | T1 | 0 / 49 |
| isl-2024-g1 | 2452535391 | 5638 | no | 5 | 0 | – | T1 | T1 | 0 / 8 |
| isl-2024-g2 | 2079167458 | 9915 | no | 13 | 0 | – | T5 | miss | 0 / 20 |
| isl-2024-g3 | 3433571102 | 11165 | no | 12 | 0 | – | T1 | T5 | 0 / 19 |
| isl-2024-g4 | 331363230 | 8080 | no | 6 | 0 | – | T5 | miss | 0 / 22 |
| isl-2024-g5 | 3212417727 | 2997 | no | 2 | 0 | – | T5 | T5 | 0 / 2 |
| isl-2024-g6 | 1730856224 | 9050 | no | 12 | 0 | – | T5 | miss | 0 / 18 |
| isl-2024-g7 | 2649967897 | 20057 | no | 20 | 0 | – | T1 | miss | 0 / 59 |
| isl-2024-g8 | 2834327040 | 11988 | no | 13 | 0 | – | – | T1 | 0 / 43 |
| isl-2025-g1 | 1867480246 | 8078 | no | 9 | 0 | – | T1 | T1 | 0 / 9 |
| isl-2025-g2 | 1003510121 | 9758 | no | 14 | 0 | – | T5 | T5 | 0 / 36 |
| isl-2025-g3 | 1510133028 | 20216 | yes | 3 | 23 | goal | T1 | miss | 0 / 42 |
| isl-2025-g4 | 2530255231 | 12187 | no | 21 | 0 | – | T1 | T5 | 0 / 25 |
| isl-2025-g5 | 673315979 | 16463 | no | 9 | 0 | – | T5 | T1 | 0 / 17 |
| isl-2025-g6 | 2356242071 | 10706 | no | 9 | 0 | – | T1 | T5 | 0 / 13 |
| isl-2025-g7 | 2722599509 | 6568 | no | 8 | 0 | – | – | miss | 0 / 11 |
| imo-2015-p3 | 281418004 | 5324 | no | 6 | 0 | – | T1 | T1 | 0 / 6 |
| imo-2015-p4 | 765778222 | 13715 | no | 11 | 0 | – | T1 | T5 | 0 / 20 |
| imo-2016-p1 | 1107236033 | 18475 | no | 18 | 0 | – | T1 | T5 | 0 / 35 |
| imo-2017-p4 | 4091101032 | 2492 | no | 2 | 0 | – | T1 | T5 | 0 / 2 |
| imo-2018-p1 | 4029125598 | 4737 | no | 3 | 0 | – | – | miss | 0 / 3 |
| imo-2018-p6 | 1031336530 | 985 | no | 0 | 0 | – | miss | – | 0 / 0 |
| imo-2019-p2 | 2007341816 | 2980 | no | 2 | 0 | – | T1 | miss | 0 / 3 |
| imo-2019-p6 | 17324533 | 16094 | no | 17 | 0 | – | T1 | T2 | 0 / 43 |
| imo-2020-p1 | 3251869015 | 1915 | no | 1 | 0 | – | T1 | miss | 0 / 1 |
| imo-2021-p3 | 1452031631 | 3498 | no | 5 | 0 | – | T1 | T1 | 0 / 9 |
| imo-2021-p4 | 2626613112 | 15929 | no | 21 | 0 | – | – | T2 | 0 / 34 |
| imo-2022-p4 | 1434437984 | 5090 | no | 6 | 0 | – | T1 | T1 | 0 / 15 |
| imo-2023-p2 | 4086766397 | 6593 | no | 5 | 0 | – | T1 | T1 | 0 / 7 |
| imo-2023-p6 | 428064012 | 11188 | no | 28 | 0 | – | – | T1 | 0 / 49 |
| imo-2024-p4 | 2222058689 | 7700 | no | 13 | 0 | – | T5 | miss | 0 / 20 |
| imo-2025-p2 | 914586922 | 10606 | no | 21 | 0 | – | T1 | T5 | 0 / 25 |
| imo-2026-p2 | 1347136444 | 1919 | no | 1 | 0 | – | miss | miss | 0 / 3 |
