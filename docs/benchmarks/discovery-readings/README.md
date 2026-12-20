# Upper-tier findings across the archive

Independent **simulated** readers saw each original drawing and the complete list of claims in tiers 1 and 2. They received no reference selections, scores or internal explanations. Each checked class counts once. Each reader classified every card and separately flagged trivial links within a stronger card. See the [protocol](../discovery-solution-protocol.md) and [solution comparison](../discovery-solutions.md).

A trivial card repeats a given or a definition, or follows almost immediately. Standard means a familiar theorem or routine configuration. Useful denotes a substantive relation. Key identifies a plausible major step. These judgments refer to the supplied diagram and problem. A useful card may support a different solution from the one selected for comparison.

## What changed since the previous reading

The [earlier reading](https://github.com/youseng/geomira/tree/1a6283847e90e3e8c06f1c4aa216ef39f1e59973/docs/benchmarks/discovery-readings) covered 1,210 cards. We compared each drawing, the order of its cards and every link with the search at [d9b4999](https://github.com/youseng/geomira/commit/d9b4999d60f35907800135111ee40214f8494918). For 113 drawings the complete input to the reviewer was unchanged, so those ratings stand. A fresh review covered every card on the 56 changed drawings, including unchanged cards in a different context. We then applied the final display settings to each list.

Changes in ratings can come from changes in the results or differences of opinion. The [independent panel](../discovery-panel-final.md) compares two ratings for the same cards. The final column counts trivial links in stronger cards only.

<!-- prettier-ignore -->
| Reading | Drawings | Cards | Links | Trivial | Standard | Useful | Key | Trivial links |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Retained | 113 | 558 | 943 | 214 | 166 | 86 | 92 | 196 |
| Replaced | 56 | 652 | 1358 | 198 | 244 | 129 | 81 | 487 |
| Reassessed | 56 | 635 | 1162 | 91 | 257 | 188 | 99 | 333 |
| Final | 169 | 1193 | 2105 | 305 | 423 | 274 | 191 | 529 |

The original [scope concerns](concerns.md) relate to the choice of bisector and the order of intersections. A [separate reader](scope-audit.md) checked the three cards on the original drawings and 3,072 new placements. The choices hold in the displayed diagrams. Two require the indicated configuration. Card numbers in those notes refer to the [original readings](https://github.com/youseng/geomira/tree/2ed8d452fa63a988c4413053a8b29b44745e47e6/docs/benchmarks/discovery-readings).

## How much of the difference comes from ratings?

Compare open cards before and after the angle changes. Match only the same drawing and the same ordered list of statements, counting repeated copies in their displayed order. Renamed expressions, reordered equalities and changes in class membership can prevent a match. A card moving into a placement fold also leaves the open list.

<!-- prettier-ignore -->
| Visibility | Cards | Trivial | Standard | Useful | Key |
| --- | --- | --- | --- | --- | --- |
| Earlier, all open | 1141 | 344 | 409 | 215 | 173 |
| Current, all open | 1119 | 232 | 422 | 274 | 191 |
| Earlier only | 153 | 81 | 57 | 12 | 3 |
| Current only | 131 | 22 | 75 | 25 | 9 |
| Matched, earlier ratings | 988 | 263 | 352 | 203 | 170 |
| Matched, current ratings | 988 | 210 | 347 | 249 | 182 |

Among 988 matched open cards, 58 moved out of the trivial category and 5 moved into it. In the drawings read afresh, 328 matched open cards had identical statements on every preceding card as well. Readers assigned different categories to 100 of those. This limits what we can infer from the overall change in the trivial count. A rating can change when the same result appears in a different order or a new reader evaluates the same text.

The [direct checks](../discovery-guarantees.md) and [inspection of short consequences](../discovery-hidden.md) answer narrower questions without reader ratings. The new review flagged a [placement in 2024 G6](isl-2024.md#isl-2024-g6). The source and claim on card 7 match the earlier card 9. The [independent check](scope-audit.md#isl-2024-g6-card-9) covers both orders of the points. The finding remains in the placement fold and applies to the displayed order.

## Ratings

<!-- prettier-ignore -->
| Sample | Drawings | Cards | Trivial | Standard | Useful | Key | Mixed cards | Trivial links in mixed cards |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Development Shortlist | 76 | 434 | 89 | 196 | 90 | 59 | 59 | 206 |
| Recent Shortlist | 76 | 624 | 183 | 189 | 143 | 109 | 66 | 270 |
| IMO | 17 | 135 | 33 | 38 | 41 | 23 | 14 | 53 |
| All | 169 | 1193 | 305 | 423 | 274 | 191 | 139 | 529 |

## What the solver can see without expanding a group

The reviewers rated all links. Afterward we matched the ratings to the saved display settings. A placement fold contains tested positions on a segment, ray or arc whose carrier was already known. An equality card may show just a few links in its title. The remaining links are under the full list of claims.

<!-- prettier-ignore -->
| Sample | Open cards | Trivial | Standard | Useful | Key | Placements in folds | Trivial in folds |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Development Shortlist | 403 | 58 | 196 | 90 | 59 | 31 | 31 |
| Recent Shortlist | 585 | 145 | 188 | 143 | 109 | 39 | 38 |
| IMO | 131 | 29 | 38 | 41 | 23 | 4 | 4 |
| All | 1119 | 232 | 422 | 274 | 191 | 74 | 73 |

The last two columns below count individual links flagged in mixed cards. A wholly trivial card has a single rating and contributes no individual flags.

<!-- prettier-ignore -->
| Sample | Open Configuration labels | Shortened titles | Trivial links in titles | Trivial links in details |
| --- | --- | --- | --- | --- |
| Development Shortlist | 0 | 75 | 22 | 184 |
| Recent Shortlist | 0 | 98 | 26 | 244 |
| IMO | 0 | 20 | 11 | 42 |
| All | 0 | 193 | 59 | 470 |

## What appears first

These counts include only the available tier 1 and tier 2 cards. A drawing with neither contributes zero.

<!-- prettier-ignore -->
| Sample | Position | Cards | Trivial | Standard | Useful | Key |
| --- | --- | --- | --- | --- | --- | --- |
| Development Shortlist | First | 63 | 4 | 18 | 13 | 28 |
| Development Shortlist | First three | 166 | 26 | 50 | 44 | 46 |
| Recent Shortlist | First | 69 | 5 | 10 | 20 | 34 |
| Recent Shortlist | First three | 192 | 31 | 42 | 59 | 60 |
| IMO | First | 16 | 2 | 2 | 3 | 9 |
| IMO | First three | 43 | 10 | 8 | 14 | 11 |
| All | First | 148 | 11 | 30 | 36 | 71 |
| All | First three | 401 | 67 | 100 | 117 | 117 |

## All readings

Each link opens the drawings, every reviewed statement and the reason for each rating. Card numbers start at one in display order. T1 and T2 give the tier. The title indices and the numbers in the last column refer to lines within the same equality class, starting at one.

<!-- prettier-ignore -->
| Sample | Drawings | Cards | Trivial | Standard | Useful | Key | Mixed cards | Trivial links in mixed cards |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Shortlist 2006](isl-2006.md) | 10 | 57 | 5 | 28 | 14 | 10 | 6 | 33 |
| [Shortlist 2007](isl-2007.md) | 8 | 48 | 16 | 18 | 9 | 5 | 4 | 7 |
| [Shortlist 2008](isl-2008.md) | 6 | 37 | 5 | 24 | 5 | 3 | 1 | 5 |
| [Shortlist 2009](isl-2009.md) | 8 | 22 | 2 | 13 | 2 | 5 | 6 | 18 |
| [Shortlist 2010](isl-2010.md) | 7 | 17 | 8 | 4 | 3 | 2 | 2 | 5 |
| [Shortlist 2011](isl-2011.md) | 8 | 74 | 15 | 36 | 13 | 10 | 11 | 31 |
| [Shortlist 2012](isl-2012.md) | 8 | 55 | 4 | 31 | 12 | 8 | 14 | 43 |
| [Shortlist 2013](isl-2013.md) | 6 | 28 | 11 | 9 | 4 | 4 | 2 | 2 |
| [Shortlist 2014](isl-2014.md) | 7 | 27 | 14 | 8 | 2 | 3 | 6 | 24 |
| [Shortlist 2015](isl-2015.md) | 8 | 69 | 9 | 25 | 26 | 9 | 7 | 38 |
| [Shortlist 2016](isl-2016.md) | 8 | 76 | 13 | 27 | 24 | 12 | 12 | 40 |
| [Shortlist 2017](isl-2017.md) | 7 | 74 | 33 | 26 | 6 | 9 | 2 | 10 |
| [Shortlist 2018](isl-2018.md) | 7 | 38 | 20 | 7 | 3 | 8 | 0 | 0 |
| [Shortlist 2019](isl-2019.md) | 8 | 48 | 13 | 19 | 8 | 8 | 7 | 19 |
| [Shortlist 2020](isl-2020.md) | 8 | 46 | 16 | 15 | 6 | 9 | 5 | 16 |
| [Shortlist 2021](isl-2021.md) | 7 | 23 | 6 | 7 | 4 | 6 | 1 | 4 |
| [Shortlist 2022](isl-2022.md) | 8 | 49 | 18 | 13 | 8 | 10 | 5 | 39 |
| [Shortlist 2023](isl-2023.md) | 8 | 106 | 25 | 30 | 35 | 16 | 13 | 47 |
| [Shortlist 2024](isl-2024.md) | 8 | 77 | 22 | 20 | 20 | 15 | 11 | 42 |
| [Shortlist 2025](isl-2025.md) | 7 | 87 | 17 | 25 | 29 | 16 | 10 | 53 |
| [IMO](imo.md) | 17 | 135 | 33 | 38 | 41 | 23 | 14 | 53 |
| All | 169 | 1193 | 305 | 423 | 274 | 191 | 139 | 529 |
