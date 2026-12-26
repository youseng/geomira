# Discovery in the public browser

The [goal benchmark](discovery-final.md) and [published steps](discovery-solutions.md) let each search finish. The tables use the last version with converse rules except where an earlier version is specified. This additional check times **What is special?** through the public interface. The app requests a stop at 20 seconds. A checked relation may still need ranking when that happens.

## Method

For [current builds](../adr/0272-discovery-beta.md), turn on **More actions (⋯) → Discovery (beta)** before timing. The recorded searches predate the switch.

Use the public hosted build under `/geomira/` from the [release change](../adr/0111-public-discovery.md) with the [interruption handling](../adr/0234-interrupted-ranking.md). Open a fresh Playwright Chromium page for each drawing, select the bundled example through **Contest Problems**, switch to **Objects** and click **What is special?** once. Keep the saved claim list intact. The app chooses its own seed. The search receives no extra references. The timings run from the click request to the caps appearing. They include interaction and delivery, exclude opening the app and are specific to this machine.

Observe the worker messages and the displayed list. Require no warm-up, one `find`, no `testClaim` or `branchFix`, no page errors and no fallback. Check the count of unfolded tier 1 and tier 2 cards against the returned findings. When a ranking comparison stops, check that the unfinished cards are collapsed, then open and close the group by keyboard and verify its member count.

After the search, match the returned keys and expressions using the [frozen criteria](discovery-metrics.md), including equality links and groups. Independently evaluate every returned statement here and on 50 fresh placements. Apply the additional [interval check](discovery-solution-protocol.md) on those drawings. The audit does not contribute to browser time.

## Retrieval

Hits include folded findings. The incomplete column is the subset behind **Ranking incomplete**. The hidden count is separate and gets no credit. A dash means there was no eligible goal or reference. Each example has at most one prespecified solution step.

### Saved goals

<!-- prettier-ignore -->
| Set | Hits / eligible | In standard fold | Hidden | Incomplete |
| --- | --- | --- | --- | --- |
| Shortlist 2006–2015 | 33 / 41 | 1 | 0 | 0 |
| Shortlist 2016–2025 | 38 / 60 | 0 | 13 | 0 |
| IMO | 11 / 14 | 0 | 1 | 0 |
| Hold-out | 49 / 74 | 0 | 14 | 0 |
| All | 82 / 115 | 1 | 14 | 0 |

### Steps from published solutions

<!-- prettier-ignore -->
| Set | Hits / eligible | In standard fold | Hidden | Incomplete |
| --- | --- | --- | --- | --- |
| Shortlist 2006–2015 | 45 / 71 | 14 | 11 | 0 |
| Shortlist 2016–2025 | 30 / 69 | 2 | 12 | 0 |
| IMO | 10 / 16 | 2 | 1 | 0 |
| Hold-out | 40 / 85 | 4 | 13 | 0 |
| All | 85 / 156 | 18 | 24 | 0 |

## Browser timing and evidence

<!-- prettier-ignore -->
| Set | Drawings | Stopped | Empty lists | Median s | p90 s | Max s | Errors / links |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Shortlist 2006–2015 | 76 | 0 | 7 | 2.96 | 8.57 | 14.46 | 0 / 987 |
| Shortlist 2016–2025 | 76 | 1 | 4 | 4.22 | 9.6 | 20.35 | 0 / 1374 |
| IMO | 17 | 0 | 1 | 3.12 | 9.09 | 9.72 | 0 / 267 |
| Hold-out | 93 | 1 | 5 | 3.98 | 9.11 | 20.35 | 0 / 1641 |
| All | 169 | 1 | 12 | 3.41 | 9.09 | 20.35 | 0 / 2628 |

Of 134,028 additional interval evaluations, 134,000 were compatible, 0 conflicted, 28 were unavailable and 0 were undefined. An unavailable calculation supplies no interval evidence.

An earlier run during concurrent validation reached the time limit on 49 of 169 drawings. On two development examples at 390 × 664 the stop left eight and six unfinished comparisons respectively. Both groups opened by keyboard. All 23 statements in those two runs passed the independent audit.

## Immediate consequences in the browser

Apply the [syntactic checks](discovery-explanations.md#direct-restatements) to the statements actually returned by the worker. Count individual links once, in the order received, including every link of each equality class. The first five rows below are disjoint. The last row covers the construction and consequence lists available for inspection. A zero in the first five rows rules out that direct pattern only. The [reader study](discovery-readings/README.md) covers other forms of repetition.

<!-- prettier-ignore -->
| Place | Links | Equal halves | Midpoint on line | Radii | On one circle | Known supplements |
| --- | --- | --- | --- | --- | --- | --- |
| Open, tiers 1 and 2 | 2031 | 0 | 0 | 0 | 0 | 0 |
| Placement fold | 74 | 0 | 0 | 0 | 0 | 0 |
| Ranking incomplete | 0 | 0 | 0 | 0 | 0 | 0 |
| Identifications | 351 | 0 | 0 | 0 | 0 | 0 |
| Standard groups | 172 | 0 | 0 | 0 | 0 | 0 |
| Hidden | 197421 | 56 | 56 | 261 | 524 | 1853 |

## Repeat runs and machine load

The following searches used fresh application seeds. Other computations can affect whether a search finishes. The first run used the public switch with nested timers in the worker and the [original progress counter](../adr/0253-interrupted-confirmations.md) alongside other validation jobs. The second run used the corrected counter and the [message scheduler](../adr/0254-worker-slice-scheduling.md) in the public candidate. The third added [Reim’s theorem](../adr/0257-reim.md). The fourth also recognizes direct [angle converses](../adr/0259-angle-converses.md) and the subsequent changes through ADR-0267. Seeds and processor load also varied, so we cannot attribute the difference to a single cause.

<!-- prettier-ignore -->
| Run | Reached limit | Median s | Goals | Steps | Partial cards | Failed / checked | Immediate repeats |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Original scheduler | 27 | 8.06 | 83 / 115 | 74 / 156 | 498 | 0 / 2852 | 0 |
| Message scheduler | 7 | 5.59 | 82 / 115 | 74 / 156 | 135 | 0 / 2798 | 0 |
| With Reim’s theorem | 5 | 4.6 | 82 / 115 | 76 / 156 | 62 | 0 / 2825 | 0 |
| With converse rules | 1 | 3.41 | 82 / 115 | 85 / 156 | 0 | 0 / 2628 | 0 |

One drawing reached the limit in both the first and last runs. In the last run, all 4,169 local-test progress events had the current test number within the announced total. The [focused tests](../../packages/discovery/test/confirmation-progress.test.ts) also interrupt a check directly and verify the counters after group retries.

## Twenty or thirty seconds

For the 17 slowest contest drawings we compared both limits twice, pairing the seed and drawing within each trial. The longer limit let three more searches finish. It changed neither the status of any eligible saved goal nor that of any selected step. The 2,820 statements in the replays all passed the independent checks, including repeats between trials. The timings measure the worker. The browser table above starts at the click.

<!-- prettier-ignore -->
| Trials | Limit | Finished | Listed units | Awaiting ranking | Saved goals | Solution steps | Errors / links |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Both rounds | 20 s | 31 / 34 | 882 | 0 | 22 / 24 | 20 / 34 | 0 / 1410 |
| Both rounds | 30 s | 34 / 34 | 882 | 0 | 22 / 24 | 20 / 34 | 0 / 1410 |

### The drawing that stopped

The default is **20 seconds**. The browser returned 168 of 169 searches in less than 20 seconds. We replayed the stopped drawing with both limits and the same seed in each pair. The first round used the recorded seed. The second used 12035 throughout and reversed the order of the two limits. The jobs used the release worker on a shared machine. These are selected slow cases, so their finish rates do not estimate the rate across drawings.

<!-- prettier-ignore -->
| Round | Limit | Finished | Completed checks | Awaiting ranking | Saved goals | Solution steps | Errors / links |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 20 s | 0 / 1 | 60 | 0 | – | 0 / 1 | 0 / 60 |
| 1 | 30 s | 1 / 1 | 60 | 0 | – | 0 / 1 | 0 / 60 |
| 2 | 20 s | 0 / 1 | 60 | 0 | – | 0 / 1 | 0 / 60 |
| 2 | 30 s | 1 / 1 | 60 | 0 | – | 0 / 1 | 0 / 60 |
| Combined | 20 s | 0 / 2 | 120 | 0 | – | 0 / 2 | 0 / 120 |
| Combined | 30 s | 2 / 2 | 120 | 0 | – | 0 / 2 | 0 / 120 |

The results below use the [same scoring rules](discovery-metrics.md). T1 to T4 count toward retrieval, including incomplete results in a fold. A dash means no eligible target. A change reads from 20 to 30 seconds. A stop can arrive after the last candidate check while the worker orders the results.

<!-- prettier-ignore -->
| Round | Drawing | 20 s | 30 s | Awaiting ranking at 20 / 30 | Goal | Step |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | isl-2017-g6 | 20.26 stop | 27.21 done | 0 / 0 | – | miss |
| 2 | isl-2017-g6 | 20.03 stop | 25.56 done | 0 / 0 | – | miss |

### Other slow runs

We took the 17 longest searches from the 169-drawing trial, breaking ties by drawing order. Of these, 16 finished without a stop. Those are the additional cases below. We used the same two seed choices, the same alternating order of the two limits and the same separate check for every returned link. The fastest search in the original set of 17 took 9.09 seconds. These replays are a sensitivity check on slow drawings. They do not change the scores above.

<!-- prettier-ignore -->
| Round | Limit | Finished | Completed checks | Awaiting ranking | Saved goals | Solution steps | Errors / links |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 20 s | 15 / 16 | 960 | 0 | 11 / 12 | 10 / 16 | 0 / 645 |
| 1 | 30 s | 16 / 16 | 960 | 0 | 11 / 12 | 10 / 16 | 0 / 645 |
| 2 | 20 s | 16 / 16 | 960 | 0 | 11 / 12 | 10 / 16 | 0 / 645 |
| 2 | 30 s | 16 / 16 | 960 | 0 | 11 / 12 | 10 / 16 | 0 / 645 |
| Other slow cases | 20 s | 31 / 32 | 1920 | 0 | 22 / 24 | 20 / 32 | 0 / 1290 |
| Other slow cases | 30 s | 32 / 32 | 1920 | 0 | 22 / 24 | 20 / 32 | 0 / 1290 |

The results below use the [same scoring rules](discovery-metrics.md). T1 to T4 count toward retrieval, including incomplete results in a fold. A dash means no eligible target. A change reads from 20 to 30 seconds. A stop can arrive after the last candidate check while the worker orders the results.

<!-- prettier-ignore -->
| Round | Drawing | 20 s | 30 s | Awaiting ranking at 20 / 30 | Goal | Step |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | isl-2006-g5 | 8.98 done | 9.19 done | 0 / 0 | – | T1 |
| 1 | isl-2006-g7 | 10.49 done | 11.19 done | 0 / 0 | – | hidden |
| 1 | isl-2011-g3 | 9.59 done | 10.04 done | 0 / 0 | T1 | T1 |
| 1 | isl-2012-g1 | 14.32 done | 14.64 done | 0 / 0 | T3 | T1 |
| 1 | isl-2015-g5 | 12.45 done | 11.73 done | 0 / 0 | T1 | T1 |
| 1 | isl-2015-g7 | 10.89 done | 10.98 done | 0 / 0 | – | hidden |
| 1 | isl-2016-g1 | 9.62 done | 11.55 done | 0 / 0 | T1 | T2 |
| 1 | isl-2022-g5 | 15.34 done | 16.21 done | 0 / 0 | T1 | miss |
| 1 | isl-2022-g8 | 10.45 done | 11.61 done | 0 / 0 | – | T2 |
| 1 | isl-2023-g6 | 20.86 stop | 20.31 done | 0 / 0 | miss | miss |
| 1 | isl-2023-g7 | 17.50 done | 17.66 done | 0 / 0 | T1 | T1 |
| 1 | isl-2024-g7 | 12.12 done | 11.55 done | 0 / 0 | T1 | miss |
| 1 | isl-2025-g3 | 16.03 done | 15.36 done | 0 / 0 | T2 | miss |
| 1 | isl-2025-g4 | 8.90 done | 8.39 done | 0 / 0 | T1 | T2 |
| 1 | imo-2016-p1 | 10.57 done | 11.29 done | 0 / 0 | T1 | T2 |
| 1 | imo-2025-p2 | 8.20 done | 8.64 done | 0 / 0 | T1 | T2 |
| 2 | isl-2006-g5 | 9.57 done | 8.51 done | 0 / 0 | – | T1 |
| 2 | isl-2006-g7 | 10.10 done | 10.01 done | 0 / 0 | – | hidden |
| 2 | isl-2011-g3 | 11.37 done | 10.27 done | 0 / 0 | T1 | T1 |
| 2 | isl-2012-g1 | 15.66 done | 15.51 done | 0 / 0 | T3 | T1 |
| 2 | isl-2015-g5 | 11.51 done | 11.63 done | 0 / 0 | T1 | T1 |
| 2 | isl-2015-g7 | 9.89 done | 10.60 done | 0 / 0 | – | hidden |
| 2 | isl-2016-g1 | 9.72 done | 9.53 done | 0 / 0 | T1 | T2 |
| 2 | isl-2022-g5 | 14.41 done | 14.54 done | 0 / 0 | T1 | miss |
| 2 | isl-2022-g8 | 11.90 done | 11.26 done | 0 / 0 | – | T2 |
| 2 | isl-2023-g6 | 18.59 done | 20.14 done | 0 / 0 | miss | miss |
| 2 | isl-2023-g7 | 16.77 done | 19.85 done | 0 / 0 | T1 | T1 |
| 2 | isl-2024-g7 | 12.12 done | 11.52 done | 0 / 0 | T1 | miss |
| 2 | isl-2025-g3 | 15.47 done | 15.26 done | 0 / 0 | T2 | miss |
| 2 | isl-2025-g4 | 8.45 done | 8.43 done | 0 / 0 | T1 | T2 |
| 2 | imo-2016-p1 | 10.42 done | 10.97 done | 0 / 0 | T1 | T2 |
| 2 | imo-2025-p2 | 8.93 done | 8.97 done | 0 / 0 | T1 | T2 |

[Previous runs](https://github.com/youseng/geomira/blob/1a6283847e90e3e8c06f1c4aa216ef39f1e59973/docs/benchmarks/discovery-browser.md#twenty-or-thirty-seconds) used the same procedure before the latest changes to the finder.

## Other bundled examples

The same hosted check covered the eight built-in examples outside the two contest sets. Seven searches returned in under seven seconds. On the [nine-point circle](../../examples/nine-point-circle.geo), the worker returned the nine-point relation in tier 4 even though the search ran out of time. The independent checks found no failures across 47 links. These examples contribute to none of the contest totals.

<!-- prettier-ignore -->
| Drawing | Seed | Seconds | Stopped | Awaiting ranking | Errors / links |
| --- | --- | --- | --- | --- | --- |
| euler-line | 3176054485 | 0.90 | no | 0 | 0 / 3 |
| feuerbach | 885632207 | 2.43 | no | 0 | 0 / 9 |
| incenter-excenter | 1495212122 | 2.52 | no | 0 | 0 / 4 |
| miquel | 3091728723 | 1.95 | no | 0 | 0 / 2 |
| nine-point-circle | 3426052333 | 20.29 | yes | 9 | 0 / 22 |
| radical-axes | 3716441710 | 0.97 | no | 0 | 0 / 1 |
| reflection-layer | 3974845552 | 6.52 | no | 0 | 0 / 2 |
| simson | 235183755 | 2.59 | no | 0 | 0 / 4 |

### How long the nine-point example takes

The built-in drawing is a slow case. We replayed it twice, using the recorded seed and then the benchmark seed. In each round the 20 and 30 second runs received a stop request. All four showed **Nine-point circle**, including the nine points. For comparison we allowed a third run per seed up to 90 seconds. Both finished in about 35 seconds. The extra time can change the order, group consequences and finish checking candidates. These timings depend on the machine and concurrent work.

<!-- prettier-ignore -->
| Seed | Limit s | Elapsed s | Stopped | Checks | Awaiting ranking | Nine-point circle | Errors / links |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 3426052333 | 20 | 20.13 | yes | 34 | 9 | yes | 0 / 22 |
| 3426052333 | 30 | 30.23 | yes | 34 | 9 | yes | 0 / 22 |
| 3426052333 | 90 | 34.70 | no | 60 | 0 | yes | 0 / 12 |
| 12035 | 20 | 20.14 | yes | 34 | 9 | yes | 0 / 22 |
| 12035 | 30 | 30.84 | yes | 60 | 0 | yes | 0 / 12 |
| 12035 | 90 | 35.59 | no | 60 | 0 | yes | 0 / 12 |

## Special positions on a phone-sized screen

Repeat the public Chromium check with **Special positions** at 390 × 664 using touch emulation. These are desktop browser timings at that viewport. This run includes the saved claims, the original assumptions and a fresh seed for each drawing. Require an idle start, one `hunt`, no fallback, no other discovery job, no retired command and no page errors. Time the search until the result appears. Require the count of shortlisted candidates, the count of confirmed positions, the stop notice, the empty state and each evidence label to agree with the worker response.

For every position, focus **View**, press Enter and check the preview number and focus on **Close view**. Press Escape, require focus back on the same button and compare the text after the previews with the original drawing. For every proposed edit run [the same independent checks](../../scripts/discovery-review/positions.ts) on the recorded input and result as in the [fixed-seed run](discovery-positions.md). The statement must be false before the move, then true after printing and reopening the proposed drawing with its evidence intact. Preserve the assumptions and check object availability.

The shortlist can contain untried candidates. A search can suggest several positions, each with several statements. Times exclude the preview and reopening checks.

<!-- prettier-ignore -->
| Set | Drawings | Stopped | Shortlisted | With moves | Previews | Statements | Errors | Median s | p90 s | Max s |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Shortlist 2006–2015 | 76 | 0 | 1824 | 46 | 161 | 439 | 0 | 2.44 | 4.98 | 13.1 |
| Shortlist 2016–2025 | 76 | 0 | 1780 | 44 | 152 | 436 | 0 | 2.93 | 5.43 | 7.5 |
| IMO | 17 | 0 | 398 | 9 | 22 | 69 | 0 | 2.43 | 6.1 | 6.97 |
| All drawings | 169 | 0 | 4002 | 99 | 335 | 944 | 0 | 2.45 | 5.46 | 13.1 |

<details>
<summary>Special positions by drawing and seed</summary>

<!-- prettier-ignore -->
| Drawing | Seed | ms | Stopped | Shortlisted | Previews | Statements | Errors |
| --- | --- | --- | --- | --- | --- | --- | --- |
| isl-2006-g1 | 2366330299 | 7095 | no | 24 | 0 | 0 | 0 |
| isl-2006-g10 | 2611032812 | 1028 | no | 24 | 12 | 12 | 0 |
| isl-2006-g2 | 3023791362 | 7592 | no | 24 | 1 | 1 | 0 |
| isl-2006-g3 | 384003821 | 1428 | no | 24 | 5 | 14 | 0 |
| isl-2006-g4 | 661192750 | 2005 | no | 24 | 0 | 0 | 0 |
| isl-2006-g5 | 301728815 | 1484 | no | 24 | 0 | 0 | 0 |
| isl-2006-g6 | 2492967920 | 2474 | no | 24 | 0 | 0 | 0 |
| isl-2006-g7 | 815128421 | 2453 | no | 24 | 2 | 4 | 0 |
| isl-2006-g8 | 1359492998 | 1423 | no | 24 | 12 | 23 | 0 |
| isl-2006-g9 | 1299624100 | 1458 | no | 24 | 0 | 0 | 0 |
| isl-2007-g1 | 2911860785 | 959 | no | 24 | 0 | 0 | 0 |
| isl-2007-g2 | 1690842454 | 2434 | no | 24 | 0 | 0 | 0 |
| isl-2007-g3 | 4196268703 | 1923 | no | 24 | 3 | 3 | 0 |
| isl-2007-g4 | 1064414590 | 2436 | no | 24 | 1 | 1 | 0 |
| isl-2007-g5 | 2969837587 | 4984 | no | 24 | 0 | 0 | 0 |
| isl-2007-g6 | 3891465977 | 399 | no | 24 | 0 | 0 | 0 |
| isl-2007-g7 | 19891218 | 2009 | no | 24 | 2 | 10 | 0 |
| isl-2007-g8 | 3874519665 | 3413 | no | 24 | 2 | 16 | 0 |
| isl-2008-g1 | 155040958 | 2066 | no | 24 | 1 | 14 | 0 |
| isl-2008-g2 | 1599247575 | 3439 | no | 24 | 2 | 4 | 0 |
| isl-2008-g3 | 1459774548 | 13095 | no | 24 | 0 | 0 | 0 |
| isl-2008-g4 | 2187985675 | 2446 | no | 24 | 2 | 4 | 0 |
| isl-2008-g6 | 1725340063 | 1418 | no | 24 | 7 | 10 | 0 |
| isl-2008-g7 | 3004439240 | 2961 | no | 24 | 1 | 1 | 0 |
| isl-2009-g1 | 3472329132 | 1415 | no | 24 | 0 | 0 | 0 |
| isl-2009-g2 | 1888071521 | 1438 | no | 24 | 2 | 6 | 0 |
| isl-2009-g3 | 2650205076 | 2397 | no | 24 | 2 | 3 | 0 |
| isl-2009-g4 | 3069367929 | 2426 | no | 24 | 7 | 21 | 0 |
| isl-2009-g5 | 2326186395 | 895 | no | 24 | 11 | 22 | 0 |
| isl-2009-g6 | 1666021214 | 1946 | no | 24 | 0 | 0 | 0 |
| isl-2009-g7 | 1189221016 | 888 | no | 24 | 1 | 2 | 0 |
| isl-2009-g8 | 646100233 | 944 | no | 24 | 0 | 0 | 0 |
| isl-2010-g1 | 3527160202 | 2464 | no | 24 | 2 | 24 | 0 |
| isl-2010-g2 | 4237041277 | 2950 | no | 24 | 7 | 12 | 0 |
| isl-2010-g3 | 1788428842 | 2989 | no | 24 | 6 | 12 | 0 |
| isl-2010-g4 | 1507973929 | 2444 | no | 24 | 0 | 0 | 0 |
| isl-2010-g5 | 3258035418 | 2968 | no | 24 | 1 | 1 | 0 |
| isl-2010-g6 | 261758394 | 906 | no | 24 | 0 | 0 | 0 |
| isl-2010-g7 | 1604090149 | 5596 | no | 24 | 1 | 2 | 0 |
| isl-2011-g1 | 3409917988 | 1969 | no | 24 | 1 | 4 | 0 |
| isl-2011-g2 | 4282567812 | 1432 | no | 24 | 2 | 18 | 0 |
| isl-2011-g3 | 964490646 | 3486 | no | 24 | 2 | 4 | 0 |
| isl-2011-g4 | 638224663 | 1395 | no | 24 | 2 | 18 | 0 |
| isl-2011-g5 | 2151504986 | 3462 | no | 24 | 2 | 4 | 0 |
| isl-2011-g6 | 3713169714 | 907 | no | 24 | 0 | 0 | 0 |
| isl-2011-g7 | 3394893008 | 2958 | no | 24 | 0 | 0 | 0 |
| isl-2011-g8 | 3041119015 | 2958 | no | 24 | 3 | 3 | 0 |
| isl-2012-g1 | 4188677220 | 3465 | no | 24 | 1 | 2 | 0 |
| isl-2012-g2 | 742881629 | 2000 | no | 24 | 12 | 46 | 0 |
| isl-2012-g3 | 607276489 | 2452 | no | 24 | 5 | 12 | 0 |
| isl-2012-g4 | 658963189 | 2530 | no | 24 | 0 | 0 | 0 |
| isl-2012-g5 | 1965323403 | 2447 | no | 24 | 0 | 0 | 0 |
| isl-2012-g6 | 3833009271 | 2985 | no | 24 | 0 | 0 | 0 |
| isl-2012-g7 | 718048563 | 1899 | no | 24 | 0 | 0 | 0 |
| isl-2012-g8 | 3307392603 | 1947 | no | 24 | 5 | 7 | 0 |
| isl-2013-g1 | 1551279460 | 1959 | no | 24 | 3 | 16 | 0 |
| isl-2013-g2 | 1722972269 | 3136 | no | 24 | 0 | 0 | 0 |
| isl-2013-g3 | 241516779 | 2405 | no | 24 | 2 | 4 | 0 |
| isl-2013-g4 | 2729177206 | 9206 | no | 24 | 3 | 5 | 0 |
| isl-2013-g5 | 3715239285 | 3001 | no | 24 | 1 | 6 | 0 |
| isl-2013-g6 | 3541502895 | 888 | no | 24 | 1 | 1 | 0 |
| isl-2014-g1 | 442839951 | 6617 | no | 24 | 3 | 22 | 0 |
| isl-2014-g2 | 831017398 | 2924 | no | 24 | 3 | 5 | 0 |
| isl-2014-g3 | 3130807784 | 3521 | no | 24 | 0 | 0 | 0 |
| isl-2014-g4 | 2634966733 | 899 | no | 24 | 0 | 0 | 0 |
| isl-2014-g5 | 2814010066 | 3978 | no | 24 | 0 | 0 | 0 |
| isl-2014-g6 | 3481690605 | 4990 | no | 24 | 1 | 3 | 0 |
| isl-2014-g7 | 205122181 | 3486 | no | 24 | 0 | 0 | 0 |
| isl-2015-g1 | 1525505277 | 2460 | no | 24 | 1 | 5 | 0 |
| isl-2015-g2 | 2141121754 | 3501 | no | 24 | 0 | 0 | 0 |
| isl-2015-g3 | 4214312160 | 1998 | no | 24 | 0 | 0 | 0 |
| isl-2015-g4 | 3652984165 | 1436 | no | 24 | 7 | 15 | 0 |
| isl-2015-g5 | 2579995429 | 3498 | no | 24 | 0 | 0 | 0 |
| isl-2015-g6 | 2972697635 | 2413 | no | 24 | 0 | 0 | 0 |
| isl-2015-g7 | 692994412 | 4980 | no | 24 | 2 | 2 | 0 |
| isl-2015-g8 | 2894689308 | 1462 | no | 24 | 6 | 15 | 0 |
| isl-2016-g1 | 1659427549 | 1434 | no | 24 | 0 | 0 | 0 |
| isl-2016-g2 | 851903742 | 2462 | no | 24 | 3 | 15 | 0 |
| isl-2016-g3 | 1160153611 | 908 | no | 24 | 8 | 10 | 0 |
| isl-2016-g4 | 4203833463 | 922 | no | 24 | 0 | 0 | 0 |
| isl-2016-g5 | 1001409167 | 2924 | no | 24 | 0 | 0 | 0 |
| isl-2016-g6 | 2972838374 | 4978 | no | 24 | 0 | 0 | 0 |
| isl-2016-g7 | 3768731146 | 4518 | no | 24 | 0 | 0 | 0 |
| isl-2016-g8 | 3424389977 | 2967 | no | 24 | 1 | 2 | 0 |
| isl-2017-g1 | 2347923054 | 2422 | no | 24 | 0 | 0 | 0 |
| isl-2017-g2 | 3716498864 | 1950 | no | 24 | 4 | 8 | 0 |
| isl-2017-g3 | 3558544835 | 1404 | no | 24 | 5 | 19 | 0 |
| isl-2017-g4 | 3694334117 | 1921 | no | 24 | 1 | 2 | 0 |
| isl-2017-g5 | 1911015434 | 3478 | no | 24 | 0 | 0 | 0 |
| isl-2017-g6 | 366279230 | 5971 | no | 24 | 1 | 1 | 0 |
| isl-2017-g7 | 940419011 | 5003 | no | 24 | 0 | 0 | 0 |
| isl-2018-g1 | 3755078534 | 1928 | no | 24 | 3 | 5 | 0 |
| isl-2018-g2 | 2818680268 | 917 | no | 24 | 0 | 0 | 0 |
| isl-2018-g3 | 1355310281 | 924 | no | 24 | 2 | 2 | 0 |
| isl-2018-g4 | 3055030485 | 3033 | no | 24 | 6 | 17 | 0 |
| isl-2018-g5 | 728266500 | 2462 | no | 24 | 0 | 0 | 0 |
| isl-2018-g6 | 2821583242 | 903 | no | 14 | 0 | 0 | 0 |
| isl-2018-g7 | 1793645111 | 3508 | no | 24 | 0 | 0 | 0 |
| isl-2019-g1 | 2264801651 | 1976 | no | 24 | 0 | 0 | 0 |
| isl-2019-g2 | 4215765318 | 2424 | no | 24 | 4 | 17 | 0 |
| isl-2019-g3 | 531718724 | 7028 | no | 24 | 0 | 0 | 0 |
| isl-2019-g4 | 3090589381 | 1392 | no | 24 | 5 | 20 | 0 |
| isl-2019-g5 | 1300807702 | 2444 | no | 24 | 0 | 0 | 0 |
| isl-2019-g6 | 1832048412 | 2475 | no | 24 | 0 | 0 | 0 |
| isl-2019-g7 | 38384586 | 3436 | no | 24 | 2 | 6 | 0 |
| isl-2019-g8 | 2904487635 | 902 | no | 24 | 10 | 18 | 0 |
| isl-2020-g1 | 1374081071 | 1944 | no | 24 | 2 | 12 | 0 |
| isl-2020-g2 | 3724872522 | 7482 | no | 24 | 3 | 8 | 0 |
| isl-2020-g3 | 1152116292 | 7014 | no | 24 | 1 | 2 | 0 |
| isl-2020-g4 | 1526852593 | 958 | no | 24 | 5 | 10 | 0 |
| isl-2020-g5 | 2836056087 | 901 | no | 5 | 0 | 0 | 0 |
| isl-2020-g6 | 2568569934 | 1913 | no | 24 | 0 | 0 | 0 |
| isl-2020-g7 | 2645593070 | 4173 | no | 24 | 0 | 0 | 0 |
| isl-2020-g8 | 799305856 | 4690 | no | 24 | 0 | 0 | 0 |
| isl-2021-g1 | 2458435974 | 909 | no | 24 | 0 | 0 | 0 |
| isl-2021-g2 | 3945621718 | 3609 | no | 24 | 0 | 0 | 0 |
| isl-2021-g4 | 2777925566 | 2452 | no | 24 | 9 | 33 | 0 |
| isl-2021-g5 | 3258627848 | 4436 | no | 24 | 0 | 0 | 0 |
| isl-2021-g6 | 1085190102 | 379 | no | 24 | 0 | 0 | 0 |
| isl-2021-g7 | 3503594174 | 6510 | no | 24 | 1 | 2 | 0 |
| isl-2021-g8 | 2497347548 | 3580 | no | 24 | 1 | 1 | 0 |
| isl-2022-g1 | 2851227993 | 4536 | no | 24 | 0 | 0 | 0 |
| isl-2022-g2 | 4065142042 | 2003 | no | 24 | 2 | 8 | 0 |
| isl-2022-g3 | 2632651096 | 3077 | no | 24 | 7 | 15 | 0 |
| isl-2022-g4 | 1603634395 | 2931 | no | 24 | 2 | 8 | 0 |
| isl-2022-g5 | 3686096612 | 3410 | no | 24 | 2 | 2 | 0 |
| isl-2022-g6 | 1640383742 | 1994 | no | 24 | 1 | 3 | 0 |
| isl-2022-g7 | 2897581089 | 3505 | no | 24 | 2 | 10 | 0 |
| isl-2022-g8 | 1380908228 | 4572 | no | 16 | 4 | 6 | 0 |
| isl-2023-g1 | 2081565841 | 1419 | no | 24 | 2 | 3 | 0 |
| isl-2023-g2 | 3381555005 | 2412 | no | 24 | 2 | 4 | 0 |
| isl-2023-g3 | 3383831924 | 4456 | no | 24 | 12 | 33 | 0 |
| isl-2023-g4 | 1411468727 | 3002 | no | 24 | 2 | 11 | 0 |
| isl-2023-g5 | 2154267206 | 2443 | no | 24 | 5 | 22 | 0 |
| isl-2023-g6 | 184872950 | 5827 | no | 24 | 0 | 0 | 0 |
| isl-2023-g7 | 54237911 | 2927 | no | 24 | 3 | 15 | 0 |
| isl-2023-g8 | 399797847 | 936 | no | 24 | 0 | 0 | 0 |
| isl-2024-g1 | 104352507 | 2452 | no | 24 | 12 | 41 | 0 |
| isl-2024-g2 | 513769413 | 2938 | no | 24 | 2 | 8 | 0 |
| isl-2024-g3 | 2359605693 | 7500 | no | 24 | 1 | 5 | 0 |
| isl-2024-g4 | 3660576009 | 2952 | no | 24 | 0 | 0 | 0 |
| isl-2024-g5 | 1854941156 | 2943 | no | 24 | 1 | 2 | 0 |
| isl-2024-g6 | 2383575789 | 3508 | no | 24 | 1 | 2 | 0 |
| isl-2024-g7 | 1925289298 | 4979 | no | 24 | 0 | 0 | 0 |
| isl-2024-g8 | 3133678055 | 2951 | no | 24 | 2 | 3 | 0 |
| isl-2025-g1 | 3760949176 | 3168 | no | 24 | 0 | 0 | 0 |
| isl-2025-g2 | 3809086093 | 2404 | no | 24 | 3 | 8 | 0 |
| isl-2025-g3 | 438488931 | 4108 | no | 24 | 0 | 0 | 0 |
| isl-2025-g4 | 3565945291 | 1900 | no | 24 | 5 | 12 | 0 |
| isl-2025-g5 | 3042722353 | 5433 | no | 24 | 0 | 0 | 0 |
| isl-2025-g6 | 2582778842 | 2397 | no | 24 | 1 | 4 | 0 |
| isl-2025-g7 | 1771449683 | 2413 | no | 17 | 1 | 1 | 0 |
| imo-2015-p3 | 889467485 | 1910 | no | 24 | 0 | 0 | 0 |
| imo-2015-p4 | 842430536 | 2484 | no | 24 | 0 | 0 | 0 |
| imo-2016-p1 | 1720571509 | 1415 | no | 24 | 0 | 0 | 0 |
| imo-2017-p4 | 929708446 | 1890 | no | 24 | 4 | 8 | 0 |
| imo-2018-p1 | 746063213 | 1881 | no | 24 | 1 | 8 | 0 |
| imo-2018-p6 | 303495449 | 974 | no | 14 | 0 | 0 | 0 |
| imo-2019-p2 | 2523600612 | 6969 | no | 24 | 0 | 0 | 0 |
| imo-2019-p6 | 1668266531 | 2390 | no | 24 | 2 | 6 | 0 |
| imo-2020-p1 | 1046384125 | 6097 | no | 24 | 3 | 11 | 0 |
| imo-2021-p3 | 3273199464 | 5457 | no | 24 | 1 | 2 | 0 |
| imo-2021-p4 | 3043097086 | 4014 | no | 24 | 0 | 0 | 0 |
| imo-2022-p4 | 1045789978 | 4705 | no | 24 | 0 | 0 | 0 |
| imo-2023-p2 | 2634833797 | 2950 | no | 24 | 2 | 11 | 0 |
| imo-2023-p6 | 1480666767 | 880 | no | 24 | 0 | 0 | 0 |
| imo-2024-p4 | 4209224930 | 2401 | no | 24 | 2 | 8 | 0 |
| imo-2025-p2 | 2522980749 | 2433 | no | 24 | 5 | 12 | 0 |
| imo-2026-p2 | 1739804084 | 5471 | no | 24 | 2 | 3 | 0 |

</details>

## Per drawing

T1–T4 give the tier in the worker result. T5 denotes a hidden match. Partial gives the count of relations awaiting a comparison, including any matched goal or step named in the next column. The card count includes collapsed groups.

<!-- prettier-ignore -->
| Drawing | Seed | ms | Stopped | Cards | Partial | Incomplete matches | Goals | Step | Errors / links |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| isl-2006-g1 | 1428787444 | 883 | no | 1 | 0 | – | – | T1 | 0 / 1 |
| isl-2006-g10 | 3804871548 | 902 | no | 0 | 0 | – | – | miss | 0 / 0 |
| isl-2006-g2 | 1871879404 | 1415 | no | 2 | 0 | – | T1 | T1 | 0 / 2 |
| isl-2006-g3 | 3703213886 | 1877 | no | 5 | 0 | – | T1 | T1 | 0 / 6 |
| isl-2006-g4 | 3886394131 | 2013 | no | 2 | 0 | – | T1 | T5 | 0 / 5 |
| isl-2006-g5 | 2984681620 | 9131 | no | 23 | 0 | – | – | T1 | 0 / 48 |
| isl-2006-g6 | 3857120426 | 3105 | no | 8 | 0 | – | – | T2 | 0 / 8 |
| isl-2006-g7 | 832710106 | 9624 | no | 25 | 0 | – | – | T5 | 0 / 47 |
| isl-2006-g8 | 3513269285 | 1397 | no | 1 | 0 | – | – | T4 | 0 / 2 |
| isl-2006-g9 | 2561229926 | 7703 | no | 5 | 0 | – | – | T4 | 0 / 28 |
| isl-2007-g1 | 2912957793 | 3557 | no | 5 | 0 | – | – | T1 | 0 / 19 |
| isl-2007-g2 | 2206509126 | 2948 | no | 5 | 0 | – | – | T4 | 0 / 19 |
| isl-2007-g3 | 1855157832 | 880 | no | 1 | 0 | – | miss | miss | 0 / 2 |
| isl-2007-g4 | 308432445 | 1386 | no | 2 | 0 | – | miss | miss | 0 / 2 |
| isl-2007-g5 | 1402032977 | 7453 | no | 16 | 0 | – | – | T1 | 0 / 16 |
| isl-2007-g6 | 2580672786 | 886 | no | 0 | 0 | – | – | – | 0 / 0 |
| isl-2007-g7 | 3212341896 | 2943 | no | 5 | 0 | – | – | T5 | 0 / 15 |
| isl-2007-g8 | 1163136597 | 8531 | no | 21 | 0 | – | T1 | T1 | 0 / 27 |
| isl-2008-g1 | 1708842794 | 6499 | no | 19 | 0 | – | – | T2 | 0 / 19 |
| isl-2008-g2 | 2231624918 | 1883 | no | 2 | 0 | – | – | T2 | 0 / 2 |
| isl-2008-g3 | 3331835313 | 894 | no | 0 | 0 | – | miss | miss | 0 / 0 |
| isl-2008-g4 | 3841346337 | 3950 | no | 12 | 0 | – | T1 | T1 | 0 / 17 |
| isl-2008-g6 | 1048029428 | 396 | no | 0 | 0 | – | – | miss | 0 / 0 |
| isl-2008-g7 | 1210704865 | 1970 | no | 4 | 0 | – | T1 | T1 | 0 / 4 |
| isl-2009-g1 | 2821869789 | 881 | no | 1 | 0 | – | – | miss | 0 / 1 |
| isl-2009-g2 | 3250392994 | 1031 | no | 1 | 0 | – | miss | miss | 0 / 1 |
| isl-2009-g3 | 541835509 | 2915 | no | 5 | 0 | – | T1 | T4 | 0 / 9 |
| isl-2009-g4 | 2458007202 | 2435 | no | 6 | 0 | – | T1 | T1 | 0 / 10 |
| isl-2009-g5 | 3038608164 | 3452 | no | 2 | 0 | – | – | miss | 0 / 13 |
| isl-2009-g6 | 3846122103 | 3515 | no | 8 | 0 | – | T1 | T4 | 0 / 12 |
| isl-2009-g7 | 595988709 | 1372 | no | 0 | 0 | – | – | T5 | 0 / 0 |
| isl-2009-g8 | 3852434132 | 7968 | no | 7 | 0 | – | T1 | T1 | 0 / 25 |
| isl-2010-g1 | 3168393927 | 6476 | no | 11 | 0 | – | T1 | T4 | 0 / 17 |
| isl-2010-g2 | 3025761037 | 1381 | no | 3 | 0 | – | – | – | 0 / 4 |
| isl-2010-g3 | 3119558362 | 3451 | no | 1 | 0 | – | – | T4 | 0 / 5 |
| isl-2010-g4 | 919420324 | 3386 | no | 5 | 0 | – | T1 | T4 | 0 / 11 |
| isl-2010-g5 | 2434612741 | 1407 | no | 2 | 0 | – | miss | miss | 0 / 2 |
| isl-2010-g6 | 2488477610 | 1412 | no | 1 | 0 | – | – | T4 | 0 / 3 |
| isl-2010-g7 | 3631582372 | 2427 | no | 0 | 0 | – | – | miss | 0 / 0 |
| isl-2011-g1 | 2962812724 | 1374 | no | 4 | 0 | – | – | T5 | 0 / 4 |
| isl-2011-g2 | 4152607108 | 1935 | no | 4 | 0 | – | – | – | 0 / 4 |
| isl-2011-g3 | 649968874 | 9091 | no | 24 | 0 | – | T1 | T1 | 0 / 42 |
| isl-2011-g4 | 3439372522 | 5986 | no | 16 | 0 | – | T1 | T1 | 0 / 45 |
| isl-2011-g5 | 2846397810 | 8812 | no | 12 | 0 | – | – | T2 | 0 / 18 |
| isl-2011-g6 | 697105023 | 6951 | no | 11 | 0 | – | T3 | T5 | 0 / 37 |
| isl-2011-g7 | 1066937308 | 6501 | no | 17 | 0 | – | T4 | T4 | 0 / 21 |
| isl-2011-g8 | 1589221170 | 2586 | no | 4 | 0 | – | T1 | T1 | 0 / 4 |
| isl-2012-g1 | 1374985676 | 14459 | no | 25 | 0 | – | T3 | T1 | 0 / 33 |
| isl-2012-g2 | 1516421304 | 5011 | no | 8 | 0 | – | T1 | T5 | 0 / 24 |
| isl-2012-g3 | 471998947 | 5635 | no | 16 | 0 | – | T1 | T1 | 0 / 42 |
| isl-2012-g4 | 2801141406 | 3404 | no | 8 | 0 | – | T1 | T1 | 0 / 13 |
| isl-2012-g5 | 3918176613 | 2987 | no | 6 | 0 | – | T1 | T1 | 0 / 21 |
| isl-2012-g6 | 976268546 | 2957 | no | 2 | 0 | – | T1 | T4 | 0 / 2 |
| isl-2012-g7 | 3065085301 | 2453 | no | 2 | 0 | – | – | miss | 0 / 2 |
| isl-2012-g8 | 3081789548 | 1915 | no | 3 | 0 | – | – | T1 | 0 / 3 |
| isl-2013-g1 | 257794255 | 5456 | no | 5 | 0 | – | T1 | T4 | 0 / 5 |
| isl-2013-g2 | 1732711673 | 6599 | no | 8 | 0 | – | miss | T1 | 0 / 21 |
| isl-2013-g3 | 3261079225 | 1938 | no | 0 | 0 | – | – | – | 0 / 0 |
| isl-2013-g4 | 2518522493 | 2960 | no | 4 | 0 | – | T1 | T1 | 0 / 4 |
| isl-2013-g5 | 3255737244 | 3412 | no | 11 | 0 | – | T1 | T1 | 0 / 17 |
| isl-2013-g6 | 2583653239 | 1406 | no | 4 | 0 | – | – | miss | 0 / 4 |
| isl-2014-g1 | 920949932 | 2402 | no | 4 | 0 | – | T1 | T5 | 0 / 10 |
| isl-2014-g2 | 2893607279 | 3045 | no | 3 | 0 | – | – | T4 | 0 / 7 |
| isl-2014-g3 | 2921531696 | 7060 | no | 9 | 0 | – | T1 | T1 | 0 / 23 |
| isl-2014-g4 | 786318191 | 879 | no | 1 | 0 | – | – | T1 | 0 / 1 |
| isl-2014-g5 | 1178269921 | 1381 | no | 1 | 0 | – | miss | T5 | 0 / 1 |
| isl-2014-g6 | 2223874823 | 4416 | no | 6 | 0 | – | – | miss | 0 / 10 |
| isl-2014-g7 | 2028686959 | 3454 | no | 4 | 0 | – | miss | miss | 0 / 13 |
| isl-2015-g1 | 2570118531 | 2982 | no | 7 | 0 | – | T1 | T2 | 0 / 16 |
| isl-2015-g2 | 2304029273 | 8573 | no | 7 | 0 | – | T1 | T5 | 0 / 20 |
| isl-2015-g3 | 2924922951 | 3501 | no | 7 | 0 | – | T1 | T4 | 0 / 23 |
| isl-2015-g4 | 1033908409 | 1374 | no | 1 | 0 | – | – | miss | 0 / 1 |
| isl-2015-g5 | 2631017456 | 10053 | no | 21 | 0 | – | T1 | T1 | 0 / 32 |
| isl-2015-g6 | 4202840053 | 2391 | no | 7 | 0 | – | T1 | T1 | 0 / 7 |
| isl-2015-g7 | 1367879581 | 9592 | no | 22 | 0 | – | – | T5 | 0 / 53 |
| isl-2015-g8 | 8446918 | 1376 | no | 2 | 0 | – | – | – | 0 / 2 |
| isl-2016-g1 | 2768196599 | 9111 | no | 17 | 0 | – | T1 | T2 | 0 / 30 |
| isl-2016-g2 | 2217155145 | 3963 | no | 5 | 0 | – | T1 | T5 | 0 / 25 |
| isl-2016-g3 | 528388088 | 873 | no | 2 | 0 | – | – | – | 0 / 2 |
| isl-2016-g4 | 3193248365 | 5957 | no | 13 | 0 | – | T5 | T1 | 0 / 41 |
| isl-2016-g5 | 476876718 | 7498 | no | 15 | 0 | – | T1 | miss | 0 / 15 |
| isl-2016-g6 | 3097391881 | 8481 | no | 16 | 0 | – | T5 | T5 | 0 / 22 |
| isl-2016-g7 | 2206972524 | 8010 | no | 20 | 0 | – | T1 | T1 | 0 / 51 |
| isl-2016-g8 | 716321786 | 1395 | no | 1 | 0 | – | – | – | 0 / 1 |
| isl-2017-g1 | 430749522 | 1880 | no | 5 | 0 | – | T5 | miss | 0 / 5 |
| isl-2017-g2 | 749532919 | 1381 | no | 3 | 0 | – | T1 | T4 | 0 / 3 |
| isl-2017-g3 | 2811697144 | 3384 | no | 11 | 0 | – | – | T1 | 0 / 11 |
| isl-2017-g4 | 4104712180 | 7496 | no | 15 | 0 | – | T1 | T1 | 0 / 41 |
| isl-2017-g5 | 3029143323 | 4984 | no | 9 | 0 | – | T1 | T1 | 0 / 11 |
| isl-2017-g6 | 87401322 | 20351 | yes | 28 | 0 | – | – | miss | 0 / 60 |
| isl-2017-g7 | 1131899766 | 8212 | no | 12 | 0 | – | miss | T1 | 0 / 13 |
| isl-2018-g1 | 791627565 | 2510 | no | 3 | 0 | – | T1 | miss | 0 / 3 |
| isl-2018-g2 | 2867225446 | 3016 | no | 4 | 0 | – | T1 | miss | 0 / 23 |
| isl-2018-g3 | 179217607 | 1396 | no | 1 | 0 | – | – | – | 0 / 3 |
| isl-2018-g4 | 79068630 | 8565 | no | 11 | 0 | – | T5, miss | T5 | 0 / 23 |
| isl-2018-g5 | 3859484302 | 4965 | no | 10 | 0 | – | T1 | miss | 0 / 24 |
| isl-2018-g6 | 2786913937 | 378 | no | 0 | 0 | – | miss | – | 0 / 0 |
| isl-2018-g7 | 1591135734 | 7115 | no | 9 | 0 | – | T1 | T5 | 0 / 9 |
| isl-2019-g1 | 2863604497 | 1909 | no | 3 | 0 | – | T1 | T5 | 0 / 3 |
| isl-2019-g2 | 470435605 | 2948 | no | 7 | 0 | – | T1 | T5 | 0 / 9 |
| isl-2019-g3 | 1544033849 | 2452 | no | 2 | 0 | – | T1 | miss | 0 / 3 |
| isl-2019-g4 | 781634934 | 2440 | no | 2 | 0 | – | – | miss | 0 / 7 |
| isl-2019-g5 | 392663096 | 943 | no | 0 | 0 | – | – | miss | 0 / 0 |
| isl-2019-g6 | 3253894964 | 7535 | no | 16 | 0 | – | – | miss | 0 / 43 |
| isl-2019-g7 | 3274200071 | 8503 | no | 19 | 0 | – | T1 | T2 | 0 / 46 |
| isl-2019-g8 | 677483288 | 348 | no | 0 | 0 | – | – | – | 0 / 0 |
| isl-2020-g1 | 1191538951 | 2953 | no | 2 | 0 | – | miss | miss | 0 / 5 |
| isl-2020-g2 | 3589480163 | 2411 | no | 3 | 0 | – | T5 | T3 | 0 / 5 |
| isl-2020-g3 | 3272266801 | 4453 | no | 4 | 0 | – | T1 | miss | 0 / 12 |
| isl-2020-g4 | 1527792793 | 903 | no | 0 | 0 | – | – | – | 0 / 0 |
| isl-2020-g5 | 1629478530 | 4453 | no | 7 | 0 | – | – | T1 | 0 / 14 |
| isl-2020-g6 | 1491967018 | 2427 | no | 5 | 0 | – | T1 | miss | 0 / 9 |
| isl-2020-g7 | 299247118 | 4973 | no | 10 | 0 | – | miss, miss | miss | 0 / 10 |
| isl-2020-g8 | 3481149834 | 9013 | no | 17 | 0 | – | T1 | T1 | 0 / 35 |
| isl-2021-g1 | 3863656378 | 3449 | no | 9 | 0 | – | T1 | T2 | 0 / 9 |
| isl-2021-g2 | 3480007709 | 6490 | no | 6 | 0 | – | – | T4 | 0 / 20 |
| isl-2021-g4 | 139628188 | 2539 | no | 3 | 0 | – | T1 | T1 | 0 / 6 |
| isl-2021-g5 | 3943202162 | 1411 | no | 1 | 0 | – | miss | miss | 0 / 1 |
| isl-2021-g6 | 2222152015 | 1391 | no | 2 | 0 | – | – | – | 0 / 9 |
| isl-2021-g7 | 2904968072 | 2465 | no | 5 | 0 | – | T1 | T1 | 0 / 9 |
| isl-2021-g8 | 2688689808 | 1915 | no | 1 | 0 | – | T1 | miss | 0 / 1 |
| isl-2022-g1 | 40781562 | 3514 | no | 6 | 0 | – | T1 | T1 | 0 / 15 |
| isl-2022-g2 | 2239951261 | 2928 | no | 6 | 0 | – | T1 | T5 | 0 / 14 |
| isl-2022-g3 | 302991623 | 5119 | no | 5 | 0 | – | T1 | T5 | 0 / 17 |
| isl-2022-g4 | 3207790719 | 9028 | no | 15 | 0 | – | T5 | T5 | 0 / 34 |
| isl-2022-g5 | 514493480 | 15137 | no | 25 | 0 | – | T1 | miss | 0 / 25 |
| isl-2022-g6 | 628605386 | 3924 | no | 8 | 0 | – | – | T1 | 0 / 11 |
| isl-2022-g7 | 2174457492 | 5498 | no | 7 | 0 | – | T1 | miss | 0 / 10 |
| isl-2022-g8 | 4143501883 | 10160 | no | 12 | 0 | – | – | T2 | 0 / 31 |
| isl-2023-g1 | 233446159 | 2930 | no | 8 | 0 | – | T1 | T1 | 0 / 8 |
| isl-2023-g2 | 77562479 | 8008 | no | 7 | 0 | – | T5 | miss | 0 / 30 |
| isl-2023-g3 | 1896723240 | 3439 | no | 5 | 0 | – | T1 | T1 | 0 / 9 |
| isl-2023-g4 | 2024499886 | 2909 | no | 5 | 0 | – | T1 | T1 | 0 / 7 |
| isl-2023-g5 | 2867253118 | 2939 | no | 4 | 0 | – | miss | miss | 0 / 13 |
| isl-2023-g6 | 715175853 | 17219 | no | 38 | 0 | – | miss | miss | 0 / 46 |
| isl-2023-g7 | 3968412359 | 16923 | no | 31 | 0 | – | T1 | T1 | 0 / 60 |
| isl-2023-g8 | 3884381992 | 7487 | no | 28 | 0 | – | – | T1 | 0 / 49 |
| isl-2024-g1 | 4160298127 | 3416 | no | 5 | 0 | – | T1 | T1 | 0 / 8 |
| isl-2024-g2 | 3008683257 | 3985 | no | 13 | 0 | – | T5 | miss | 0 / 20 |
| isl-2024-g3 | 3723429873 | 5969 | no | 14 | 0 | – | T1 | T2 | 0 / 17 |
| isl-2024-g4 | 1478587715 | 6062 | no | 7 | 0 | – | T5 | miss | 0 / 16 |
| isl-2024-g5 | 3100375552 | 1899 | no | 2 | 0 | – | T5 | T5 | 0 / 2 |
| isl-2024-g6 | 886107045 | 5468 | no | 9 | 0 | – | T5 | miss | 0 / 12 |
| isl-2024-g7 | 1394180903 | 11164 | no | 20 | 0 | – | T1 | miss | 0 / 59 |
| isl-2024-g8 | 4270541049 | 7478 | no | 11 | 0 | – | – | T1 | 0 / 29 |
| isl-2025-g1 | 2377055691 | 3976 | no | 9 | 0 | – | T1 | T1 | 0 / 9 |
| isl-2025-g2 | 2857342131 | 4560 | no | 13 | 0 | – | T5 | T5 | 0 / 33 |
| isl-2025-g3 | 21977748 | 17690 | no | 14 | 0 | – | T2 | miss | 0 / 43 |
| isl-2025-g4 | 3119154228 | 9596 | no | 28 | 0 | – | T1 | T2 | 0 / 34 |
| isl-2025-g5 | 677397649 | 8509 | no | 9 | 0 | – | T5 | T1 | 0 / 17 |
| isl-2025-g6 | 1092074059 | 6972 | no | 9 | 0 | – | T1 | T5 | 0 / 13 |
| isl-2025-g7 | 399614843 | 3384 | no | 8 | 0 | – | – | miss | 0 / 11 |
| imo-2015-p3 | 2497277116 | 2918 | no | 7 | 0 | – | T1 | T1 | 0 / 7 |
| imo-2015-p4 | 2345816044 | 8537 | no | 7 | 0 | – | T1 | T5 | 0 / 20 |
| imo-2016-p1 | 4071765931 | 9722 | no | 16 | 0 | – | T1 | T2 | 0 / 28 |
| imo-2017-p4 | 2806943620 | 1352 | no | 3 | 0 | – | T1 | T4 | 0 / 3 |
| imo-2018-p1 | 654884874 | 3116 | no | 3 | 0 | – | – | miss | 0 / 3 |
| imo-2018-p6 | 1287399090 | 345 | no | 0 | 0 | – | miss | – | 0 / 0 |
| imo-2019-p2 | 3896843384 | 1901 | no | 2 | 0 | – | T1 | miss | 0 / 3 |
| imo-2019-p6 | 935078673 | 7520 | no | 18 | 0 | – | T1 | T2 | 0 / 45 |
| imo-2020-p1 | 2325377048 | 864 | no | 1 | 0 | – | T1 | miss | 0 / 1 |
| imo-2021-p3 | 2250897581 | 2446 | no | 5 | 0 | – | T1 | T1 | 0 / 9 |
| imo-2021-p4 | 594077486 | 6827 | no | 6 | 0 | – | – | T4 | 0 / 20 |
| imo-2022-p4 | 1774607133 | 3428 | no | 6 | 0 | – | T1 | T1 | 0 / 15 |
| imo-2023-p2 | 1970432760 | 2933 | no | 5 | 0 | – | T1 | T1 | 0 / 7 |
| imo-2023-p6 | 1035257463 | 8602 | no | 28 | 0 | – | – | T1 | 0 / 49 |
| imo-2024-p4 | 1576591912 | 4489 | no | 13 | 0 | – | T5 | miss | 0 / 20 |
| imo-2025-p2 | 2740684629 | 9091 | no | 28 | 0 | – | T1 | T2 | 0 / 34 |
| imo-2026-p2 | 2583105764 | 1881 | no | 1 | 0 | – | miss | miss | 0 / 3 |
