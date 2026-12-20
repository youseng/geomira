# Which Olympiad problems were checked?

The [drawing index](../examples-source.md) covers 152 of the 156 numbered geometry problems in the 2006–2025 Shortlists, including 76 of 79 in 2016–2025. The [review](discovery-results.md) also covers all 17 bundled IMO drawings from 2015–2026. Sixteen IMO problems have Shortlist versions. This gives 169 drawings of **153 distinct problems**. The four other Shortlist problems have a source review below.

I compared the geometry headings of all 20 [archived booklets](discovery-solution-protocol.md#scope-and-sources) with the [catalogue test](../../apps/web/test/shortlist-coverage.test.ts), the example file names and the [solution selections](solution-steps.json). Each annual sequence runs from G1 to the number in the first count column. Count both versions of 2021 G3 as one problem number. Each year links to its official booklet.

I checked the physical page of each [selection](discovery-solutions.md) against the geometry solution headings and the start of the number theory section in the same volume. All 168 booklet references fall in the correct problem section. For the 120 references starting with a solution number, the page lies within the range of that solution, allowing two solutions to share a page. The other 48 pages are at or after the start of a solution, remark or comment in that section. These checks locate the references. The readers chose the mathematical relations separately. [IMO 2026 P2](https://github.com/MechMath/IMO2026/blob/47ff510110dd400c98aee2ead3be0f53f7b8ba04/IMO2026/Q2/solution.lean#L676-L841) has its own source and no booklet page.

<!-- prettier-ignore -->
| Year | Numbered G problems | Drawings and selections | Outside the drawing set |
| --- | --- | --- | --- |
| [2025](https://www.imo-official.org/assets/documents/problems/2025/IMO2025SL.pdf) | 7 | 7 | – |
| [2024](https://www.imo-official.org/assets/documents/problems/2024/IMO2024SL.pdf) | 8 | 8 | – |
| [2023](https://www.imo-official.org/assets/documents/problems/2023/IMO2023SL.pdf) | 8 | 8 | – |
| [2022](https://www.imo-official.org/assets/documents/problems/2022/IMO2022SL.pdf) | 8 | 8 | – |
| [2021](https://www.imo-official.org/assets/documents/problems/2021/IMO2021SL.pdf) | 8 | 7 | G3 |
| [2020](https://www.imo-official.org/assets/documents/problems/2020/IMO2020SL.pdf) | 9 | 8 | G9 |
| [2019](https://www.imo-official.org/assets/documents/problems/2019/IMO2019SL.pdf) | 8 | 8 | – |
| [2018](https://www.imo-official.org/assets/documents/problems/2018/IMO2018SL.pdf) | 7 | 7 | – |
| [2017](https://www.imo-official.org/assets/documents/problems/2017/IMO2017SL.pdf) | 8 | 7 | G8 |
| [2016](https://www.imo-official.org/assets/documents/problems/2016/IMO2016SL.pdf) | 8 | 8 | – |
| [2015](https://www.imo-official.org/assets/documents/problems/2015/IMO2015SL.pdf) | 8 | 8 | – |
| [2014](https://www.imo-official.org/assets/documents/problems/2014/IMO2014SL.pdf) | 7 | 7 | – |
| [2013](https://www.imo-official.org/assets/documents/problems/2013/IMO2013SL.pdf) | 6 | 6 | – |
| [2012](https://www.imo-official.org/assets/documents/problems/2012/IMO2012SL.pdf) | 8 | 8 | – |
| [2011](https://www.imo-official.org/assets/documents/problems/2011/IMO2011SL.pdf) | 8 | 8 | – |
| [2010](https://www.imo-official.org/assets/documents/problems/2010/IMO2010SL.pdf) | 7 | 7 | – |
| [2009](https://www.imo-official.org/assets/documents/problems/2009/IMO2009SL.pdf) | 8 | 8 | – |
| [2008](https://www.imo-official.org/assets/documents/problems/2008/IMO2008SL.pdf) | 7 | 6 | G5 |
| [2007](https://www.imo-official.org/assets/documents/problems/2007/IMO2007SL.pdf) | 8 | 8 | – |
| [2006](https://www.imo-official.org/assets/documents/problems/2006/IMO2006SL.pdf) | 10 | 10 | – |

## Four source reviews without a drawing

These arguments involve counting, optimization or a family of configurations. None of the four has a single bundled drawing or a saved claim. They contribute no hits or misses to the measurements. Page numbers below count PDF pages, including covers.

<!-- prettier-ignore -->
| Problem | Source | One step in the published solution | Why a search on one drawing is insufficient |
| --- | --- | --- | --- |
| [2008 G5](https://www.imo-official.org/assets/documents/problems/2008/IMO2008SL.pdf#page=37) | Solution, p. 37 | Two consecutive crossings on one line have orders differing by at most one. Order counts the other lines crossed on the way from the observation point. | The bound compares counts over the entire line arrangement. |
| [2017 G8](https://www.imo-official.org/assets/documents/problems/2017/IMO2017SL.pdf#page=72) | Solution 1, p. 72 | In the aligned arrangement where neighbors block more distant circles, each neighboring pair contributes three tangent segments to a maximal drawing. | Finding individual tangents does not decide maximality or preserve a count through a sequence of changes. |
| [2020 G9](https://www.imo-official.org/assets/documents/problems/2020/IMO2020SL.pdf#page=69) | Solution, p. 69 | A gap of length $2d$ between consecutive projected points yields a separating perpendicular bisector at distance at least $d$ from every point. | The solution needs a gap bound over choices of projection and arbitrary finite sets. |
| [2021 G3](https://www.imo-official.org/assets/documents/problems/2021/IMO2021SL.pdf#page=46) | Both versions, solution 1, p. 46 | The area of a polygon is at most half the sum of its vertices’ squared distances from a fixed point. A square centered there attains equality. | The goal optimizes the sum over all admissible partitions of the grid. |

## Overlap between the two collections

The [specified split](discovery-metrics.md) keeps all IMO examples in the hold-out set. Two of those examples share a construction with development drawings from 2015. Fourteen more have counterparts among the recent Shortlists. A shared problem number can have different point names, diagrams or intermediate steps. The last column identifies the nine pairs with a construction comparison in the existing catalogue test.

<!-- prettier-ignore -->
| IMO drawing | Shortlist source | Shortlist partition | Tested as same construction |
| --- | --- | --- | --- |
| [imo-2015-p3](../../examples/imo/imo-2015-p3.geo) | [isl-2015-g6](../../examples/isl/isl-2015-g6.geo) | Development | Yes |
| [imo-2015-p4](../../examples/imo/imo-2015-p4.geo) | [isl-2015-g2](../../examples/isl/isl-2015-g2.geo) | Development | Yes |
| [imo-2016-p1](../../examples/imo/imo-2016-p1.geo) | [isl-2016-g1](../../examples/isl/isl-2016-g1.geo) | Hold-out | – |
| [imo-2017-p4](../../examples/imo/imo-2017-p4.geo) | [isl-2017-g2](../../examples/isl/isl-2017-g2.geo) | Hold-out | – |
| [imo-2018-p1](../../examples/imo/imo-2018-p1.geo) | [isl-2018-g1](../../examples/isl/isl-2018-g1.geo) | Hold-out | – |
| [imo-2018-p6](../../examples/imo/imo-2018-p6.geo) | [isl-2018-g6](../../examples/isl/isl-2018-g6.geo) | Hold-out | Yes |
| [imo-2019-p2](../../examples/imo/imo-2019-p2.geo) | [isl-2019-g3](../../examples/isl/isl-2019-g3.geo) | Hold-out | Yes |
| [imo-2019-p6](../../examples/imo/imo-2019-p6.geo) | [isl-2019-g7](../../examples/isl/isl-2019-g7.geo) | Hold-out | – |
| [imo-2020-p1](../../examples/imo/imo-2020-p1.geo) | [isl-2020-g2](../../examples/isl/isl-2020-g2.geo) | Hold-out | – |
| [imo-2021-p3](../../examples/imo/imo-2021-p3.geo) | [isl-2021-g7](../../examples/isl/isl-2021-g7.geo) | Hold-out | Yes |
| [imo-2021-p4](../../examples/imo/imo-2021-p4.geo) | [isl-2021-g2](../../examples/isl/isl-2021-g2.geo) | Hold-out | – |
| [imo-2022-p4](../../examples/imo/imo-2022-p4.geo) | [isl-2022-g1](../../examples/isl/isl-2022-g1.geo) | Hold-out | Yes |
| [imo-2023-p2](../../examples/imo/imo-2023-p2.geo) | [isl-2023-g4](../../examples/isl/isl-2023-g4.geo) | Hold-out | Yes |
| [imo-2023-p6](../../examples/imo/imo-2023-p6.geo) | [isl-2023-g8](../../examples/isl/isl-2023-g8.geo) | Hold-out | Yes |
| [imo-2024-p4](../../examples/imo/imo-2024-p4.geo) | [isl-2024-g2](../../examples/isl/isl-2024-g2.geo) | Hold-out | – |
| [imo-2025-p2](../../examples/imo/imo-2025-p2.geo) | [isl-2025-g4](../../examples/isl/isl-2025-g4.geo) | Hold-out | Yes |

[imo-2026-p2](../../examples/imo/imo-2026-p2.geo) uses a separate published solution cited in the [selection table](discovery-solutions.md).

## Counting each problem once

As an additional check, keep the Shortlist drawing whenever both versions exist. The 77 newer problems consist of the 76 recent Shortlist drawings plus IMO 2026 P2. This removes the 2015 overlap with development. Use the same eligible goals and intermediate steps for each retained drawing. A standard fold counts only if it lists the match. Hidden entries earn no credit. The original [baseline](discovery-baseline.md), [current benchmark](discovery-final.md) and [step comparison](discovery-step-comparison.md) retain the full split.

<!-- prettier-ignore -->
| Retained drawings | Drawings | Goals before | Goals now | Solution steps before | Solution steps now |
| --- | --- | --- | --- | --- | --- |
| 2006–2015 Shortlists | 76 | 16 / 41 | 33 / 41 | 10 / 71 | 41 / 71 |
| 2016–2025 Shortlists and IMO 2026 | 77 | 28 / 61 | 37 / 61 | 13 / 70 | 26 / 70 |
| All distinct problems | 153 | 44 / 102 | 70 / 102 | 23 / 141 | 67 / 141 |
