# Which kinds of conditions did Geomira find?

See the [checker guide](../discovery.md) for the supported constants, syntax and twelve additional kinds you can supply. The examples below show how to try each automatic search.

## Saved goals and published steps

Across the 169 [drawings](discovery-coverage.md), the finder returned 30 of 40 cyclicity steps from published solutions, up from two. It returned 15 of 22 length steps and nine of 13 parallelisms. Angle statements were often hidden. In particular, seven of eleven directed-angle steps and nine of fourteen ordinary angle equalities were in the short consequences. A result can be useful in one solution even if it follows quickly from another displayed result.

Each arrow compares the original and current hit counts for the same eligible references. **First ten** counts current step hits among the first ten results, including members of standard groups. Hidden entries receive no credit. A dash means no eligible reference of that kind. A zero means there was a reference but the column has no matches.

<!-- prettier-ignore -->
| Condition | Goals, before → now | Goals hidden now | Steps, before → now | First ten | Steps hidden now |
| --- | --- | --- | --- | --- | --- |
| `collinear` | 8 → 14 of 16 | 0 | 7 → 10 of 14 | 9 | 0 |
| `concyclic` | 0 → 9 of 10 | 0 | 2 → 30 of 40 | 23 | 0 |
| `concurrent` | 16 → 16 of 18 | 2 | 0 → 6 of 11 | 6 | 0 |
| `parallel` | 0 → 4 of 5 | 1 | 0 → 9 of 13 | 9 | 2 |
| `perpendicular` | 0 → 2 of 4 | 2 | 0 → 0 of 1 | 0 | 0 |
| `equal` | 0 → 2 of 2 | 0 | 0 → 3 of 7 | 2 | 0 |
| `on` | 4 → 11 of 18 | 2 | 4 → 5 of 15 | 5 | 4 |
| `tangent` | 14 → 14 of 16 | 1 | 0 → 3 of 4 | 3 | 0 |
| `length` | 10 → 10 of 14 | 1 | 11 → 15 of 22 | 13 | 1 |
| `dangle` | – | – | 1 → 1 of 11 | 0 | 7 |
| `dangle_lines` | – | – | – | – | – |
| `angle_eq` | 0 → 0 of 6 | 3 | 0 → 2 of 14 | 0 | 9 |
| `angle_sum` | 0 → 0 of 6 | 2 | 0 → 0 of 3 | 0 | 1 |
| `angle_diff` | – | – | – | – | – |
| `harmonic` | – | – | 1 → 1 of 1 | 1 | 0 |
| `harmonic_lines` | – | – | – | – | – |
| `conconic` | – | – | – | – | – |
| All | 52 → 82 of 115 | 14 | 26 → 85 of 156 | 71 | 24 |

For each kind, group the rows of the [original](discovery-baseline.md) and [current](discovery-final.md) goal tables by the parsed claim kind, keeping eligible rows only. Do the same with the [step comparison](discovery-step-comparison.md) using the [selected expressions](solution-steps.json). Tiers 1 to 4 count as hits. A value in parentheses counts earlier results. These are descriptions of this archive. Multiple drawings can refer to the same problem, and a solution can have other useful steps.

## Try each condition

Turn on **More actions (⋯) → Discovery (beta)**, open a drawing in Geomira and choose **Objects → Claims → What is special?**. Expand the group or the complete list of claims if the title shows a different member. The order of equalities and point names can vary. Each sample below was checked in a separate desktop and phone-sized Chromium run.

The two count columns refer to the [169-drawing hosted run](discovery-browser.md). They count drawings with a listed result of that kind and individual checked statements, including the links in equality classes. The Identification row counts all tier 3 statements, including point equalities. Those statements appear only in that row. A statement can belong to a standard fold. The [two-equilateral-triangle example](two-equilateral-triangles.geo) is separate from those totals.

<!-- prettier-ignore -->
| Condition | Drawings | Statements | Sample drawing | Look for |
| --- | --- | --- | --- | --- |
| `collinear` | 37 | 59 | [ISL 2015 G6](../../examples/isl/isl-2015-g6.geo) | `collinear(H, M, Q)` |
| `concyclic` | 70 | 171 | [ISL 2006 G1](../../examples/isl/isl-2006-g1.geo) | `concyclic(B, C, I, P)` |
| `concurrent` | 64 | 147 | [IMO 2021 P3](../../examples/imo/imo-2021-p3.geo) | `concurrent(b, e, o)` |
| `parallel` | 40 | 67 | [IMO 2018 P1](../../examples/imo/imo-2018-p1.geo) | `parallel(de, fg)` |
| `perpendicular` | 18 | 28 | [ISL 2025 G2](../../examples/isl/isl-2025-g2.geo) | `perpendicular(s_7, s_8)` |
| `equal` | 6 | 12 | [ISL 2013 G5](../../examples/isl/isl-2013-g5.geo) | `translate(E, D, C) = reflect(translate(A, B, C), line(C, F))` |
| `on` | 97 | 286 | [ISL 2018 G7](../../examples/isl/isl-2018-g7.geo) | `on(Z, s_3)` |
| `tangent` | 26 | 36 | [ISL 2009 G4](../../examples/isl/isl-2009-g4.geo) | `tangent(u, l)` |
| `length` | 67 | 255 | [ISL 2007 G1](../../examples/isl/isl-2007-g1.geo) | `BP = CP` |
| `dangle` | 85 | 1003 | [ISL 2024 G5](../../examples/isl/isl-2024-g5.geo) | `∡YAX = ∡WAZ` |
| `dangle_lines` | 0 | 0 | [Two equilateral triangles](two-equilateral-triangles.geo) | `∡(l, m) = 120` |
| `angle_eq` | 23 | 121 | [ISL 2015 G1](../../examples/isl/isl-2015-g1.geo) | `∠CAH = ∠CBH` |
| `angle_sum` | 19 | 37 | [ISL 2020 G2](../../examples/isl/isl-2020-g2.geo) | `∠DAQ + ∠PQD = 90` |
| `angle_diff` | 6 | 7 | [ISL 2012 G3](../../examples/isl/isl-2012-g3.geo) | `∠FI_1O_1 - ∠AO_1O_2 = 90` |
| `harmonic` | 11 | 27 | [ISL 2022 G6](../../examples/isl/isl-2022-g6.geo) | `harmonic(A, M; H, Q)` |
| `harmonic_lines` | 2 | 2 | [ISL 2006 G6](../../examples/isl/isl-2006-g6.geo) | `harmonic_lines(t, v, a, b)` |
| `conconic` | 8 | 19 | [ISL 2019 G4](../../examples/isl/isl-2019-g4.geo) | `conconic(A, B, C, A_2, B_2, C_2)` |
| Identification | 67 | 351 | [ISL 2007 G1](../../examples/isl/isl-2007-g1.geo) | `T = foot(Q, A, C)` |
| All | 157 | 2628 | – | – |

The extra drawing rotates the two sides through −60° to form external equilateral triangles. The teal and purple lines each join an opposite vertex to a new apex. Their directed angle is 120° in the displayed order, or 60° in reverse, modulo 180°. The finder checked the displayed order on 200 nearby samples. A separate check covered the original and 50 more placements.

The [browser](discovery-browser.md) and the unrestricted benchmark agreed on the status of all 115 eligible goals and 156 eligible intermediate steps as visible, hidden or absent. This comparison does not require the same rank, wording or seed.
