# Finding a step used in a published solution

For [each drawing](discovery-solutions.md), one relation was chosen from a published solution before running this comparison. The two finders receive the same construction and assumptions. The selected step and any saved claims are withheld from both. Only after each search do we match the step to its returned claims. An alternative solution can use different relations. A miss here is specific to this selection.

## Changes in visibility

Both columns count a visible step, including a member of a folded standard group, once. A hidden relation counts as a miss. The **Both** column counts steps returned by both versions. **Gained** and **Lost** count changes of visibility, in either direction. The last columns give the median and 90th percentile of the number of results ahead of a hit. See the [frozen definitions](discovery-metrics.md).

<!-- prettier-ignore -->
| Set | Baseline | Current | Both | Gained | Lost | Ahead before | Ahead now |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Shortlist 2006–2015 | 10 / 71 | 41 / 71 | 8 | 33 | 2 | 1.5 / 7 | 2 / 11 |
| Shortlist 2016–2025 | 13 / 69 | 27 / 69 | 9 | 18 | 4 | 2 / 5 | 2 / 11 |
| IMO | 3 / 16 | 8 / 16 | 3 | 5 | 0 | 5 / 7 | 1.5 / 11 |
| Held-out | 16 / 85 | 35 / 85 | 12 | 23 | 4 | 2.5 / 5 | 2 / 11 |
| All | 26 / 156 | 76 / 156 | 20 | 56 | 6 | 2 / 7 | 2 / 11 |

## Independent check of the same runs

The audit covers every displayed link, including links unrelated to the selected step, on the current drawing and 50 new valid local draws. The [original benchmark](discovery-baseline.md) used just the drawings that had saved goals. This comparison includes all 169 drawings. The old version kept only a limited list of hidden items, so its breakdown of hidden and absent results is incomplete.

<!-- prettier-ignore -->
| Set | Failures / links before | Failures / links now | Visible saved goals before |
| --- | --- | --- | --- |
| Shortlist 2006–2015 | 3 / 1186 | 0 / 1089 | 16 / 41 |
| Shortlist 2016–2025 | 0 / 1475 | 0 / 1433 | 28 / 60 |
| IMO | 0 / 360 | 0 / 276 | 8 / 14 |
| Held-out | 0 / 1835 | 0 / 1709 | 36 / 74 |
| All | 3 / 3021 | 0 / 2798 | 52 / 115 |

## Individual selections

The [step table](discovery-solutions.md) gives the expression, solution number, source page, checks and any qualification. Parentheses count preceding results. T1–T4 give the current tier. The baseline did not distinguish these tiers.

<!-- prettier-ignore -->
| Drawing | Set | Baseline | Current | Change |
| --- | --- | --- | --- | --- |
| [isl-2006-g1](../../examples/isl/isl-2006-g1.geo) | Shortlist 2006–2015 | Hidden | T1 (0) | Gained |
| [isl-2006-g10](../../examples/isl/isl-2006-g10.geo) | Shortlist 2006–2015 | Miss | Miss | – |
| [isl-2006-g2](../../examples/isl/isl-2006-g2.geo) | Shortlist 2006–2015 | Miss | T1 (0) | Gained |
| [isl-2006-g3](../../examples/isl/isl-2006-g3.geo) | Shortlist 2006–2015 | Miss | T1 (0) | Gained |
| [isl-2006-g4](../../examples/isl/isl-2006-g4.geo) | Shortlist 2006–2015 | Hidden | Hidden | – |
| [isl-2006-g5](../../examples/isl/isl-2006-g5.geo) | Shortlist 2006–2015 | Shown (8) | T1 (0) | Both |
| [isl-2006-g6](../../examples/isl/isl-2006-g6.geo) | Shortlist 2006–2015 | Hidden | Hidden | – |
| [isl-2006-g7](../../examples/isl/isl-2006-g7.geo) | Shortlist 2006–2015 | Miss | Hidden | – |
| [isl-2006-g8](../../examples/isl/isl-2006-g8.geo) | Shortlist 2006–2015 | Miss | T4 (0) | Gained |
| [isl-2006-g9](../../examples/isl/isl-2006-g9.geo) | Shortlist 2006–2015 | Miss | T4 (4) | Gained |
| [isl-2007-g1](../../examples/isl/isl-2007-g1.geo) | Shortlist 2006–2015 | Shown (3) | T1 (1) | Both |
| [isl-2007-g2](../../examples/isl/isl-2007-g2.geo) | Shortlist 2006–2015 | Miss | T4 (18) | Gained |
| [isl-2007-g3](../../examples/isl/isl-2007-g3.geo) | Shortlist 2006–2015 | Miss | Miss | – |
| [isl-2007-g4](../../examples/isl/isl-2007-g4.geo) | Shortlist 2006–2015 | Miss | Miss | – |
| [isl-2007-g5](../../examples/isl/isl-2007-g5.geo) | Shortlist 2006–2015 | Shown (1) | T1 (1) | Both |
| [isl-2007-g6](../../examples/isl/isl-2007-g6.geo) | Shortlist 2006–2015 | No expression | No expression | – |
| [isl-2007-g7](../../examples/isl/isl-2007-g7.geo) | Shortlist 2006–2015 | Hidden | Hidden | – |
| [isl-2007-g8](../../examples/isl/isl-2007-g8.geo) | Shortlist 2006–2015 | Miss | T1 (2) | Gained |
| [isl-2008-g1](../../examples/isl/isl-2008-g1.geo) | Shortlist 2006–2015 | Miss | T2 (16) | Gained |
| [isl-2008-g2](../../examples/isl/isl-2008-g2.geo) | Shortlist 2006–2015 | Hidden | Hidden | – |
| [isl-2008-g3](../../examples/isl/isl-2008-g3.geo) | Shortlist 2006–2015 | Miss | Miss | – |
| [isl-2008-g4](../../examples/isl/isl-2008-g4.geo) | Shortlist 2006–2015 | Miss | T1 (10) | Gained |
| [isl-2008-g6](../../examples/isl/isl-2008-g6.geo) | Shortlist 2006–2015 | Miss | Miss | – |
| [isl-2008-g7](../../examples/isl/isl-2008-g7.geo) | Shortlist 2006–2015 | Miss | T1 (3) | Gained |
| [isl-2009-g1](../../examples/isl/isl-2009-g1.geo) | Shortlist 2006–2015 | Miss | Miss | – |
| [isl-2009-g2](../../examples/isl/isl-2009-g2.geo) | Shortlist 2006–2015 | Miss | Miss | – |
| [isl-2009-g3](../../examples/isl/isl-2009-g3.geo) | Shortlist 2006–2015 | Miss | T4 (5) | Gained |
| [isl-2009-g4](../../examples/isl/isl-2009-g4.geo) | Shortlist 2006–2015 | Miss | T1 (1) | Gained |
| [isl-2009-g5](../../examples/isl/isl-2009-g5.geo) | Shortlist 2006–2015 | Miss | Miss | – |
| [isl-2009-g6](../../examples/isl/isl-2009-g6.geo) | Shortlist 2006–2015 | Miss | T4 (11) | Gained |
| [isl-2009-g7](../../examples/isl/isl-2009-g7.geo) | Shortlist 2006–2015 | Miss | T1 (2) | Gained |
| [isl-2009-g8](../../examples/isl/isl-2009-g8.geo) | Shortlist 2006–2015 | Hidden | T1 (1) | Gained |
| [isl-2010-g1](../../examples/isl/isl-2010-g1.geo) | Shortlist 2006–2015 | Shown (1) | T4 (8) | Both |
| [isl-2010-g2](../../examples/isl/isl-2010-g2.geo) | Shortlist 2006–2015 | Unsearched | Unsearched | – |
| [isl-2010-g3](../../examples/isl/isl-2010-g3.geo) | Shortlist 2006–2015 | Miss | T4 (3) | Gained |
| [isl-2010-g4](../../examples/isl/isl-2010-g4.geo) | Shortlist 2006–2015 | Shown (0) | T4 (5) | Both |
| [isl-2010-g5](../../examples/isl/isl-2010-g5.geo) | Shortlist 2006–2015 | Miss | Miss | – |
| [isl-2010-g6](../../examples/isl/isl-2010-g6.geo) | Shortlist 2006–2015 | Miss | T4 (1) | Gained |
| [isl-2010-g7](../../examples/isl/isl-2010-g7.geo) | Shortlist 2006–2015 | Miss | Miss | – |
| [isl-2011-g1](../../examples/isl/isl-2011-g1.geo) | Shortlist 2006–2015 | Miss | Hidden | – |
| [isl-2011-g2](../../examples/isl/isl-2011-g2.geo) | Shortlist 2006–2015 | Unsearched | Unsearched | – |
| [isl-2011-g3](../../examples/isl/isl-2011-g3.geo) | Shortlist 2006–2015 | Miss | T1 (8) | Gained |
| [isl-2011-g4](../../examples/isl/isl-2011-g4.geo) | Shortlist 2006–2015 | Shown (1) | T1 (4) | Both |
| [isl-2011-g5](../../examples/isl/isl-2011-g5.geo) | Shortlist 2006–2015 | Miss | T1 (2) | Gained |
| [isl-2011-g6](../../examples/isl/isl-2011-g6.geo) | Shortlist 2006–2015 | Shown (2) | Hidden | Lost |
| [isl-2011-g7](../../examples/isl/isl-2011-g7.geo) | Shortlist 2006–2015 | Hidden | T4 (17) | Gained |
| [isl-2011-g8](../../examples/isl/isl-2011-g8.geo) | Shortlist 2006–2015 | Miss | T1 (1) | Gained |
| [isl-2012-g1](../../examples/isl/isl-2012-g1.geo) | Shortlist 2006–2015 | Shown (5) | T1 (7) | Both |
| [isl-2012-g2](../../examples/isl/isl-2012-g2.geo) | Shortlist 2006–2015 | Hidden | Hidden | – |
| [isl-2012-g3](../../examples/isl/isl-2012-g3.geo) | Shortlist 2006–2015 | Hidden | T1 (2) | Gained |
| [isl-2012-g4](../../examples/isl/isl-2012-g4.geo) | Shortlist 2006–2015 | Miss | T1 (1) | Gained |
| [isl-2012-g5](../../examples/isl/isl-2012-g5.geo) | Shortlist 2006–2015 | Miss | T1 (0) | Gained |
| [isl-2012-g6](../../examples/isl/isl-2012-g6.geo) | Shortlist 2006–2015 | Shown (0) | Hidden | Lost |
| [isl-2012-g7](../../examples/isl/isl-2012-g7.geo) | Shortlist 2006–2015 | Hidden | Miss | – |
| [isl-2012-g8](../../examples/isl/isl-2012-g8.geo) | Shortlist 2006–2015 | Miss | T1 (0) | Gained |
| [isl-2013-g1](../../examples/isl/isl-2013-g1.geo) | Shortlist 2006–2015 | Miss | Hidden | – |
| [isl-2013-g2](../../examples/isl/isl-2013-g2.geo) | Shortlist 2006–2015 | Miss | T1 (0) | Gained |
| [isl-2013-g3](../../examples/isl/isl-2013-g3.geo) | Shortlist 2006–2015 | Unsearched | Unsearched | – |
| [isl-2013-g4](../../examples/isl/isl-2013-g4.geo) | Shortlist 2006–2015 | Hidden | T1 (0) | Gained |
| [isl-2013-g5](../../examples/isl/isl-2013-g5.geo) | Shortlist 2006–2015 | Miss | T1 (1) | Gained |
| [isl-2013-g6](../../examples/isl/isl-2013-g6.geo) | Shortlist 2006–2015 | Miss | Miss | – |
| [isl-2014-g1](../../examples/isl/isl-2014-g1.geo) | Shortlist 2006–2015 | Hidden | Hidden | – |
| [isl-2014-g2](../../examples/isl/isl-2014-g2.geo) | Shortlist 2006–2015 | Miss | T4 (3) | Gained |
| [isl-2014-g3](../../examples/isl/isl-2014-g3.geo) | Shortlist 2006–2015 | Miss | T1 (2) | Gained |
| [isl-2014-g4](../../examples/isl/isl-2014-g4.geo) | Shortlist 2006–2015 | Miss | T1 (0) | Gained |
| [isl-2014-g5](../../examples/isl/isl-2014-g5.geo) | Shortlist 2006–2015 | Hidden | Hidden | – |
| [isl-2014-g6](../../examples/isl/isl-2014-g6.geo) | Shortlist 2006–2015 | Miss | Miss | – |
| [isl-2014-g7](../../examples/isl/isl-2014-g7.geo) | Shortlist 2006–2015 | Miss | Miss | – |
| [isl-2015-g1](../../examples/isl/isl-2015-g1.geo) | Shortlist 2006–2015 | Hidden | Hidden | – |
| [isl-2015-g2](../../examples/isl/isl-2015-g2.geo) | Shortlist 2006–2015 | Miss | Hidden | – |
| [isl-2015-g3](../../examples/isl/isl-2015-g3.geo) | Shortlist 2006–2015 | Miss | T4 (13) | Gained |
| [isl-2015-g4](../../examples/isl/isl-2015-g4.geo) | Shortlist 2006–2015 | Miss | Miss | – |
| [isl-2015-g5](../../examples/isl/isl-2015-g5.geo) | Shortlist 2006–2015 | Miss | T1 (8) | Gained |
| [isl-2015-g6](../../examples/isl/isl-2015-g6.geo) | Shortlist 2006–2015 | Shown (7) | T1 (0) | Both |
| [isl-2015-g7](../../examples/isl/isl-2015-g7.geo) | Shortlist 2006–2015 | Miss | Hidden | – |
| [isl-2015-g8](../../examples/isl/isl-2015-g8.geo) | Shortlist 2006–2015 | No expression | No expression | – |
| [isl-2016-g1](../../examples/isl/isl-2016-g1.geo) | Shortlist 2016–2025 | Miss | Hidden | – |
| [isl-2016-g2](../../examples/isl/isl-2016-g2.geo) | Shortlist 2016–2025 | Hidden | Hidden | – |
| [isl-2016-g3](../../examples/isl/isl-2016-g3.geo) | Shortlist 2016–2025 | No expression | No expression | – |
| [isl-2016-g4](../../examples/isl/isl-2016-g4.geo) | Shortlist 2016–2025 | Shown (4) | T1 (4) | Both |
| [isl-2016-g5](../../examples/isl/isl-2016-g5.geo) | Shortlist 2016–2025 | Miss | Miss | – |
| [isl-2016-g6](../../examples/isl/isl-2016-g6.geo) | Shortlist 2016–2025 | Shown (1) | Hidden | Lost |
| [isl-2016-g7](../../examples/isl/isl-2016-g7.geo) | Shortlist 2016–2025 | Hidden | T1 (4) | Gained |
| [isl-2016-g8](../../examples/isl/isl-2016-g8.geo) | Shortlist 2016–2025 | Unsearched | Unsearched | – |
| [isl-2017-g1](../../examples/isl/isl-2017-g1.geo) | Shortlist 2016–2025 | Miss | Miss | – |
| [isl-2017-g2](../../examples/isl/isl-2017-g2.geo) | Shortlist 2016–2025 | Miss | T4 (2) | Gained |
| [isl-2017-g3](../../examples/isl/isl-2017-g3.geo) | Shortlist 2016–2025 | Miss | T1 (0) | Gained |
| [isl-2017-g4](../../examples/isl/isl-2017-g4.geo) | Shortlist 2016–2025 | Shown (5) | T1 (7) | Both |
| [isl-2017-g5](../../examples/isl/isl-2017-g5.geo) | Shortlist 2016–2025 | Miss | T1 (2) | Gained |
| [isl-2017-g6](../../examples/isl/isl-2017-g6.geo) | Shortlist 2016–2025 | Miss | Miss | – |
| [isl-2017-g7](../../examples/isl/isl-2017-g7.geo) | Shortlist 2016–2025 | Hidden | T1 (1) | Gained |
| [isl-2018-g1](../../examples/isl/isl-2018-g1.geo) | Shortlist 2016–2025 | Miss | Miss | – |
| [isl-2018-g2](../../examples/isl/isl-2018-g2.geo) | Shortlist 2016–2025 | Miss | Miss | – |
| [isl-2018-g3](../../examples/isl/isl-2018-g3.geo) | Shortlist 2016–2025 | No expression | No expression | – |
| [isl-2018-g4](../../examples/isl/isl-2018-g4.geo) | Shortlist 2016–2025 | Hidden | Hidden | – |
| [isl-2018-g5](../../examples/isl/isl-2018-g5.geo) | Shortlist 2016–2025 | Miss | Miss | – |
| [isl-2018-g6](../../examples/isl/isl-2018-g6.geo) | Shortlist 2016–2025 | Unsearched | Unsearched | – |
| [isl-2018-g7](../../examples/isl/isl-2018-g7.geo) | Shortlist 2016–2025 | Shown (1) | T1 (4) | Both |
| [isl-2019-g1](../../examples/isl/isl-2019-g1.geo) | Shortlist 2016–2025 | Shown (0) | Hidden | Lost |
| [isl-2019-g2](../../examples/isl/isl-2019-g2.geo) | Shortlist 2016–2025 | Miss | Hidden | – |
| [isl-2019-g3](../../examples/isl/isl-2019-g3.geo) | Shortlist 2016–2025 | Miss | Miss | – |
| [isl-2019-g4](../../examples/isl/isl-2019-g4.geo) | Shortlist 2016–2025 | Miss | Miss | – |
| [isl-2019-g5](../../examples/isl/isl-2019-g5.geo) | Shortlist 2016–2025 | Miss | Miss | – |
| [isl-2019-g6](../../examples/isl/isl-2019-g6.geo) | Shortlist 2016–2025 | Miss | Miss | – |
| [isl-2019-g7](../../examples/isl/isl-2019-g7.geo) | Shortlist 2016–2025 | Miss | T2 (11) | Gained |
| [isl-2019-g8](../../examples/isl/isl-2019-g8.geo) | Shortlist 2016–2025 | No expression | No expression | – |
| [isl-2020-g1](../../examples/isl/isl-2020-g1.geo) | Shortlist 2016–2025 | Miss | Miss | – |
| [isl-2020-g2](../../examples/isl/isl-2020-g2.geo) | Shortlist 2016–2025 | Miss | T3 (2) | Gained |
| [isl-2020-g3](../../examples/isl/isl-2020-g3.geo) | Shortlist 2016–2025 | Miss | Miss | – |
| [isl-2020-g4](../../examples/isl/isl-2020-g4.geo) | Shortlist 2016–2025 | No expression | No expression | – |
| [isl-2020-g5](../../examples/isl/isl-2020-g5.geo) | Shortlist 2016–2025 | Miss | T1 (1) | Gained |
| [isl-2020-g6](../../examples/isl/isl-2020-g6.geo) | Shortlist 2016–2025 | Miss | Miss | – |
| [isl-2020-g7](../../examples/isl/isl-2020-g7.geo) | Shortlist 2016–2025 | Miss | Miss | – |
| [isl-2020-g8](../../examples/isl/isl-2020-g8.geo) | Shortlist 2016–2025 | Miss | T1 (8) | Gained |
| [isl-2021-g1](../../examples/isl/isl-2021-g1.geo) | Shortlist 2016–2025 | Miss | Hidden | – |
| [isl-2021-g2](../../examples/isl/isl-2021-g2.geo) | Shortlist 2016–2025 | Shown (5) | T2 (4) | Both |
| [isl-2021-g4](../../examples/isl/isl-2021-g4.geo) | Shortlist 2016–2025 | Miss | T1 (0) | Gained |
| [isl-2021-g5](../../examples/isl/isl-2021-g5.geo) | Shortlist 2016–2025 | Miss | Miss | – |
| [isl-2021-g6](../../examples/isl/isl-2021-g6.geo) | Shortlist 2016–2025 | No expression | No expression | – |
| [isl-2021-g7](../../examples/isl/isl-2021-g7.geo) | Shortlist 2016–2025 | Miss | T1 (1) | Gained |
| [isl-2021-g8](../../examples/isl/isl-2021-g8.geo) | Shortlist 2016–2025 | Miss | Miss | – |
| [isl-2022-g1](../../examples/isl/isl-2022-g1.geo) | Shortlist 2016–2025 | Hidden | T1 (1) | Gained |
| [isl-2022-g2](../../examples/isl/isl-2022-g2.geo) | Shortlist 2016–2025 | Shown (1) | Hidden | Lost |
| [isl-2022-g3](../../examples/isl/isl-2022-g3.geo) | Shortlist 2016–2025 | Hidden | Hidden | – |
| [isl-2022-g4](../../examples/isl/isl-2022-g4.geo) | Shortlist 2016–2025 | Miss | T1 (1) | Gained |
| [isl-2022-g5](../../examples/isl/isl-2022-g5.geo) | Shortlist 2016–2025 | Miss | Miss | – |
| [isl-2022-g6](../../examples/isl/isl-2022-g6.geo) | Shortlist 2016–2025 | Shown (3) | T1 (0) | Both |
| [isl-2022-g7](../../examples/isl/isl-2022-g7.geo) | Shortlist 2016–2025 | Miss | Miss | – |
| [isl-2022-g8](../../examples/isl/isl-2022-g8.geo) | Shortlist 2016–2025 | Miss | Hidden | – |
| [isl-2023-g1](../../examples/isl/isl-2023-g1.geo) | Shortlist 2016–2025 | Miss | T1 (1) | Gained |
| [isl-2023-g2](../../examples/isl/isl-2023-g2.geo) | Shortlist 2016–2025 | Miss | Miss | – |
| [isl-2023-g3](../../examples/isl/isl-2023-g3.geo) | Shortlist 2016–2025 | Miss | T1 (0) | Gained |
| [isl-2023-g4](../../examples/isl/isl-2023-g4.geo) | Shortlist 2016–2025 | Shown (1) | T1 (1) | Both |
| [isl-2023-g5](../../examples/isl/isl-2023-g5.geo) | Shortlist 2016–2025 | Miss | Miss | – |
| [isl-2023-g6](../../examples/isl/isl-2023-g6.geo) | Shortlist 2016–2025 | Miss | Miss | – |
| [isl-2023-g7](../../examples/isl/isl-2023-g7.geo) | Shortlist 2016–2025 | Shown (2) | T1 (15) | Both |
| [isl-2023-g8](../../examples/isl/isl-2023-g8.geo) | Shortlist 2016–2025 | Miss | T1 (11) | Gained |
| [isl-2024-g1](../../examples/isl/isl-2024-g1.geo) | Shortlist 2016–2025 | Miss | T1 (1) | Gained |
| [isl-2024-g2](../../examples/isl/isl-2024-g2.geo) | Shortlist 2016–2025 | Miss | Miss | – |
| [isl-2024-g3](../../examples/isl/isl-2024-g3.geo) | Shortlist 2016–2025 | Hidden | Hidden | – |
| [isl-2024-g4](../../examples/isl/isl-2024-g4.geo) | Shortlist 2016–2025 | Miss | Miss | – |
| [isl-2024-g5](../../examples/isl/isl-2024-g5.geo) | Shortlist 2016–2025 | Hidden | Hidden | – |
| [isl-2024-g6](../../examples/isl/isl-2024-g6.geo) | Shortlist 2016–2025 | Miss | Miss | – |
| [isl-2024-g7](../../examples/isl/isl-2024-g7.geo) | Shortlist 2016–2025 | Miss | Miss | – |
| [isl-2024-g8](../../examples/isl/isl-2024-g8.geo) | Shortlist 2016–2025 | Miss | T1 (3) | Gained |
| [isl-2025-g1](../../examples/isl/isl-2025-g1.geo) | Shortlist 2016–2025 | Shown (3) | T1 (8) | Both |
| [isl-2025-g2](../../examples/isl/isl-2025-g2.geo) | Shortlist 2016–2025 | Miss | Hidden | – |
| [isl-2025-g3](../../examples/isl/isl-2025-g3.geo) | Shortlist 2016–2025 | Miss | Miss | – |
| [isl-2025-g4](../../examples/isl/isl-2025-g4.geo) | Shortlist 2016–2025 | Miss | Hidden | – |
| [isl-2025-g5](../../examples/isl/isl-2025-g5.geo) | Shortlist 2016–2025 | Shown (5) | T1 (3) | Both |
| [isl-2025-g6](../../examples/isl/isl-2025-g6.geo) | Shortlist 2016–2025 | Shown (0) | Hidden | Lost |
| [isl-2025-g7](../../examples/isl/isl-2025-g7.geo) | Shortlist 2016–2025 | Miss | Miss | – |
| [imo-2015-p3](../../examples/imo/imo-2015-p3.geo) | IMO | Shown (7) | T1 (0) | Both |
| [imo-2015-p4](../../examples/imo/imo-2015-p4.geo) | IMO | Miss | Hidden | – |
| [imo-2016-p1](../../examples/imo/imo-2016-p1.geo) | IMO | Miss | Hidden | – |
| [imo-2017-p4](../../examples/imo/imo-2017-p4.geo) | IMO | Miss | T4 (2) | Gained |
| [imo-2018-p1](../../examples/imo/imo-2018-p1.geo) | IMO | Miss | Miss | – |
| [imo-2018-p6](../../examples/imo/imo-2018-p6.geo) | IMO | Unsearched | Unsearched | – |
| [imo-2019-p2](../../examples/imo/imo-2019-p2.geo) | IMO | Miss | Miss | – |
| [imo-2019-p6](../../examples/imo/imo-2019-p6.geo) | IMO | Miss | T2 (11) | Gained |
| [imo-2020-p1](../../examples/imo/imo-2020-p1.geo) | IMO | Miss | Miss | – |
| [imo-2021-p3](../../examples/imo/imo-2021-p3.geo) | IMO | Miss | T1 (1) | Gained |
| [imo-2021-p4](../../examples/imo/imo-2021-p4.geo) | IMO | Shown (5) | T2 (4) | Both |
| [imo-2022-p4](../../examples/imo/imo-2022-p4.geo) | IMO | Hidden | T1 (1) | Gained |
| [imo-2023-p2](../../examples/imo/imo-2023-p2.geo) | IMO | Shown (1) | T1 (1) | Both |
| [imo-2023-p6](../../examples/imo/imo-2023-p6.geo) | IMO | Miss | T1 (11) | Gained |
| [imo-2024-p4](../../examples/imo/imo-2024-p4.geo) | IMO | Miss | Miss | – |
| [imo-2025-p2](../../examples/imo/imo-2025-p2.geo) | IMO | Miss | Hidden | – |
| [imo-2026-p2](../../examples/imo/imo-2026-p2.geo) | IMO | Miss | Miss | – |

## Reproduction

Run the [current review](discovery-solution-protocol.md) for all drawings. For the comparison, use a separate checkout at [33527f6](https://github.com/youseng/geomira/tree/33527f65a52dabd47f64a0032dd8812c85fb6f31), the baseline before behavior changed. The archive files and the [matching logic](../../scripts/discovery-benchmark/match.ts) are unchanged. Install the pinned dependencies in that checkout. Save the following as `compare.ts` at its root and run `pnpm exec tsx compare.ts /path/to/current/docs/benchmarks/solution-steps.json before.json`. The two saved-goal totals above cross-check the execution against the frozen baseline.

```ts
import { readFileSync, writeFileSync } from 'node:fs';
import { createRegistry } from './packages/kernel/src/registry';
import { readFigure, run, score } from './scripts/discovery-benchmark/measure';
import { audit } from './scripts/discovery-benchmark/audit';

const registry = createRegistry();
const [from, to] = process.argv.slice(2);
if (!from || !to) throw Error('Pass the step file and the output path.');
type Choice = { figure: string; claim: string | null };
const choices: Choice[] = JSON.parse(readFileSync(from, 'utf8'));
const rows = choices.map(({ figure, claim }, index) => {
  const source = readFileSync('examples/' + figure.slice(0, 3) + '/' + figure + '.geo', 'utf8');
  const input = readFigure(source, registry);
  const { doc } = input;
  const { result } = run(doc, registry);
  const links = result.facts.flatMap((f) => f.chain ?? [f]);
  const failures = links.filter((f, i) => audit(doc, registry, f, i + 1) !== undefined).length;
  const goals = score(input, registry, result)
    .filter((s) => !s.reason)
    .map((s) => s.tier ?? 0);
  if ((index + 1) % 10 === 0) console.error(index + 1);
  const row = { figure, links: links.length, failures, goals };
  if (!claim) return { ...row, state: 'absent' };
  const extended = readFigure(source + '\nclaim ' + claim + '\n', registry);
  if (extended.goals.length !== input.goals.length + 1) throw Error('bad selection');
  const [s] = score({ doc, goals: extended.goals.slice(-1) }, registry, result);
  if (!s) throw Error('missing score');
  const state = s.reason ? 'excluded' : s.tier === 5 ? 'hidden' : s.tier ? 'shown' : 'miss';
  return { ...row, state, above: s.above };
});
writeFileSync(to, JSON.stringify(rows));
```
