# Second simulated reading of the seeded panel

An independent reader rated the first ten cards in each of the same twenty drawings as the [first panel](discovery-panel.md), or all cards when fewer were available. The [frozen protocol](discovery-metrics.md) chose the drawings with seed 41207 in both runs. The full review packet at [fb748f1](https://github.com/youseng/geomira/commit/fb748f1cde5ee68f19c67236856da70d24b6a2ef) matched the final packet at [5457845](https://github.com/youseng/geomira/commit/545784593932749121bb858adcd1fdde8fe6298c) byte for byte. The reader had the figure source and the ordered statements only. We joined the tiers to the ratings afterward. These are simulated judgments, with one rating per card.

All 39 trivial and 37 standard cards above tier 3 appear below with their original ranks and reasons. The reader also questioned seven center identifications and pointed out a repeated geometric argument.

## Counts

<!-- prettier-ignore -->
| Tier | Cards | Trivial | Standard | Useful | Key |
| --- | --- | --- | --- | --- | --- |
| 1 | 121 | 36 | 31 | 31 | 23 |
| 2 | 9 | 3 | 6 | 0 | 0 |
| 3 | 26 | 17 | 9 | 0 | 0 |
| 4 | 0 | 0 | 0 | 0 | 0 |
| Total | 156 | 56 | 46 | 31 | 23 |

The reader also marked 31 routine links in 10 mixed cards. For 9 of the 20 drawings, the list was identical to the first panel. Of the 156 cards, 113 also appeared with the same wording on the same drawing in the earlier top ten. Both the results and the reader can vary across the two panels.

## How much did independent readers agree?

The [full archive reading](discovery-readings/README.md) also covered these 130 tier 1 and 2 cards. We matched the drawing, position and exact sequence of links in each card. Readers agreed on the four-way label for 98 of 130 cards. They agreed on whether a card was useful or key for 113 of 130. Rows give the archive reading and columns give the second panel. Only the confirmed matches are included.

<!-- prettier-ignore -->
| Archive / panel | Trivial | Standard | Useful | Key |
| --- | --- | --- | --- | --- |
| Trivial | 36 | 5 | 4 | 1 |
| Standard | 1 | 25 | 2 | 1 |
| Useful | 1 | 6 | 19 | 3 |
| Key | 1 | 1 | 6 | 18 |

## What the reader flagged

- In drawing 7, the reader judged the seven cyclicities ranked 4–10 to repeat three distance equalities in different reflections. They remain separate. A shared geometric argument alone does not tell the finder which angle and order conditions justify a substitution.
- Drawings 10 and 15 contain [seven center identifications](discovery-center-review.md) that the reader could not establish from the packet. All seven passed a separate formula check and fresh placements. The public interface groups identifications of one point under **Configuration**. The benchmark counts each identification.

## 1 · [imo-2020-p1](../../examples/imo/imo-2020-p1.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `concurrent(d, c, m)` | This is the requested meeting of the two bisectors on the symmetry axis of AB. |

## 2 · [isl-2023-g6](../../examples/isl/isl-2023-g6.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | useful | `parallel(line(A, B), line(M, X))` | The parallel through M links X to the original side AP. |
| 2 | 1 | key | `parallel(line(A, C), line(N, X))` | Together the parallels make X the image of A under the dilation from D of factor two. |
| 3 | 1 | useful | `parallel(line(M, J), line(B, L))` | The opposite secant point J gives the direction from B to the small center. |
| 4 | 1 | useful | `parallel(line(N, I), line(C, L))` | The line from N to I recovers the other center direction CL. |
| 5 | 1 | standard | `concurrent(line(C, T), line(N, X), line(P, Q))` | The dilation from A gives CT parallel to DQ and a parallelogram using midpoint C finishes. |
| 6 | 1 | useful | `concurrent(line(A, J), line(B, K), line(D, Q))` | This fixes the intersection of AJ and DQ on the unexpected line BK. |
| 7 | 1 | useful | `concurrent(line(A, B), line(I, J), line(C, K))` | The chord IJ cuts AB on the cevian CK. |
| 8 | 1 | useful | `concurrent(line(A, C), line(I, J), line(B, K))` | This gives a second way to construct IJ from the two cevians through K. |
| 9 | 1 | useful | `concurrent(line(A, I), line(C, K), line(D, P))` | It places the crossing of AI and DP on the same line as C and K. |
| 10 | 1 | trivial | `collinear(A, T, D, K, X)` | The two parallels already put X on AD and K lies on AX by construction. |

## 3 · [isl-2023-g3](../../examples/isl/isl-2023-g3.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `parallel(line(A, M), line(C, P))` | Transporting AM to C recovers a direction of the unknown interior point from the arc midpoint. |
| 2 | 1 | trivial | `parallel(line(B, M), line(D, P))` | The first parallel and the given angle CPD equal to AMB now force this direction. |
| 3 | 1 | key | `concurrent(u, v, z)` | This joins the intersection of the two extended sides to P and M as required. |
| 4 | 3 | trivial | `M = intersect(perp_bisector(C, D), circumcircle(A, C, D), on_arc(C, D, not A))` | This is precisely the construction of M on the original circle. |
| 5 | 3 | trivial | `M = intersect(perp_bisector(C, D), circumcircle(B, C, D), on_arc(C, D, not B))` | B and A select the same complementary arc of CD on that circle. |
| 6 | 3 | trivial | `O = circumcenter(A, B, D)` | A, B and D were placed on the circle centered at O. |
| 7 | 3 | trivial | `O = circumcenter(A, C, D)` | A, C and D already belong to the circle centered at O. |
| 8 | 3 | trivial | `O = circumcenter(B, C, D)` | B, C and D were selected on the circle with center O. |
| 9 | 3 | trivial | `O = circumcenter(A, B, C)` | O is the specified center of the circle carrying A, B and C. |

## 4 · [isl-2024-g3](../../examples/isl/isl-2024-g3.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | useful | `parallel(line(A, B), line(K, L))` | The parallel puts KL in perspective with AB from D and makes MD a median of MKL. |
| 2 | 1 | useful | `on(intersect(line(M, E), line(D, Q)), v)` | DQ unexpectedly cuts ME on the circle through B, M and C. |
| 3 | 1 | useful | `on(intersect(line(M, C), line(D, P)), u)` | This identifies the crossing of DP and MC using the opposite circle through A. |
| 4 | 1 | useful | `parallel(s_2, y)` | LQ has the direction of MK and supplies one side of a parallelogram. |
| 5 | 1 | key | `parallel(s_5, z)` | The second parallel makes the desired intersection the opposite vertex to M in that parallelogram. |
| 6 | 1 | standard | `concurrent(z, y, x)` | The target now follows by bisecting KL with DM and using the parallelogram diagonals. |
| 7 | 1 | standard | `concyclic(K, L, P, Q)` | The three parallels turn the cyclicity test into the tangent and chord angles at M. |
| 8 | 1 | standard | `concurrent(x, line(A, L), line(B, K))` | The diagonals of the trapezoid meet on the line joining its base midpoints. |
| 9 | 1 | trivial | `tangent(line(A, B), w)` | The tangency at M is an explicit hypothesis. |
| 10 | 1 | trivial | `on(midpoint(K, L), x)` | The dilation from D sending AB to KL sends M to this midpoint. |

## 5 · [isl-2018-g5](../../examples/isl/isl-2018-g5.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | standard | `concyclic(C, Y, reflect(F, perp_bisector(A, D)), intersect(line(C, I), perp_bisector(A, D)))` | Y is the center through C, F and the mirror of F so a doubled angle gives this circle. |
| 2 | 1 | standard | `concyclic(C, X, reflect(F, perp_bisector(B, E)), intersect(line(C, I), perp_bisector(B, E)))` | Reflecting F across y gives the same central angle chase with X as center. |
| 3 | 1 | key | `tangent(ω, u)` | The tangency of the circumcircles of XYZ and ABC is the requested conclusion. |
| 4 | 1 | trivial | `∡FCY = ∡YFC`<br>`∡FCY = ∡YFI`<br>`∡FCY = ∡ICY` | The base angles just express YC equal to YF from z and I lies on CF. |
| 5 | 1 | trivial | `∡FCX = ∡XFC`<br>`∡FCX = ∡XFI`<br>`∡FCX = ∡ICX` | X on z already gives the isosceles base angles at C and F with I on their line. |
| 6 | 1 | trivial | `∡ADZ = ∡ZAI`<br>`∡ADZ = ∡ZAD`<br>`∡ADZ = ∡IDZ` | Z on x gives ZA equal to ZD and the substitutions use the line ADI. |
| 7 | 1 | trivial | `∡BEZ = ∡ZBI`<br>`∡BEZ = ∡ZBE`<br>`∡BEZ = ∡IEZ` | Z on y gives the equal base angles over BE and I lies on BE. |
| 8 | 1 | trivial | `∡ADY = ∡YAI`<br>`∡ADY = ∡YAD`<br>`∡ADY = ∡IDY` | Y on x already makes YAD isosceles and A, D and I are collinear. |
| 9 | 1 | trivial | `∡BEX = ∡XBI`<br>`∡BEX = ∡XBE`<br>`∡BEX = ∡IEX` | The isosceles angles restate XB equal to XE from y with I on BE. |
| 10 | 1 | trivial | `on(E, s_5)` | E was chosen one third of the way from B to I. |

## 6 · [isl-2021-g5](../../examples/isl/isl-2021-g5.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 3 | trivial | `O = circumcenter(A, B, C)` | The stated circumcenter O was used to place A, B and C. |

## 7 · [isl-2023-g7](../../examples/isl/isl-2023-g7.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `collinear(H, O, K)` | The stated alignment places H on the Euler line of XYZ as required. |
| 2 | 1 | useful | `concyclic(C, B_1, A_2, Z)` | Reflection across CH makes the angle at Z recover the original angle at C. |
| 3 | 1 | key | `concyclic(B, C_1, A_3, Y)` | Reflecting back across BH identifies the angle at Y too and reveals the similarity of the triangles. |
| 4 | 1 | useful | `concyclic(C_1, H, reflect(Z, perp_bisector(C, C_1)), intersect(l_a, perp_bisector(C, C_1)))` | Undoing the double angle at the mirror crossing reveals HZ equal to HC_1 and hence HC. |
| 5 | 1 | trivial | `concyclic(C_2, H, reflect(Z, perp_bisector(C, C_2)), intersect(l_b, perp_bisector(C, C_2)))` | The same reflection criterion gives HZ equal to HC_2 which is again HC. |
| 6 | 1 | useful | `concyclic(B_3, H, reflect(Y, perp_bisector(B, B_3)), intersect(l_c, perp_bisector(B, B_3)))` | The reflected angle on the line through B_3 encodes HY equal to HB. |
| 7 | 1 | trivial | `concyclic(B_1, H, reflect(Y, perp_bisector(B, B_1)), intersect(l_a, perp_bisector(B, B_1)))` | Replacing HB_3 by HB_1 leaves the preceding equality HY equal to HB unchanged. |
| 8 | 1 | useful | `concyclic(A_2, H, reflect(X, perp_bisector(A, A_2)), intersect(l_b, perp_bisector(A, A_2)))` | The mirror across CH combines with HA_2 equal to HA to give HX equal to HA. |
| 9 | 1 | trivial | `concyclic(A_3, H, reflect(X, perp_bisector(A, A_3)), intersect(l_c, perp_bisector(A, A_3)))` | The mirror across BH gives the same HX equal to HA through A_3. |
| 10 | 1 | trivial | `concyclic(C_1, H, reflect(Z, perp_bisector(B, B_1)), intersect(l_a, perp_bisector(B, B_1)))` | Changing the mirror through H leaves the criterion HZ equal to HC_1 unchanged. |

## 8 · [isl-2017-g7](../../examples/isl/isl-2017-g7.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `concyclic(I, I_a, I_c, Y)` | It puts I on the circle through Y and the shared chord endpoints and opens the arc midpoint approach. |
| 2 | 1 | useful | `concyclic(I, I_b, I_d, X)` | The other external center X lies on the companion circle through I, I_b and I_d. |
| 3 | 1 | standard | `I_cY = I_aY` | Y lies on the line of centers perpendicular to the common chord I_a I_c at its midpoint. |
| 4 | 1 | standard | `I_dX = I_bX` | The homothety center X lies on the perpendicular bisector of the common chord I_b I_d. |
| 5 | 1 | standard | `on(Y, bisector(I_a, I, C))` | Equal chords at Y now give an arc midpoint bisector with I_c on ray IC. |
| 6 | 1 | trivial | `on(Y, bisector(I_c, I, A))` | Rays II_c and II_a are just IC and IA in the preceding bisector. |
| 7 | 1 | standard | `on(X, bisector(I_b, I, D))` | The equal chords from X similarly bisect the angle at I with I_d on ID. |
| 8 | 1 | trivial | `on(X, bisector(D, I, B))` | Substituting ray IB for II_b gives the same angle bisector. |
| 9 | 1 | standard | `perpendicular(s_1, s_2)` | The target follows from those bisectors since angles AIB and CID sum to a straight angle. |
| 10 | 1 | standard | `perpendicular(line(A, C), line(I_b, I_d))` | Pitot gives matching contact distances from A for the two incircles along AC. |

## 9 · [isl-2022-g3](../../examples/isl/isl-2022-g3.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `concurrent(x, y, z)` | The two new tangents meet on CD exactly as requested. |
| 2 | 1 | useful | `OP = OQ` | This exposes the symmetry of P and Q about the perpendicular bisector of AB. |
| 3 | 1 | standard | `∡DAC = ∡DBC`<br>`∡DAC = ∡DQA`<br>`∡DAC = ∡DQB`<br>`∡DAC = ∡QPC`<br>`∡DAC = ∡APC`<br>`∡DAC = ∡BPC`<br>`∡DAC = ∡DQP`<br>`∡DAC = ∡DBM`<br>`∡DAC = ∡NAC` | The common chord DC and the two tangent and chord angle equalities connect the end angles. Link 3 · QB is the same direction as QA in the preceding angle. Link 5 · PA replaces PQ on the same line through P. Link 6 · PB and PA give the same ray at P. Link 7 · QP just replaces QA in the angle at Q. Link 8 · BM is already on BC in the angle DBC. Link 9 · AN and AD are the same ray at A. |
| 4 | 1 | trivial | `on(A, s_1)` | A lies between Q and P by the given order. |
| 5 | 1 | trivial | `on(B, s_1)` | The stipulated order already places B on QP. |
| 6 | 3 | trivial | `O = circumcenter(A, B, D)` | A, B and D were placed on the circle with center O. |
| 7 | 3 | trivial | `O = circumcenter(A, C, D)` | A, C and D already lie on the given circle centered at O. |
| 8 | 3 | trivial | `O = circumcenter(B, C, D)` | The original circle centered at O carries B, C and D. |
| 9 | 3 | trivial | `O = circumcenter(A, B, C)` | The initial circle through A, B and C has center O by construction. |

## 10 · [isl-2018-g2](../../examples/isl/isl-2018-g2.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `concyclic(A, P, X, Y)` | This resolves the requested cyclicity across the two rays through P. |
| 2 | 1 | standard | `∡BCA = ∡ABC`<br>`∡BCA = ∡ABM`<br>`∡BCA = ∡MCA`<br>`∡BCA = ∡BAP`<br>`∡BCA = ∡PAC` | The base angles carry over to the two angles at A by the parallel through P. Link 1 · Equal base angles express the given AB equal to AC. Link 2 · BM is the base ray BC in that isosceles triangle. Link 3 · CM and CB are identical rays. |
| 3 | 1 | trivial | `on(B, s_2)` | The problem places B between P and X. |
| 4 | 1 | trivial | `on(C, s_3)` | C is already required to lie on PY. |
| 5 | 3 | standard | `M = foot(A, B, C)` | The median from the apex of the isosceles triangle is its altitude. |
| 6 | 3 | standard | `M = kimberling(B, C, A, 115)` | The listed coincidence puts center 115 at the base foot in this symmetric drawing. |
| 7 | 3 | standard | `M = kimberling(B, C, A, 116)` | The coincidence for center 116 concerns the fixed base midpoint independently of the rays. |
| 8 | 3 | standard | `M = kimberling(B, C, A, 11)` | The incircle and nine point circle of this isosceles triangle touch at the base midpoint. |
| 9 | 3 | standard | `M = kimberling(B, C, A, 122)` | Center 122 gives another specialization on the symmetry axis independent of the angle condition. |
| 10 | 3 | standard | `M = kimberling(B, C, A, 123)` | The identity for center 123 concerns the isosceles base without using either movable endpoint. |

## 11 · [isl-2016-g4](../../examples/isl/isl-2016-g4.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | useful | `on(intersect(line(C, J), line(A, E)), w)` | It identifies the second cut of the symmetry axis by the target circle using CJ. |
| 2 | 1 | key | `concyclic(B, D, E, J)` | The reflected incenter belongs to the required circle through B, D and E. |
| 3 | 1 | standard | `concyclic(I, J, reflect(D, perp_bisector(E, B)), intersect(line(B, I), perp_bisector(E, B)))` | The mirror swaps E and B on the known circle and DE bisects the lines DB and DJ. |
| 4 | 1 | standard | `concyclic(A, J, reflect(E, perp_bisector(B, D)), intersect(line(A, I), perp_bisector(B, D)))` | Swapping B and D on the circle reduces the reflected angle to the base angle via AI and BI. |
| 5 | 1 | standard | `BE = CE`<br>`BE = EJ` | On the established circle DE bisects the chord angle at D so EB and EJ agree. Link 1 · E is on the symmetry axis of BC. |
| 6 | 1 | trivial | `BI = CI`<br>`BI = CJ` | Symmetry gives BI equal to CI and the mirror fixing C gives CI equal to CJ. |
| 7 | 1 | useful | `on(midpoint(B, J), line(C, I))` | The reflection leads to a new median through C in triangle BCJ. |
| 8 | 1 | standard | `∡BCA = ∡ABC`<br>`∡BCA = ∡BIC`<br>`∡BCA = ∡BCD`<br>`∡BCA = ∡DIC`<br>`∡BCA = ∡AED`<br>`∡BCA = ∡IED`<br>`∡BCA = ∡CJD`<br>`∡BCA = ∡AIJ`<br>`∡BCA = ∡IJA`<br>`∡BCA = ∡ICJ`<br>`∡BCA = ∡EIJ` | Incenter angles, perpendicular pairs and the reflection at AC give the base angle in several places. Link 1 · These are the base angles of the given isosceles triangle. Link 3 · CD lies along CA. Link 4 · ID and IB give the same directed line in the angle BIC. Link 6 · EI merely replaces EA on the axis. Link 7 · Reflection in AC reverses CID to give the already listed DIC. Link 8 · The pair AI and IJ is parallel to EA and ED respectively. Link 9 · The base angle at J repeats that at I under reflection in AC. Link 11 · IE and IA are the same directed line for this angle. |
| 9 | 2 | standard | `on(C, bisector(J, I, E))` | The preceding EIJ angle and the incenter half angle at C give the internal bisector. |
| 10 | 2 | trivial | `∡BIA = ∡AIC`<br>`∡BIA = ∡DIA`<br>`∡BIA = ∡BIE`<br>`∡BIA = ∡DIE`<br>`∡BIA = ∡EIC`<br>`∡BIA = ∡CJA`<br>`∡BIA = ∡CIJ`<br>`∡BIA = ∡AJD`<br>`∡BIA = ∡IJC` | Axis symmetry, the preceding bisector and the mirror swapping I and J already give all these angles. |

## 12 · [isl-2022-g1](../../examples/isl/isl-2022-g1.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `concyclic(P, Q, R, S)` | This is the desired circle through all four outer intersections. |
| 2 | 1 | useful | `concyclic(C, D, Q, S)` | The companion circle converts the question into a relation involving the two secants through T. |
| 3 | 1 | trivial | `DE = BC` | Equal lengths BC and DE are given explicitly. |
| 4 | 1 | standard | `∡TBD = ∡BDT`<br>`∡TBD = ∡TCE`<br>`∡TBD = ∡CET`<br>`∡TBD = ∡QCE`<br>`∡TBD = ∡BDS` | The congruent triangles TBC and TDE give equal rotation angles at T and hence matching base angles. Link 1 · TB equal to TD already makes these the base angles. Link 3 · TC equal to TE lets CET replace TCE directly. Link 4 · CQ is along CT in the angle TCE. Link 5 · DS replaces DT in the base angle BDT. |
| 5 | 1 | standard | `∡TBC = ∡TDE`<br>`∡TBC = ∡SDE` | The two triangles TBC and TDE match by their three given side lengths. Link 2 · DS is along DT and repeats the angle at D. |
| 6 | 2 | trivial | `∡TBA = ∡AET`<br>`∡TBA = ∡TBP`<br>`∡TBA = ∡TBQ`<br>`∡TBA = ∡RET`<br>`∡TBA = ∡SET` | These are the prescribed angles at B and E with substitutions on AB and AE. |

## 13 · [isl-2024-g6](../../examples/isl/isl-2024-g6.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | useful | `concyclic(A, X, U, J)` | The first circle connects AJ to the excenter angle at U using the tangency point X. |
| 2 | 1 | key | `concyclic(A, Y, V, J)` | The companion circle through Y and V allows both tangent angles to be transported to A. |
| 3 | 1 | standard | `YJ = XJ` | The angle bisector TJ swaps the equal tangent segments from T by reflection. |
| 4 | 1 | trivial | `YT = XT` | These are tangent lengths from the same point T. |
| 5 | 1 | trivial | `perpendicular(line(T, J), line(L, X))` | The preceding two distance equalities already put T and J on the perpendicular bisector of XY. |
| 6 | 1 | useful | `∡ULJ = ∡VLJ`<br>`∡ULJ = ∡JAT`<br>`∡ULJ = ∡BLJ`<br>`∡ULJ = ∡CLJ` | The angle involving LJ on the base unexpectedly transfers to AT and AJ. Link 1 · LV and LU give the same directed line. Link 3 · LB is already the base line LU. Link 4 · LC merely substitutes another point of the same base. |
| 7 | 1 | key | `∡ALX = ∡ALY`<br>`∡ALX = ∡AJT` | Since TJ is normal to LX the second equality makes AJ normal to the external bisector AL. Link 1 · X and Y lie on the same line through L by construction. |
| 8 | 1 | trivial | `on(Y, s_2)` | Y is the nearer crossing on the constructed secant LX in this drawing. |
| 9 | 2 | standard | `∠UVJ = ∠BVJ`<br>`∠UVJ = ∠CVJ`<br>`∠UVJ = ∠YAJ` | The circle AYVJ and the exterior bisector at V give the angle at A. Link 1 · VB and VU are the same ray in this drawing. Link 2 · VC and VU are likewise the same ray. |
| 10 | 2 | standard | `∡VAL = ∡LAU` | The paired circles and reflection in TJ make AJ a bisector of VAU and AL is perpendicular to AJ. |

## 14 · [isl-2016-g1](../../examples/isl/isl-2016-g1.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | useful | `parallel(line(B, X), line(F, D))` | The new direction BX links the parallelogram to the opposite line FD. |
| 2 | 1 | trivial | `parallel(line(C, A), line(D, X))` | The given angles DAC and EDA give ED parallel to AC and EX already has this direction. |
| 3 | 1 | useful | `parallel(line(intersect(line(B, D), line(C, A)), intersect(line(A, D), line(B, F))), line(B, A))` | The auxiliary crossings on BD and BF produce a nonobvious parallel to BA. |
| 4 | 1 | useful | `concurrent(line(B, M), line(A, E), line(F, D))` | It places the intersection of the extensions of AE and FD on BM. |
| 5 | 1 | key | `parallel(s_2, f)` | Together with DX parallel to AF this makes AFXD a parallelogram and locates a target line. |
| 6 | 1 | key | `concurrent(b, e, f)` | The three prescribed lines through D, M and X meet as requested. |
| 7 | 1 | useful | `concyclic(B, C, F, D, X)` | It identifies D and X on the same circle of diameter CF that already carries B. |
| 8 | 1 | trivial | `on(D, s_5)` | The parallel through X already identifies DX with EX and D lies between the endpoints. |
| 9 | 2 | standard | `BD = CD`<br>`BD = AD`<br>`BD = EM`<br>`BD = FX` | The equal chords of the cyclic trapezoid and the symmetry of DX about the diameter through M give the lengths. Link 2 · AD and CD are already equal by the given isosceles triangle. Link 4 · The parallelogram AFXD already gives FX equal to AD. |
| 10 | 3 | trivial | `M = circumcenter(B, C, F)` | CF is the diameter through its midpoint M since FBC is a right angle. |

## 15 · [isl-2020-g5](../../examples/isl/isl-2020-g5.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | trivial | `parallel(line(L, M), line(K, N))` | LM and KN are opposite sides of the stipulated rhombus. |
| 2 | 1 | useful | `concurrent(line(A, B), line(L, N), line(C, D))` | The diagonal LN passes through the distant intersection of AB and CD. |
| 3 | 1 | useful | `concurrent(line(A, D), line(B, C), line(K, M))` | The other diagonal locates the remaining opposite side intersection of the cyclic quadrilateral. |
| 4 | 1 | trivial | `KL = LM`<br>`KL = MN`<br>`KL = KN` | All three links restate the equal sides of the given rhombus. |
| 5 | 1 | standard | `perpendicular(line(L, N), line(K, M))` | These are the perpendicular diagonals of a rhombus. |
| 6 | 3 | standard | `N = kimberling(K, L, M, 148)` | The listed coincidence puts center 148 at the reflection of L in KM in this isosceles drawing. |
| 7 | 3 | standard | `N = kimberling(K, L, M, 149)` | The reported center 149 identifies the opposite vertex determined by completing the rhombus on KL and LM. |
| 8 | 3 | standard | `N = kimberling(K, L, M, 150)` | The reported point for center 150 is the mirror of L independently of the four incircles. |
| 9 | 3 | trivial | `O = circumcenter(A, B, D)` | A, B and D are placed on the same original circle with center O. |
| 10 | 3 | trivial | `O = circumcenter(A, C, D)` | A, C and D are on that same circle centered at O. |

## 16 · [isl-2023-g4](../../examples/isl/isl-2023-g4.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `concurrent(s, t, a)` | The tangent at P meets BS on the internal bisector as required. |
| 2 | 1 | standard | `collinear(S, L, P)` | The angle BPL equals BDL and the parallel through D and equal chords SB and SC give BPS. |
| 3 | 1 | useful | `concurrent(l, line(C, P), line(S, E))` | The crossing of CP with the horizontal through D is unexpectedly on SE. |
| 4 | 1 | standard | `perpendicular(a, line(A, S))` | The midpoint of the arc through A gives the external bisector AS. |
| 5 | 3 | trivial | `S = intersect(perp_bisector(B, C), circumcircle(B, C, P), on_arc(B, C, P))` | P is on the same arc of the original circle as A in this drawing. |
| 6 | 3 | trivial | `S = intersect(perp_bisector(B, C), circumcircle(B, C, E), on_arc(B, C, not E))` | E lies on the opposite arc of the very circle used to construct S. |
| 7 | 3 | trivial | `S = intersect(perp_bisector(B, C), circumcircle(A, B, C), on_arc(B, C, A))` | This is the given arc midpoint construction with A selecting its arc. |

## 17 · [isl-2020-g8](../../examples/isl/isl-2020-g8.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | standard | `on(intersect(line(B, U), line(C, V)), Γ)` | Reflecting the center line directions in the two chord bisectors gives twice the incenter angle modulo a straight angle. |
| 2 | 1 | key | `concurrent(line(I, X), line(C, Q), line(B, P))` | The common chord lines BP and CQ locate the radical center on IX and identify IX with the common tangent. |
| 3 | 1 | key | `collinear(A, X, Y)` | This puts the ray intersection X on the requested line through A and the tangent intersection Y. |
| 4 | 1 | standard | `concyclic(P, M, Q, N)` | Equal powers at X on the established radical axis give the cyclicity by the secant products. |
| 5 | 1 | standard | `concyclic(C, V, reflect(N, perp_bisector(C, I)), intersect(line(A, C), perp_bisector(C, I)))` | V is the center through C, N and the mirror of N so the central angle doubles the chord angle. |
| 6 | 1 | useful | `concurrent(m, line(B, C), line(M, N))` | The line of centers passes through the crossing of BC and MN. |
| 7 | 1 | standard | `concyclic(B, U, reflect(M, perp_bisector(B, I)), intersect(line(A, B), perp_bisector(B, I)))` | U is the center through B, M and the reflection of M and the mirror gives the doubled angle. |
| 8 | 1 | trivial | `on(X, radical_axis(ω_B, ω_C))` | The cyclicity of P, M, Q and N already equates the two powers at X. |
| 9 | 1 | trivial | `tangent(line(I, X), ω_B)` | The radical axis through the tangency point I is the common tangent. |
| 10 | 1 | trivial | `tangent(line(I, X), ω_C)` | Tangency of the circles at I gives this same tangent for the other circle. |

## 18 · [isl-2019-g3](../../examples/isl/isl-2019-g3.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `concyclic(P, Q, P_1, Q_1)` | This establishes the target circle through the four points on the two extended rays. |
| 2 | 1 | trivial | `on(A_1, qq)` | Q_1 was explicitly chosen beyond A_1 on the ray from Q. |
| 3 | 1 | trivial | `on(B_1, pp)` | P_1 was required to lie beyond B_1 on the ray from P. |

## 19 · [isl-2016-g5](../../examples/isl/isl-2016-g5.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `on(intersect(line(A, P), line(D, K)), ω)` | The second altitude intersection fixes the direction of DK and connects K to the Euler line foot. |
| 2 | 1 | standard | `on(intersect(line(O, H), line(A, S)), ω)` | The diameter from A ends on OH since AD is perpendicular to OH at D. |
| 3 | 1 | standard | `concyclic(A, S, reflect(Y, perp_bisector(A, D)), intersect(line(A, C), perp_bisector(A, D)))` | The mirror fixes S so the angle at S for A and the reflected Y is a doubled chord angle. |
| 4 | 1 | standard | `concyclic(A, S, reflect(X, perp_bisector(A, D)), intersect(line(A, B), perp_bisector(A, D)))` | Reflecting X instead gives the same central angle chase on the other secant through A. |
| 5 | 1 | key | `MK = PK` | This is the required equidistance of the circumcenter K from the two base points. |
| 6 | 1 | useful | `on(midpoint(S, M), e)` | Combining the antipode on OH with the centroid on AM puts the midpoint of SM on the Euler line. |
| 7 | 1 | trivial | `on(H, s_2)` | The orthocenter of the given acute triangle lies on altitude segment AP. |
| 8 | 2 | standard | `∡XKS = ∡BOC` | Doubling the base angle of isosceles SXY at K gives the central angle over BC modulo a straight angle. |
| 9 | 2 | trivial | `∡SKY = ∡BOC` | The equal chords XS and SY at center K give the same angle again. |
| 10 | 2 | standard | `∡SYK = ∡BOM` | The base angle in SKY matches the half angle at O by the central angle relation and OM bisecting BOC. |

## 20 · [isl-2018-g6](../../examples/isl/isl-2018-g6.geo)

No shown facts.
