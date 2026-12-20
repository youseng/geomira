# Final simulated reading of the seeded panel

An independent reader rated the first ten cards in each of the same twenty drawings as the [first panel](discovery-panel.md), or all cards when fewer were available. The [frozen protocol](discovery-metrics.md) chose the drawings with seed 41207 on [the review checkpoint](https://github.com/youseng/geomira/commit/d9b4999d60f35907800135111ee40214f8494918). The reader had the figure source and the ordered statements only. We joined the tiers to the ratings afterward. These are simulated judgments, with one rating per card.

All 32 trivial and 35 standard cards above tier 3 appear below with their original ranks and reasons. The [second panel](discovery-panel-followup.md) preserves the earlier judgments, including the center questions checked separately.

## Counts

<!-- prettier-ignore -->
| Tier | Cards | Trivial | Standard | Useful | Key |
| --- | --- | --- | --- | --- | --- |
| 1 | 116 | 25 | 32 | 33 | 26 |
| 2 | 14 | 7 | 3 | 3 | 1 |
| 3 | 25 | 17 | 8 | 0 | 0 |
| 4 | 0 | 0 | 0 | 0 | 0 |
| Total | 155 | 49 | 43 | 36 | 27 |

The reader also marked 27 routine links in 8 mixed cards. For 9 of the 20 drawings, the list was identical to the first panel. Of the 155 cards, 117 also appeared with the same wording on the same drawing in the earlier top ten. Both the results and the reader can vary across the two panels.

## How much did independent readers agree?

The [full archive reading](discovery-readings/README.md) also covered these 130 tier 1 and 2 cards. We matched the drawing, position and exact sequence of links in each card. Readers agreed on the four-way label for 115 of 130 cards. They agreed on whether a card was useful or key for 123 of 130. Rows give the archive reading and columns give the final panel. Only the confirmed matches are included.

<!-- prettier-ignore -->
| Archive / panel | Trivial | Standard | Useful | Key |
| --- | --- | --- | --- | --- |
| Trivial | 31 | 5 | 0 | 0 |
| Standard | 1 | 26 | 3 | 0 |
| Useful | 0 | 3 | 31 | 0 |
| Key | 0 | 1 | 2 | 27 |

## Checks requested by the reader

The reader could not verify seven Kimberling centers from the supplied text alone. Drawings 10 and 15 present exactly the same claims as in the preceding reading. The [independent center calculations](discovery-center-review.md#rechecking-the-final-panel) checked those indices again with fresh placements.

## 1 · [imo-2020-p1](../../examples/imo/imo-2020-p1.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `concurrent(d, c, m)` | The common point of the two bisectors on the symmetry axis settles the problem. |

## 2 · [isl-2023-g6](../../examples/isl/isl-2023-g6.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `parallel(line(A, B), line(M, X))` | The parallel through the doubled point M suggests locating X by dilation from D. |
| 2 | 1 | key | `parallel(line(A, C), line(N, X))` | The second parallel pins X down as the reflection of D in A. |
| 3 | 1 | useful | `parallel(line(M, J), line(B, L))` | The line from M to the opposite secant point picks up the direction of BL. |
| 4 | 1 | useful | `parallel(line(N, I), line(C, L))` | The matching direction through N links I to the other base vertex and the circle center. |
| 5 | 1 | standard | `concurrent(line(C, T), line(N, X), line(P, Q))` | The dilation sending T to D and C to Q gives the requisite offset on PQ. |
| 6 | 1 | useful | `concurrent(line(A, J), line(B, K), line(D, Q))` | The intersection of AJ with DQ unexpectedly lies on the line from B to K. |
| 7 | 1 | useful | `concurrent(line(A, B), line(I, J), line(C, K))` | The common chord IJ cuts AB at the point picked out by CK. |
| 8 | 1 | useful | `concurrent(line(A, C), line(I, J), line(B, K))` | The other trace of IJ on the triangle supplies the corresponding line from B. |
| 9 | 1 | useful | `concurrent(line(A, I), line(C, K), line(D, P))` | The point where DP cuts AI gives a second description of the line CK. |
| 10 | 1 | standard | `collinear(A, T, D, K, X)` | The two initial parallels put X on AD by the factor two dilation and K already lies on AX. |

## 3 · [isl-2023-g3](../../examples/isl/isl-2023-g3.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | useful | `parallel(line(A, M), line(C, P))` | The angle conditions turn CP into a parallel to the chord through the arc midpoint and A. |
| 2 | 1 | standard | `parallel(line(B, M), line(D, P))` | The equal angles CPD and AMB transfer the preceding parallel to DP and BM. |
| 3 | 1 | key | `concurrent(u, v, z)` | The intersection of the two extended sides is on PM as required. |
| 4 | 3 | trivial | `M = intersect(perp_bisector(C, D), circumcircle(A, C, D), on_arc(C, D, not A))` | The circle through ACD is the original circle used to choose M. |
| 5 | 3 | trivial | `M = intersect(perp_bisector(C, D), circumcircle(B, C, D), on_arc(C, D, not B))` | B and A select the same opposite arc of the original circle. |
| 6 | 3 | trivial | `O = circumcenter(A, B, D)` | A, B and D are already on the circle centered at O. |
| 7 | 3 | trivial | `O = circumcenter(A, C, D)` | A, C and D lie on the given circle about O. |
| 8 | 3 | trivial | `O = circumcenter(B, C, D)` | B, C and D also lie on that circle about O. |
| 9 | 3 | trivial | `O = circumcenter(A, B, C)` | O is the given center for the three vertices A, B and C. |

## 4 · [isl-2024-g3](../../examples/isl/isl-2024-g3.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | useful | `parallel(line(A, B), line(K, L))` | This parallel makes K and L corresponding images of A and B under a dilation from D. |
| 2 | 1 | standard | `on(intersect(line(M, E), line(D, Q)), v)` | The inscribed angle on AME and the rotation from DE to DQ give the angle at B on v. |
| 3 | 1 | standard | `on(intersect(line(M, C), line(D, P)), u)` | The angle from MC to DP similarly reduces to the inscribed angle at A on u. |
| 4 | 1 | key | `parallel(s_2, y)` | The line LQ supplies a side parallel to MK in the prospective parallelogram. |
| 5 | 1 | key | `parallel(s_5, z)` | The second parallel completes the parallelogram with adjacent sides MK and ML. |
| 6 | 1 | key | `concurrent(z, y, x)` | The opposite vertex lies on MD and gives the requested concurrence. |
| 7 | 1 | standard | `concyclic(K, L, P, Q)` | The new parallels reduce this cyclicity to the tangent and chord angles at M on w. |
| 8 | 1 | standard | `concurrent(x, line(A, L), line(B, K))` | The crossed sides of the trapezoid meet on the line through D and the base midpoint. |
| 9 | 1 | trivial | `tangent(line(A, B), w)` | Tangency at M is part of the pentagon assumptions. |
| 10 | 1 | standard | `on(midpoint(K, L), x)` | The dilation from D taking AB to KL sends M to the midpoint of KL. |

## 5 · [isl-2018-g5](../../examples/isl/isl-2018-g5.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | standard | `concyclic(C, Y, reflect(F, perp_bisector(A, D)), intersect(line(C, I), perp_bisector(A, D)))` | Reflecting F across x transfers the base angles of the isosceles triangle CYF to a cyclic angle pair. |
| 2 | 1 | standard | `concyclic(C, X, reflect(F, perp_bisector(B, E)), intersect(line(C, I), perp_bisector(B, E)))` | Reflection across y gives the same cyclic angle test using XC equal to XF. |
| 3 | 1 | key | `tangent(ω, u)` | Tangency of the two circumcircles is precisely the requested conclusion. |
| 4 | 1 | trivial | `∡FCY = ∡YFC`<br>`∡FCY = ∡YFI`<br>`∡FCY = ∡ICY` | Reflection in z exchanges C and F while fixing Y and the line CI. |
| 5 | 1 | trivial | `∡FCX = ∡XFC`<br>`∡FCX = ∡XFI`<br>`∡FCX = ∡ICX` | The bisector z exchanges C and F and fixes X, with I on CF. |
| 6 | 1 | trivial | `∡ADZ = ∡ZAI`<br>`∡ADZ = ∡ZAD`<br>`∡ADZ = ∡IDZ` | The symmetry in x exchanges A and D and fixes Z, with I on AD. |
| 7 | 1 | trivial | `∡BEZ = ∡ZBI`<br>`∡BEZ = ∡ZBE`<br>`∡BEZ = ∡IEZ` | Z is fixed by the reflection interchanging B and E on the line BI. |
| 8 | 1 | trivial | `∡ADY = ∡YAI`<br>`∡ADY = ∡YAD`<br>`∡ADY = ∡IDY` | Reflection in x fixes Y and swaps A and D on AI. |
| 9 | 1 | trivial | `∡BEX = ∡XBI`<br>`∡BEX = ∡XBE`<br>`∡BEX = ∡IEX` | Reflection in y fixes X and swaps the endpoints B and E on BI. |
| 10 | 1 | trivial | `on(E, s_5)` | E was chosen one third of the way along BI. |

## 6 · [isl-2021-g5](../../examples/isl/isl-2021-g5.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 3 | trivial | `O = circumcenter(A, B, C)` | A, B and C are explicitly placed on the circle with center O. |

## 7 · [isl-2023-g7](../../examples/isl/isl-2023-g7.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `collinear(H, O, K)` | H lies on the Euler line of the reflected triangle as requested. |
| 2 | 1 | useful | `concyclic(C, B_1, A_2, Z)` | Z lands on the reflection of the original circumcircle across CH. |
| 3 | 1 | useful | `concyclic(B, C_1, A_3, Y)` | Y likewise belongs to the reflected circumcircle across BH. |
| 4 | 1 | useful | `concyclic(C_1, H, reflect(Z, perp_bisector(C, C_1)), intersect(l_a, perp_bisector(C, C_1)))` | Undoing the reflection reveals the unexpected equal distances from H to Z and C₁. |
| 5 | 1 | standard | `concyclic(C_2, H, reflect(Z, perp_bisector(C, C_2)), intersect(l_b, perp_bisector(C, C_2)))` | The preceding distance to Z also equals HC₂ and reflection across AH gives this circle. |
| 6 | 1 | useful | `concyclic(B_3, H, reflect(Y, perp_bisector(B, B_3)), intersect(l_c, perp_bisector(B, B_3)))` | The reflected angle test now reveals HY equal to HB₃. |
| 7 | 1 | standard | `concyclic(B_1, H, reflect(Y, perp_bisector(B, B_1)), intersect(l_a, perp_bisector(B, B_1)))` | B₁ has the same distance to H as B₃, so the isosceles angle test works on the other line. |
| 8 | 1 | useful | `concyclic(A_2, H, reflect(X, perp_bisector(A, A_2)), intersect(l_b, perp_bisector(A, A_2)))` | This circle encodes the remaining radius identity HX equal to HA₂. |
| 9 | 1 | standard | `concyclic(A_3, H, reflect(X, perp_bisector(A, A_3)), intersect(l_c, perp_bisector(A, A_3)))` | Replacing A₂ by the equally distant A₃ transfers the reflection argument to the other side. |
| 10 | 1 | standard | `concyclic(C_1, H, reflect(Z, perp_bisector(B, B_1)), intersect(l_a, perp_bisector(B, B_1)))` | The same base angles at C₁ and Z can be reflected across CH through H. |

## 8 · [isl-2017-g7](../../examples/isl/isl-2017-g7.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `concyclic(I, I_a, I_c, Y)` | Putting Y on the circle through I and the opposite incenters converts its direction into an inscribed angle. |
| 2 | 1 | key | `concyclic(I, I_b, I_d, X)` | The corresponding circle for X gives the second angle needed at I. |
| 3 | 1 | standard | `I_cY = I_aY` | The external center of similitude lies on the perpendicular bisector of the common chord through the two incenters. |
| 4 | 1 | standard | `I_dX = I_bX` | The line of centers through X bisects the other common chord perpendicularly. |
| 5 | 1 | key | `perpendicular(s_1, s_2)` | The perpendicular directions from I give the required right angle. |
| 6 | 1 | standard | `perpendicular(line(A, C), line(I_b, I_d))` | Equal tangent lengths in the quadrilateral make the two incircles touch AC at the same point. |
| 7 | 1 | standard | `perpendicular(line(B, D), line(I_a, I_c))` | The analogous tangent length calculation places both contact points on BD together. |
| 8 | 2 | trivial | `collinear(I, D, I_d)` | I and the incenter of CDA both lie on the internal angle bisector at D. |
| 9 | 2 | trivial | `collinear(I, C, I_c)` | The quadrilateral and BCD share their internal angle bisector at C. |
| 10 | 2 | trivial | `collinear(I, B, I_b)` | The two incenters at B lie on the same angle bisector by definition. |

## 9 · [isl-2022-g3](../../examples/isl/isl-2022-g3.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `concurrent(x, y, z)` | The tangents at A and B meet on CD as required. |
| 2 | 1 | useful | `OP = OQ` | The centers of the segments PQ and AB coincide by this unexpected symmetry about the perpendicular bisector. |
| 3 | 1 | standard | `∡DAC = ∡DBC`<br>`∡DAC = ∡DQA`<br>`∡DAC = ∡DQB`<br>`∡DAC = ∡QPC`<br>`∡DAC = ∡APC`<br>`∡DAC = ∡BPC`<br>`∡DAC = ∡DQP`<br>`∡DAC = ∡DBM`<br>`∡DAC = ∡NAC` | The common chord DC and the two tangent angles link the angles at A and B to those at Q and P. Link 3 · QB gives the same direction as QA. Link 5 · PA simply replaces PQ along the given line. Link 6 · PB is another name for the ray PQ. Link 7 · QP repeats the direction of QA. Link 8 · BM repeats BC in the first inscribed angle. Link 9 · AN is already the ray AD. |
| 4 | 1 | trivial | `on(A, s_1)` | A is between Q and P in the stated order. |
| 5 | 1 | trivial | `on(B, s_1)` | B is also between Q and P by assumption. |
| 6 | 3 | trivial | `O = circumcenter(A, B, D)` | A, B and D were placed on the circle about O. |
| 7 | 3 | trivial | `O = circumcenter(A, C, D)` | The given circle about O passes through A, C and D. |
| 8 | 3 | trivial | `O = circumcenter(B, C, D)` | B, C and D are points on the same initial circle. |
| 9 | 3 | trivial | `O = circumcenter(A, B, C)` | O is already the center for the vertices A, B and C. |

## 10 · [isl-2018-g2](../../examples/isl/isl-2018-g2.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `concyclic(A, P, X, Y)` | The cyclicity joins both constructed points to A and P and settles the problem. |
| 2 | 1 | standard | `∡BCA = ∡ABC`<br>`∡BCA = ∡ABM`<br>`∡BCA = ∡MCA`<br>`∡BCA = ∡BAP`<br>`∡BCA = ∡PAC` | The parallel through A carries the two equal base angles to the angles involving AP. Link 1 · The two base angles agree by the defining isosceles symmetry. Link 2 · BM is the same ray as BC in that base angle. Link 3 · CM and CB are identical rays. |
| 3 | 1 | trivial | `on(B, s_2)` | B lies on PX by the given order. |
| 4 | 1 | trivial | `on(C, s_3)` | The construction places C between P and Y. |
| 5 | 3 | trivial | `M = foot(A, B, C)` | A was placed on the perpendicular bisector through M. |
| 6 | 3 | standard | `M = kimberling(B, C, A, 115)` | The asserted center coincidence singles out the base midpoint on the isosceles symmetry axis. |
| 7 | 3 | standard | `M = kimberling(B, C, A, 116)` | This second center also specializes to the foot on BC in the symmetric triangle. |
| 8 | 3 | standard | `M = kimberling(B, C, A, 11)` | The incircle and nine point circle both touch BC at M, identifying the Feuerbach point. |
| 9 | 3 | standard | `M = kimberling(B, C, A, 122)` | This is another special center falling at the foot of the isosceles altitude. |
| 10 | 3 | standard | `M = kimberling(B, C, A, 123)` | The center identification again uses only the isosceles triangle and its base midpoint. |

## 11 · [isl-2016-g4](../../examples/isl/isl-2016-g4.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | useful | `on(intersect(line(C, J), line(A, E)), w)` | The line from C through the reflected incenter locates the second intersection of AE with the circle. |
| 2 | 1 | key | `concyclic(B, D, E, J)` | This places J on the required circumcircle through B, D and E. |
| 3 | 1 | useful | `concyclic(I, J, reflect(D, perp_bisector(E, B)), intersect(line(B, I), perp_bisector(E, B)))` | The reflection interchanging E and B connects the image of D to the reflected pair I and J on a new circle. |
| 4 | 1 | useful | `concyclic(A, J, reflect(E, perp_bisector(B, D)), intersect(line(A, I), perp_bisector(B, D)))` | The reflection interchanging B and D produces a second angle relation with AJ and the symmetry axis. |
| 5 | 1 | useful | `BE = CE`<br>`BE = EJ` | E unexpectedly serves as the circumcenter of BCJ. Link 1 · E lies on the isosceles symmetry axis of BC. |
| 6 | 1 | trivial | `BI = CI`<br>`BI = CJ` | Isosceles symmetry gives BI equal to CI and reflection fixing C gives CI equal to CJ. |
| 7 | 1 | useful | `on(midpoint(B, J), line(C, I))` | The angle bisector from C unexpectedly cuts the segment BJ in half. |
| 8 | 1 | standard | `∡BCA = ∡ABC`<br>`∡BCA = ∡BIC`<br>`∡BCA = ∡BCD`<br>`∡BCA = ∡DIC`<br>`∡BCA = ∡AED`<br>`∡BCA = ∡IED`<br>`∡BCA = ∡CJD`<br>`∡BCA = ∡AIJ`<br>`∡BCA = ∡IJA`<br>`∡BCA = ∡ICJ`<br>`∡BCA = ∡EIJ` | The angle at I from the two base bisectors and the perpendicular pairs at E link the reflected angles. Link 1 · The base angles are equal by the assumed symmetry. Link 3 · CD is the same ray as CA. Link 4 · ID replaces IB on the same line in the incenter angle. Link 6 · EI and EA represent the same line at E. Link 8 · IJ is parallel to DE and IA lies on EA. Link 9 · Reflection in AC simply exchanges I and J in the preceding angle. Link 11 · IE and IA are collinear. |
| 9 | 2 | standard | `on(C, bisector(J, I, E))` | The perpendicular to AC and the symmetry axis make the half angle at C reappear at I. |
| 10 | 2 | trivial | `∡BIA = ∡AIC`<br>`∡BIA = ∡DIA`<br>`∡BIA = ∡BIE`<br>`∡BIA = ∡DIE`<br>`∡BIA = ∡EIC`<br>`∡BIA = ∡CJA`<br>`∡BIA = ∡CIJ`<br>`∡BIA = ∡AJD`<br>`∡BIA = ∡IJC` | Axis symmetry, reflection in AC and the preceding bisector already give these angles on the same lines. |

## 12 · [isl-2022-g1](../../examples/isl/isl-2022-g1.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `concyclic(P, Q, R, S)` | The four required intersections lie on a single circle. |
| 2 | 1 | useful | `concyclic(C, D, Q, S)` | The second circle pairs the rays through T with C and D to give an alternate cyclic angle test. |
| 3 | 1 | trivial | `DE = BC` | The equality of BC and DE is an explicit assumption. |
| 4 | 1 | standard | `∡TBD = ∡BDT`<br>`∡TBD = ∡TCE`<br>`∡TBD = ∡CET`<br>`∡TBD = ∡QCE`<br>`∡TBD = ∡BDS` | The rotation taking triangle TBC to TDE gives equal central angles for chords BD and CE. Link 1 · The equal distances TB and TD give the base angles immediately. Link 3 · TC and TE are equal, so this repeats the other base angle at C. Link 4 · CQ runs along CT. Link 5 · DS lies on the line DT. |
| 5 | 1 | standard | `∡TBC = ∡TDE`<br>`∡TBC = ∡SDE` | The triangles TBC and TDE have three corresponding equal sides. Link 2 · Replacing DT by DS repeats the same angle on a single line. |
| 6 | 2 | trivial | `∡TBA = ∡AET`<br>`∡TBA = ∡TBP`<br>`∡TBA = ∡TBQ`<br>`∡TBA = ∡RET`<br>`∡TBA = ∡SET` | The given angle equality is repeated with points on AB and AE. |

## 13 · [isl-2024-g6](../../examples/isl/isl-2024-g6.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `concyclic(A, X, U, J)` | A circle through the excenter and A transfers the external bisector angle at U to AJ. |
| 2 | 1 | useful | `concyclic(A, Y, V, J)` | The companion circle gives an independent transfer from the other tangent at V. |
| 3 | 1 | standard | `YJ = XJ` | The bisector TJ is the symmetry axis of the two tangency points. |
| 4 | 1 | trivial | `YT = XT` | The two tangent lengths from T to the same circle agree. |
| 5 | 1 | trivial | `perpendicular(line(T, J), line(L, X))` | T and J both lie on the perpendicular bisector of XY by the two preceding equalities. |
| 6 | 1 | useful | `∡ULJ = ∡VLJ`<br>`∡ULJ = ∡JAT`<br>`∡ULJ = ∡BLJ`<br>`∡ULJ = ∡CLJ` | The angle from the base to LJ reappears between AJ and AT at the top vertex. Link 1 · U and V lie on the same line through L. Link 3 · LB is again the line LU. Link 4 · LC is also the same base line. |
| 7 | 1 | trivial | `on(Y, s_2)` | Y is the other intersection on the drawn secant from L to X. |
| 8 | 2 | key | `perpendicular(line(A, J), line(A, L))` | Perpendicularity to the external bisector makes AJ the required internal bisector line. |
| 9 | 2 | useful | `∡VAL = ∡LAU` | The external bisector for B and C also exchanges the directions toward U and V. |

## 14 · [isl-2016-g1](../../examples/isl/isl-2016-g1.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | useful | `parallel(line(B, X), line(F, D))` | The translate X produces a parallel to FD through B across the configuration. |
| 2 | 1 | useful | `parallel(line(intersect(line(B, D), line(C, A)), intersect(line(A, D), line(B, F))), line(B, A))` | The intersections on BD and AD cut off a triangle similar to DBA. |
| 3 | 1 | useful | `concurrent(line(B, M), line(A, E), line(F, D))` | The extension of FD passes through the meeting of a median of BCF and AE. |
| 4 | 1 | key | `parallel(s_2, f)` | The line FX acquires the direction of AD, locating one of the three target lines. |
| 5 | 1 | key | `concurrent(b, e, f)` | The common point of BD and EM lies on FX as required. |
| 6 | 1 | key | `concyclic(B, C, F, D, X)` | D and X both join B on the circle of diameter CF centered at M. |
| 7 | 1 | standard | `on(D, s_5)` | The given equal angles make DE parallel to AC and the parallelogram puts EX in that direction. |
| 8 | 2 | trivial | `collinear(D, E, X)` | D was just placed on the segment EX. |
| 9 | 2 | useful | `concyclic(F, E, M, X)` | Cyclicity makes the trapezoid with parallel bases FM and EX isosceles. |
| 10 | 2 | useful | `BD = CD`<br>`BD = AD`<br>`BD = EM`<br>`BD = FX` | D is the circumcenter of ABC and its radius also occurs as the trapezoid diagonals. Link 2 · The given equality AD equal to CD repeats the first radius comparison. Link 4 · FX and EM are equal diagonals of the preceding cyclic trapezoid. |

## 15 · [isl-2020-g5](../../examples/isl/isl-2020-g5.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | trivial | `parallel(line(L, M), line(K, N))` | LM and KN are opposite sides of the given rhombus. |
| 2 | 1 | useful | `concurrent(line(A, B), line(L, N), line(C, D))` | One diagonal of the rhombus passes through the external intersection of AB and CD. |
| 3 | 1 | useful | `concurrent(line(A, D), line(B, C), line(K, M))` | The other diagonal picks out the external intersection of AD and BC. |
| 4 | 1 | trivial | `KL = LM`<br>`KL = MN`<br>`KL = KN` | All four sides are equal by the rhombus assumption. |
| 5 | 1 | standard | `perpendicular(line(L, N), line(K, M))` | The diagonals of a rhombus bisect each other perpendicularly. |
| 6 | 3 | standard | `N = kimberling(K, L, M, 148)` | The claimed center specializes to the reflection of L across the midpoint of KM. |
| 7 | 3 | standard | `N = kimberling(K, L, M, 149)` | This second center of the isosceles triangle also falls at the opposite rhombus vertex. |
| 8 | 3 | standard | `N = kimberling(K, L, M, 150)` | The third identification concerns the same point on the symmetry axis of KLM. |
| 9 | 3 | trivial | `O = circumcenter(A, B, D)` | The given circle centered at O contains A, B and D. |
| 10 | 3 | trivial | `O = circumcenter(A, C, D)` | A, C and D also lie on the given circle centered at O. |

## 16 · [isl-2023-g4](../../examples/isl/isl-2023-g4.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `concurrent(s, t, a)` | The tangent meets BS on the prescribed internal angle bisector. |
| 2 | 1 | useful | `collinear(S, L, P)` | The equal chords from S and the two inscribed angle relations put P on SL. |
| 3 | 1 | useful | `concurrent(l, line(C, P), line(S, E))` | The point where CP crosses the horizontal through D also lies on the chord line SE. |
| 4 | 1 | standard | `perpendicular(a, line(A, S))` | The midpoint S of the arc containing A gives the external bisector perpendicular to the internal one. |
| 5 | 3 | trivial | `S = intersect(perp_bisector(B, C), circumcircle(B, C, P), on_arc(B, C, P))` | P belongs to the original circle on the same arc of BC as S. |
| 6 | 3 | trivial | `S = intersect(perp_bisector(B, C), circumcircle(B, C, E), on_arc(B, C, not E))` | E is on the opposite arc of that very circle, selecting the original S. |
| 7 | 3 | trivial | `S = intersect(perp_bisector(B, C), circumcircle(A, B, C), on_arc(B, C, A))` | This is the defining arc and perpendicular bisector construction of S. |

## 17 · [isl-2020-g8](../../examples/isl/isl-2020-g8.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `on(intersect(line(B, U), line(C, V)), Γ)` | The two radii are perpendicular to the tangents, so this places Y on the original circumcircle as well. |
| 2 | 1 | key | `concurrent(line(I, X), line(C, Q), line(B, P))` | The intersection of the two radical axes puts X on the common tangent through I. |
| 3 | 1 | key | `collinear(A, X, Y)` | The two constructed intersections align with the vertex A as required. |
| 4 | 1 | useful | `concyclic(P, M, Q, N)` | The circle through the four secant points gives a second route to equal powers at X. |
| 5 | 1 | standard | `concyclic(C, V, reflect(N, perp_bisector(C, I)), intersect(line(A, C), perp_bisector(C, I)))` | VC and VN are equal radii and reflection across the axis through V transfers their base angles. |
| 6 | 1 | useful | `concurrent(m, line(B, C), line(M, N))` | The meeting of BC and MN unexpectedly lies on the line of the two circle centers. |
| 7 | 1 | standard | `concyclic(B, U, reflect(M, perp_bisector(B, I)), intersect(line(A, B), perp_bisector(B, I)))` | The radii UB and UM give the base angles needed after reflection across the axis through U. |
| 8 | 1 | trivial | `on(X, radical_axis(ω_B, ω_C))` | The common radical axis through I and X was already identified by the concurrence. |
| 9 | 1 | trivial | `tangent(line(I, X), ω_B)` | The radical axis of the tangent circles is their common tangent at I. |
| 10 | 1 | trivial | `tangent(line(I, X), ω_C)` | The same common tangent touches the second circle at I. |

## 18 · [isl-2019-g3](../../examples/isl/isl-2019-g3.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `concyclic(P, Q, P_1, Q_1)` | Both points constructed beyond the sides lie on a common circle through P and Q. |
| 2 | 1 | trivial | `on(A_1, qq)` | Q₁ was chosen beyond A₁ on the ray from Q. |
| 3 | 1 | trivial | `on(B_1, pp)` | P₁ was chosen beyond B₁ on the ray from P. |

## 19 · [isl-2016-g5](../../examples/isl/isl-2016-g5.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | useful | `on(intersect(line(A, P), line(D, K)), ω)` | The second point where the altitude meets the circle gives a new line through D and the desired center K. |
| 2 | 1 | standard | `on(intersect(line(O, H), line(A, S)), ω)` | The diameter through A ends on the Euler line because AD is perpendicular to it. |
| 3 | 1 | standard | `concyclic(A, S, reflect(Y, perp_bisector(A, D)), intersect(line(A, C), perp_bisector(A, D)))` | Equal radii SA and SY give symmetric base angles after reflecting Y in the bisector through S. |
| 4 | 1 | standard | `concyclic(A, S, reflect(X, perp_bisector(A, D)), intersect(line(A, B), perp_bisector(A, D)))` | The same reflected angle argument works with radii SA and SX on the other secant. |
| 5 | 1 | key | `MK = PK` | The circumcenter of XSY is equidistant from P and M as required. |
| 6 | 1 | useful | `on(midpoint(S, M), e)` | The midpoint relation ties the moving circle center to M across the Euler line. |
| 7 | 1 | trivial | `on(H, s_2)` | The orthocenter of this acute triangle lies on the altitude segment AP. |
| 8 | 2 | standard | `∡XKS = ∡BOC` | Doubling the base angle at Y in the isosceles triangle SXY gives the central angle comparison at K and O. |
| 9 | 2 | trivial | `∡SKY = ∡BOC` | The symmetry line SK of XSY interchanges X and Y in the preceding comparison. |
| 10 | 2 | standard | `∡SYK = ∡BOM` | The equal sides of SKY and the bisector OM of the central angle give the corresponding half angle relation. |

## 20 · [isl-2018-g6](../../examples/isl/isl-2018-g6.geo)

No shown facts.
