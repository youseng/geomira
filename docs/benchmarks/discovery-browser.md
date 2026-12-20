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
| Shortlist 2006–2015 | 33 / 41 | 1 | 0 | 4 |
| Shortlist 2016–2025 | 39 / 60 | 0 | 10 | 11 |
| IMO | 11 / 14 | 0 | 1 | 1 |
| Hold-out | 50 / 74 | 0 | 11 | 12 |
| All | 83 / 115 | 1 | 11 | 16 |

### Steps from published solutions

<!-- prettier-ignore -->
| Set | Hits / eligible | In standard fold | Hidden | Incomplete |
| --- | --- | --- | --- | --- |
| Shortlist 2006–2015 | 41 / 71 | 12 | 13 | 5 |
| Shortlist 2016–2025 | 26 / 69 | 0 | 12 | 8 |
| IMO | 7 / 16 | 0 | 4 | 0 |
| Hold-out | 33 / 85 | 0 | 16 | 8 |
| All | 74 / 156 | 12 | 29 | 13 |

## Browser timing and evidence

<!-- prettier-ignore -->
| Set | Drawings | Stopped | Empty lists | Median s | p90 s | Max s | Errors / links |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Shortlist 2006–2015 | 76 | 7 | 6 | 6.74 | 20.16 | 20.53 | 0 / 1105 |
| Shortlist 2016–2025 | 76 | 19 | 4 | 10.56 | 20.26 | 20.52 | 0 / 1458 |
| IMO | 17 | 1 | 1 | 8.05 | 19.86 | 20.25 | 0 / 289 |
| Hold-out | 93 | 20 | 5 | 10.24 | 20.25 | 20.52 | 0 / 1747 |
| All | 169 | 27 | 11 | 8.06 | 20.25 | 20.53 | 0 / 2852 |

Of 145,452 additional interval evaluations, 145,424 were compatible, 0 conflicted, 28 were unavailable and 0 were undefined. An unavailable calculation supplies no interval evidence.

An earlier run during concurrent validation reached the time limit on 49 of 169 drawings. On two development examples at 390 × 664 the stop left eight and six unfinished comparisons respectively. Both groups opened by keyboard. All 23 statements in those two runs passed the independent audit.

## Immediate consequences in the browser

Apply the [syntactic checks](discovery-explanations.md#direct-restatements) to the statements actually returned by the worker. Count individual links once, in the order received, including every link of each equality class. The first five rows below are disjoint. The last row covers the construction and consequence lists available for inspection. A zero in the first five rows rules out that direct pattern only. The [reader study](discovery-readings/README.md) covers other forms of repetition.

<!-- prettier-ignore -->
| Place | Links | Equal halves | Midpoint on line | Radii | On one circle | Known supplements |
| --- | --- | --- | --- | --- | --- | --- |
| Open, tiers 1 and 2 | 1464 | 0 | 0 | 0 | 0 | 0 |
| Placement fold | 62 | 0 | 0 | 0 | 0 | 0 |
| Ranking incomplete | 859 | 0 | 0 | 0 | 0 | 0 |
| Identifications | 338 | 0 | 0 | 0 | 0 | 0 |
| Standard groups | 129 | 0 | 0 | 0 | 0 | 0 |
| Hidden | 159274 | 56 | 56 | 261 | 524 | 1464 |

## Repeat runs and machine load

The following searches used fresh application seeds. Other computations can affect whether a search finishes. The first run used the public switch with nested timers in the worker and the [original progress counter](../adr/0253-interrupted-confirmations.md) alongside other validation jobs.

<!-- prettier-ignore -->
| Run | Reached limit | Median s | Goals | Steps | Partial cards | Failed / checked | Immediate repeats |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Original scheduler | 27 | 8.06 | 83 / 115 | 74 / 156 | 498 | 0 / 2852 | 0 |

## Per drawing

T1–T4 give the tier in the worker result. T5 denotes a hidden match. Partial gives the count of relations awaiting a comparison, including any matched goal or step named in the next column. The card count includes collapsed groups.

<!-- prettier-ignore -->
| Drawing | Seed | ms | Stopped | Cards | Partial | Incomplete matches | Goals | Step | Errors / links |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| isl-2006-g1 | 4125500703 | 1374 | no | 1 | 0 | – | – | T1 | 0 / 1 |
| isl-2006-g10 | 445923959 | 369 | no | 0 | 0 | – | – | miss | 0 / 0 |
| isl-2006-g2 | 2649114781 | 2913 | no | 2 | 0 | – | T1 | T1 | 0 / 2 |
| isl-2006-g3 | 458030423 | 2377 | no | 5 | 0 | – | T1 | T1 | 0 / 6 |
| isl-2006-g4 | 3274036305 | 1873 | no | 3 | 0 | – | T1 | T5 | 0 / 5 |
| isl-2006-g5 | 3468711033 | 11852 | no | 23 | 0 | – | – | T1 | 0 / 48 |
| isl-2006-g6 | 583093766 | 11052 | no | 10 | 0 | – | – | T5 | 0 / 30 |
| isl-2006-g7 | 1363619661 | 17158 | no | 27 | 0 | – | – | T5 | 0 / 49 |
| isl-2006-g8 | 1190431652 | 1911 | no | 1 | 0 | – | – | T4 | 0 / 2 |
| isl-2006-g9 | 2153385919 | 11090 | no | 5 | 0 | – | – | T4 | 0 / 28 |
| isl-2007-g1 | 2417698537 | 9096 | no | 5 | 0 | – | – | T1 | 0 / 19 |
| isl-2007-g2 | 3810793992 | 10064 | no | 5 | 0 | – | – | T4 | 0 / 19 |
| isl-2007-g3 | 3118867767 | 2462 | no | 1 | 0 | – | miss | miss | 0 / 2 |
| isl-2007-g4 | 3947203352 | 4010 | no | 2 | 0 | – | miss | miss | 0 / 2 |
| isl-2007-g5 | 3561979426 | 20296 | yes | 1 | 4 | step | – | T1 | 0 / 22 |
| isl-2007-g6 | 3172810203 | 873 | no | 0 | 0 | – | – | – | 0 / 0 |
| isl-2007-g7 | 661150604 | 4596 | no | 5 | 0 | – | – | T5 | 0 / 15 |
| isl-2007-g8 | 3781787379 | 20163 | yes | 4 | 15 | goal, step | T1 | T1 | 0 / 36 |
| isl-2008-g1 | 2854887853 | 20316 | yes | 1 | 34 | step | – | T1 | 0 / 34 |
| isl-2008-g2 | 1474047569 | 8058 | no | 2 | 0 | – | – | T5 | 0 / 6 |
| isl-2008-g3 | 3602064402 | 9086 | no | 0 | 0 | – | miss | miss | 0 / 0 |
| isl-2008-g4 | 2917854986 | 6998 | no | 12 | 0 | – | T1 | T1 | 0 / 17 |
| isl-2008-g6 | 4186190602 | 898 | no | 0 | 0 | – | – | miss | 0 / 0 |
| isl-2008-g7 | 65771179 | 2901 | no | 4 | 0 | – | T1 | T1 | 0 / 4 |
| isl-2009-g1 | 2099101369 | 1442 | no | 1 | 0 | – | – | miss | 0 / 1 |
| isl-2009-g2 | 2567646845 | 1629 | no | 1 | 0 | – | miss | miss | 0 / 1 |
| isl-2009-g3 | 1617826784 | 4433 | no | 5 | 0 | – | T1 | T4 | 0 / 9 |
| isl-2009-g4 | 1868883505 | 2899 | no | 6 | 0 | – | T1 | T1 | 0 / 10 |
| isl-2009-g5 | 1160518273 | 4426 | no | 11 | 0 | – | – | miss | 0 / 13 |
| isl-2009-g6 | 673326483 | 4462 | no | 8 | 0 | – | T1 | T4 | 0 / 12 |
| isl-2009-g7 | 2098031257 | 3398 | no | 7 | 0 | – | – | T1 | 0 / 14 |
| isl-2009-g8 | 182724089 | 8984 | no | 6 | 0 | – | T1 | T1 | 0 / 14 |
| isl-2010-g1 | 4217041925 | 10042 | no | 11 | 0 | – | T1 | T4 | 0 / 17 |
| isl-2010-g2 | 1309621155 | 2423 | no | 3 | 0 | – | – | – | 0 / 4 |
| isl-2010-g3 | 1584599799 | 7521 | no | 1 | 0 | – | – | T4 | 0 / 5 |
| isl-2010-g4 | 2921375440 | 4571 | no | 5 | 0 | – | T1 | T4 | 0 / 11 |
| isl-2010-g5 | 579186798 | 2537 | no | 2 | 0 | – | miss | miss | 0 / 2 |
| isl-2010-g6 | 804064292 | 1915 | no | 1 | 0 | – | – | T4 | 0 / 3 |
| isl-2010-g7 | 2210717516 | 7071 | no | 0 | 0 | – | – | miss | 0 / 0 |
| isl-2011-g1 | 1063531615 | 2363 | no | 4 | 0 | – | – | T5 | 0 / 4 |
| isl-2011-g2 | 4173262767 | 2460 | no | 4 | 0 | – | – | – | 0 / 4 |
| isl-2011-g3 | 1484307672 | 17726 | no | 24 | 0 | – | T1 | T1 | 0 / 42 |
| isl-2011-g4 | 628435124 | 10564 | no | 16 | 0 | – | T1 | T1 | 0 / 45 |
| isl-2011-g5 | 1510866775 | 13618 | no | 11 | 0 | – | – | T1 | 0 / 31 |
| isl-2011-g6 | 2011921088 | 12129 | no | 11 | 0 | – | T3 | T5 | 0 / 37 |
| isl-2011-g7 | 833659989 | 10540 | no | 19 | 0 | – | T4 | T4 | 0 / 32 |
| isl-2011-g8 | 2658171231 | 3913 | no | 4 | 0 | – | T1 | T1 | 0 / 4 |
| isl-2012-g1 | 1769125992 | 20527 | no | 25 | 0 | – | T3 | T1 | 0 / 48 |
| isl-2012-g2 | 3215076262 | 7521 | no | 8 | 0 | – | T1 | T5 | 0 / 24 |
| isl-2012-g3 | 3725984634 | 7944 | no | 13 | 0 | – | T1 | T1 | 0 / 49 |
| isl-2012-g4 | 2055101646 | 5428 | no | 8 | 0 | – | T1 | T1 | 0 / 13 |
| isl-2012-g5 | 3667348688 | 4427 | no | 6 | 0 | – | T1 | T1 | 0 / 21 |
| isl-2012-g6 | 4139815662 | 5427 | no | 2 | 0 | – | T1 | T5 | 0 / 3 |
| isl-2012-g7 | 163936955 | 4899 | no | 2 | 0 | – | – | miss | 0 / 2 |
| isl-2012-g8 | 3147847153 | 2543 | no | 3 | 0 | – | – | T1 | 0 / 3 |
| isl-2013-g1 | 1729123951 | 6484 | no | 6 | 0 | – | T1 | T5 | 0 / 6 |
| isl-2013-g2 | 2285808298 | 10023 | no | 9 | 0 | – | miss | T1 | 0 / 24 |
| isl-2013-g3 | 1937802249 | 3929 | no | 0 | 0 | – | – | – | 0 / 0 |
| isl-2013-g4 | 1609087567 | 10063 | no | 4 | 0 | – | T1 | T1 | 0 / 4 |
| isl-2013-g5 | 3607408630 | 12026 | no | 11 | 0 | – | T1 | T1 | 0 / 17 |
| isl-2013-g6 | 4179430221 | 2942 | no | 4 | 0 | – | – | miss | 0 / 4 |
| isl-2014-g1 | 4126609986 | 8560 | no | 5 | 0 | – | T1 | T5 | 0 / 17 |
| isl-2014-g2 | 1587797112 | 8477 | no | 3 | 0 | – | – | T4 | 0 / 7 |
| isl-2014-g3 | 49267912 | 20509 | yes | 3 | 26 | goal, step | T1 | T1 | 0 / 52 |
| isl-2014-g4 | 626730196 | 2931 | no | 1 | 0 | – | – | T1 | 0 / 1 |
| isl-2014-g5 | 15511846 | 2952 | no | 1 | 0 | – | miss | T5 | 0 / 1 |
| isl-2014-g6 | 3862390316 | 16622 | no | 6 | 0 | – | – | miss | 0 / 10 |
| isl-2014-g7 | 648250507 | 9595 | no | 4 | 0 | – | miss | miss | 0 / 13 |
| isl-2015-g1 | 2636287246 | 9554 | no | 6 | 0 | – | T1 | T5 | 0 / 16 |
| isl-2015-g2 | 871753860 | 20267 | yes | 2 | 23 | goal | T1 | miss | 0 / 31 |
| isl-2015-g3 | 953677783 | 13139 | no | 7 | 0 | – | T1 | T4 | 0 / 23 |
| isl-2015-g4 | 3892011349 | 4523 | no | 1 | 0 | – | – | miss | 0 / 1 |
| isl-2015-g5 | 4229486595 | 20247 | yes | 1 | 27 | goal, step | T1 | T1 | 0 / 27 |
| isl-2015-g6 | 2141501234 | 9091 | no | 6 | 0 | – | T1 | T1 | 0 / 6 |
| isl-2015-g7 | 340614146 | 20261 | yes | 1 | 8 | – | – | miss | 0 / 18 |
| isl-2015-g8 | 1046319941 | 3470 | no | 2 | 0 | – | – | – | 0 / 2 |
| isl-2016-g1 | 241326613 | 20199 | yes | 7 | 9 | goal | T1 | miss | 0 / 35 |
| isl-2016-g2 | 3394963463 | 14087 | no | 6 | 0 | – | T1 | T5 | 0 / 31 |
| isl-2016-g3 | 975473027 | 1914 | no | 2 | 0 | – | – | – | 0 / 2 |
| isl-2016-g4 | 208711319 | 11110 | no | 13 | 0 | – | T5 | T1 | 0 / 41 |
| isl-2016-g5 | 17131283 | 19239 | no | 15 | 0 | – | T1 | miss | 0 / 15 |
| isl-2016-g6 | 1726804155 | 20194 | yes | 1 | 19 | goal | T1 | miss | 0 / 25 |
| isl-2016-g7 | 1854016604 | 20265 | yes | 3 | 10 | goal, step | T1 | T1 | 0 / 35 |
| isl-2016-g8 | 1488731133 | 3432 | no | 1 | 0 | – | – | – | 0 / 1 |
| isl-2017-g1 | 1308206874 | 4621 | no | 5 | 0 | – | T5 | miss | 0 / 5 |
| isl-2017-g2 | 1791049514 | 4488 | no | 2 | 0 | – | T1 | T5 | 0 / 2 |
| isl-2017-g3 | 2250972665 | 10555 | no | 11 | 0 | – | – | T1 | 0 / 11 |
| isl-2017-g4 | 3792712652 | 20262 | yes | 4 | 23 | goal, step | T1 | T1 | 0 / 49 |
| isl-2017-g5 | 3638925 | 19758 | no | 9 | 0 | – | T1 | T1 | 0 / 11 |
| isl-2017-g6 | 1509982040 | 20263 | yes | 6 | 5 | – | – | miss | 0 / 37 |
| isl-2017-g7 | 1253313400 | 13032 | no | 17 | 0 | – | miss | T1 | 0 / 31 |
| isl-2018-g1 | 1723275572 | 4976 | no | 3 | 0 | – | T1 | miss | 0 / 3 |
| isl-2018-g2 | 119360493 | 4401 | no | 4 | 0 | – | T1 | miss | 0 / 23 |
| isl-2018-g3 | 2270724818 | 1893 | no | 1 | 0 | – | – | – | 0 / 3 |
| isl-2018-g4 | 1848302932 | 10972 | no | 11 | 0 | – | T5, miss | T5 | 0 / 23 |
| isl-2018-g5 | 310639338 | 8033 | no | 10 | 0 | – | T1 | miss | 0 / 24 |
| isl-2018-g6 | 1566126472 | 870 | no | 0 | 0 | – | miss | – | 0 / 0 |
| isl-2018-g7 | 1035607252 | 10041 | no | 10 | 0 | – | T1 | T1 | 0 / 38 |
| isl-2019-g1 | 314126083 | 2874 | no | 3 | 0 | – | T1 | T5 | 0 / 3 |
| isl-2019-g2 | 3390294056 | 5937 | no | 7 | 0 | – | T1 | T5 | 0 / 9 |
| isl-2019-g3 | 3290583174 | 2908 | no | 2 | 0 | – | T1 | miss | 0 / 3 |
| isl-2019-g4 | 2816698434 | 2457 | no | 2 | 0 | – | – | miss | 0 / 7 |
| isl-2019-g5 | 187752322 | 347 | no | 0 | 0 | – | – | miss | 0 / 0 |
| isl-2019-g6 | 1495340690 | 7439 | no | 12 | 0 | – | – | miss | 0 / 45 |
| isl-2019-g7 | 2715200601 | 15752 | no | 17 | 0 | – | T1 | T2 | 0 / 43 |
| isl-2019-g8 | 2193605297 | 372 | no | 0 | 0 | – | – | – | 0 / 0 |
| isl-2020-g1 | 1733988881 | 5510 | no | 2 | 0 | – | miss | miss | 0 / 5 |
| isl-2020-g2 | 2189100378 | 3941 | no | 3 | 0 | – | T5 | T3 | 0 / 5 |
| isl-2020-g3 | 2731427531 | 5988 | no | 4 | 0 | – | T1 | miss | 0 / 12 |
| isl-2020-g4 | 947012398 | 847 | no | 0 | 0 | – | – | – | 0 / 0 |
| isl-2020-g5 | 4256822334 | 7978 | no | 7 | 0 | – | – | T1 | 0 / 14 |
| isl-2020-g6 | 523622853 | 3913 | no | 5 | 0 | – | T1 | miss | 0 / 9 |
| isl-2020-g7 | 2115926446 | 11045 | no | 10 | 0 | – | miss, miss | miss | 0 / 10 |
| isl-2020-g8 | 1647828537 | 20196 | yes | 10 | 11 | – | T1 | T1 | 0 / 53 |
| isl-2021-g1 | 2895029129 | 10566 | no | 8 | 0 | – | T1 | T5 | 0 / 8 |
| isl-2021-g2 | 3003091816 | 20145 | yes | 3 | 34 | step | – | T1 | 0 / 49 |
| isl-2021-g4 | 3415204805 | 5034 | no | 3 | 0 | – | T1 | T1 | 0 / 6 |
| isl-2021-g5 | 3468802257 | 3999 | no | 1 | 0 | – | miss | miss | 0 / 1 |
| isl-2021-g6 | 2255756462 | 2406 | no | 2 | 0 | – | – | – | 0 / 9 |
| isl-2021-g7 | 3404278138 | 5451 | no | 5 | 0 | – | T1 | T1 | 0 / 9 |
| isl-2021-g8 | 2769576195 | 3411 | no | 1 | 0 | – | T1 | miss | 0 / 1 |
| isl-2022-g1 | 4089655455 | 9045 | no | 6 | 0 | – | T1 | T1 | 0 / 15 |
| isl-2022-g2 | 1922259581 | 10131 | no | 5 | 0 | – | T1 | T5 | 0 / 12 |
| isl-2022-g3 | 633292662 | 17748 | no | 5 | 0 | – | T1 | T5 | 0 / 17 |
| isl-2022-g4 | 643674396 | 20461 | yes | 4 | 21 | goal, step | T1 | T1 | 0 / 52 |
| isl-2022-g5 | 2369029819 | 20350 | yes | 8 | 2 | goal | T1 | miss | 0 / 35 |
| isl-2022-g6 | 1204989446 | 9040 | no | 9 | 0 | – | – | T1 | 0 / 18 |
| isl-2022-g7 | 2289899513 | 14608 | no | 7 | 0 | – | T1 | miss | 0 / 10 |
| isl-2022-g8 | 1190800512 | 18665 | no | 10 | 0 | – | – | T5 | 0 / 29 |
| isl-2023-g1 | 3596511456 | 7550 | no | 8 | 0 | – | T1 | T1 | 0 / 8 |
| isl-2023-g2 | 2546516746 | 18118 | no | 7 | 0 | – | T5 | miss | 0 / 30 |
| isl-2023-g3 | 3839552814 | 8001 | no | 5 | 0 | – | T1 | T1 | 0 / 9 |
| isl-2023-g4 | 1667023523 | 3914 | no | 5 | 0 | – | T1 | T1 | 0 / 7 |
| isl-2023-g5 | 3160950637 | 3512 | no | 4 | 0 | – | miss | miss | 0 / 13 |
| isl-2023-g6 | 3175201808 | 20516 | yes | 3 | 25 | – | miss | miss | 0 / 35 |
| isl-2023-g7 | 1179685189 | 20252 | yes | 4 | 13 | goal, step | T1 | T1 | 0 / 33 |
| isl-2023-g8 | 3011149888 | 20233 | yes | 3 | 28 | step | – | T1 | 0 / 34 |
| isl-2024-g1 | 292244640 | 8537 | no | 5 | 0 | – | T1 | T1 | 0 / 8 |
| isl-2024-g2 | 1097436541 | 16087 | no | 13 | 0 | – | T5 | miss | 0 / 20 |
| isl-2024-g3 | 3932383067 | 20408 | yes | 1 | 15 | goal | T1 | miss | 0 / 37 |
| isl-2024-g4 | 946990387 | 19240 | no | 6 | 0 | – | T5 | miss | 0 / 22 |
| isl-2024-g5 | 1445254733 | 6514 | no | 2 | 0 | – | T5 | T5 | 0 / 2 |
| isl-2024-g6 | 2189047979 | 16589 | no | 12 | 0 | – | T5 | miss | 0 / 18 |
| isl-2024-g7 | 919533824 | 20287 | yes | 1 | 6 | goal | T1 | miss | 0 / 29 |
| isl-2024-g8 | 394451235 | 20256 | yes | 1 | 17 | step | – | T1 | 0 / 37 |
| isl-2025-g1 | 914180661 | 13531 | no | 9 | 0 | – | T1 | T1 | 0 / 9 |
| isl-2025-g2 | 1923960893 | 19295 | no | 14 | 0 | – | T5 | T5 | 0 / 36 |
| isl-2025-g3 | 3475082812 | 20232 | yes | 3 | 15 | – | miss | miss | 0 / 17 |
| isl-2025-g4 | 498597497 | 20190 | yes | 1 | 38 | goal | T1 | T5 | 0 / 47 |
| isl-2025-g5 | 325352703 | 20179 | yes | 1 | 26 | step | miss | T1 | 0 / 26 |
| isl-2025-g6 | 89305601 | 20249 | yes | 1 | 20 | goal | T1 | miss | 0 / 36 |
| isl-2025-g7 | 600010329 | 18269 | no | 8 | 0 | – | – | miss | 0 / 11 |
| imo-2015-p3 | 4068716741 | 8050 | no | 6 | 0 | – | T1 | T1 | 0 / 6 |
| imo-2015-p4 | 1165744501 | 20247 | yes | 2 | 24 | goal | T1 | T5 | 0 / 34 |
| imo-2016-p1 | 1599597941 | 19861 | no | 18 | 0 | – | T1 | T5 | 0 / 35 |
| imo-2017-p4 | 3352809982 | 2469 | no | 2 | 0 | – | T1 | T5 | 0 / 2 |
| imo-2018-p1 | 928251661 | 5496 | no | 3 | 0 | – | – | miss | 0 / 3 |
| imo-2018-p6 | 84519169 | 885 | no | 0 | 0 | – | miss | – | 0 / 0 |
| imo-2019-p2 | 2226986641 | 3405 | no | 2 | 0 | – | T1 | miss | 0 / 3 |
| imo-2019-p6 | 1896621003 | 14621 | no | 17 | 0 | – | T1 | T2 | 0 / 43 |
| imo-2020-p1 | 2564705547 | 1914 | no | 1 | 0 | – | T1 | miss | 0 / 1 |
| imo-2021-p3 | 338503559 | 3374 | no | 5 | 0 | – | T1 | T1 | 0 / 9 |
| imo-2021-p4 | 2485351547 | 14025 | no | 21 | 0 | – | – | T2 | 0 / 34 |
| imo-2022-p4 | 1959866726 | 10237 | no | 6 | 0 | – | T1 | T1 | 0 / 15 |
| imo-2023-p2 | 2137827640 | 6647 | no | 5 | 0 | – | T1 | T1 | 0 / 7 |
| imo-2023-p6 | 1834253206 | 12524 | no | 28 | 0 | – | – | T1 | 0 / 49 |
| imo-2024-p4 | 2268129805 | 13093 | no | 13 | 0 | – | T5 | miss | 0 / 20 |
| imo-2025-p2 | 4264000567 | 17649 | no | 21 | 0 | – | T1 | T5 | 0 / 25 |
| imo-2026-p2 | 2078885773 | 5104 | no | 1 | 0 | – | miss | miss | 0 / 3 |
