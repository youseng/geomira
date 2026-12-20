# Simulated medalist panel

An independent reader rated the first ten cards in each of twenty unseen drawings, or all cards when fewer were available. The [frozen protocol](discovery-metrics.md) chose the drawings with seed 41207 on [the review checkpoint](https://github.com/youseng/geomira/commit/0718c4d). The reader had the figure source and the ordered statements only. We joined the tiers to the ratings afterward. These are simulated judgments, with one rating per card.

All 44 trivial and 25 standard cards above tier 3 appear below with their original ranks and reasons. The ratings describe the checkpoint before follow-up corrections.

The packet included every link of a class, even when only a subset appears in the card heading. In 14 mixed cards, the reader singled out 50 routine links. The numerical check of each statement is separate from this reading. The simulated reviewer did not independently identify four numbered triangle centers. A rating of trivial can also reflect the incidence of a point on a line when membership of a bounded segment still requires an order condition.

## Counts

<!-- prettier-ignore -->
| Tier | Cards | Trivial | Standard | Useful | Key |
| --- | --- | --- | --- | --- | --- |
| 1 | 110 | 37 | 18 | 34 | 21 |
| 2 | 15 | 7 | 7 | 1 | 0 |
| 3 | 24 | 19 | 5 | 0 | 0 |
| 4 | 0 | 0 | 0 | 0 | 0 |
| Total | 149 | 63 | 30 | 35 | 21 |

## 1 · [imo-2020-p1](../../examples/imo/imo-2020-p1.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `concurrent(d, c, m)` | The two internal bisectors meet on the required perpendicular bisector. |

## 2 · [isl-2023-g6](../../examples/isl/isl-2023-g6.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | useful | `parallel(line(M, J), line(B, L))` | MJ has the direction BL even though J is cut out by NQ. |
| 2 | 1 | useful | `parallel(line(N, I), line(C, L))` | The companion direction CL for NI singles out the same diameter endpoint as MJ. |
| 3 | 1 | standard | `parallel(line(C, T), line(D, Q))` | The homothety at A taking the outer circle to the inner one sends C and T to Q and D. |
| 4 | 1 | standard | `on(intersect(line(N, I), line(M, J)), Γ)` | Doubling about D sends B and C to M and N and L to the opposite end of the diameter. |
| 5 | 1 | trivial | `on(intersect(line(M, J), line(D, L)), Γ)` | The preceding common point is already on the diameter DL. |
| 6 | 1 | useful | `concurrent(line(A, J), line(B, K), line(D, Q))` | The intersection of AJ and DQ locates a new point on BK. |
| 7 | 1 | useful | `concurrent(line(A, B), line(I, J), line(C, K))` | The common chord IJ cuts AB precisely on CK. |
| 8 | 1 | useful | `concurrent(line(A, C), line(I, J), line(B, K))` | The other trace of IJ ties AC to BK and completes the pair of incidences. |
| 9 | 1 | key | `collinear(A, T, D, K)` | Placing K on AT identifies the ray defining X with the original angle bisector through D. |
| 10 | 1 | trivial | `concyclic(A, D, P, Q, I, J)` | A and D are the contacts and P, Q, I and J are defined on the inner circle. |

## 3 · [isl-2023-g3](../../examples/isl/isl-2023-g3.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | useful | `parallel(line(A, M), line(C, P))` | This converts the two angular hypotheses into a direction through the arc midpoint. |
| 2 | 1 | trivial | `parallel(line(B, M), line(D, P))` | The first parallel and equal turns CPD and AMB give the second parallel at once. |
| 3 | 1 | key | `concurrent(u, v, z)` | The line through P and the arc midpoint now passes through the required intersection. |
| 4 | 3 | trivial | `M = intersect(perp_bisector(C, D), circumcircle(A, C, D), on_arc(C, D, not A))` | The circle through A, C and D is the given circle and M is its specified arc midpoint. |
| 5 | 3 | trivial | `M = intersect(perp_bisector(C, D), circumcircle(B, C, D), on_arc(C, D, not B))` | Using B selects the same arc CD as using A. |
| 6 | 3 | trivial | `O = circumcenter(A, B, D)` | A, B and D were placed on the circle centered at O. |
| 7 | 3 | trivial | `O = circumcenter(A, C, D)` | A, C and D lie on that same circle centered at O. |
| 8 | 3 | trivial | `O = circumcenter(B, C, D)` | The triple B, C and D merely recovers the original center. |
| 9 | 3 | trivial | `O = circumcenter(A, B, C)` | Choosing A, B and C recovers O again. |

## 4 · [isl-2024-g3](../../examples/isl/isl-2024-g3.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | useful | `parallel(line(A, B), line(K, L))` | The intersections on the two circles unexpectedly form a trapezoid with A and B. |
| 2 | 1 | standard | `concyclic(C, E, K, L)` | The parallel and the tangent at M give the cyclicity by the tangent chord theorem. |
| 3 | 1 | standard | `concurrent(x, line(A, L), line(B, K))` | The trapezoid theorem puts M on the line through D and the intersection of AL and BK. |
| 4 | 1 | trivial | `tangent(line(A, B), w)` | AB is given tangent at M. |
| 5 | 1 | trivial | `on(midpoint(K, L), x)` | The dilation at D from AB to KL carries M to the second midpoint. |
| 6 | 1 | trivial | `on(L, s_5)` | L was taken on MC between M and C. |
| 7 | 1 | trivial | `on(K, s_2)` | K was taken on ME between M and E. |

## 5 · [isl-2018-g5](../../examples/isl/isl-2018-g5.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `tangent(ω, u)` | This is the required tangency of the two circumcircles. |
| 2 | 1 | trivial | `∡FCY = ∡YFC`<br>`∡FCY = ∡YFI`<br>`∡FCY = ∡ICY` | The perpendicular bisector through Y exchanges C and F and I is on CF. |
| 3 | 1 | trivial | `∡FCX = ∡XFC`<br>`∡FCX = ∡XFI`<br>`∡FCX = ∡ICX` | The same reflection through the line containing X swaps C and F. |
| 4 | 1 | trivial | `∡ADZ = ∡ZAI`<br>`∡ADZ = ∡ZAD`<br>`∡ADZ = ∡IDZ` | Reflection across x fixes Z and swaps A and D on AI. |
| 5 | 1 | trivial | `∡BEZ = ∡ZBI`<br>`∡BEZ = ∡ZBE`<br>`∡BEZ = ∡IEZ` | Reflection across y fixes Z and swaps B and E on BI. |
| 6 | 1 | trivial | `∡ADY = ∡YAI`<br>`∡ADY = ∡YAD`<br>`∡ADY = ∡IDY` | The symmetry of A and D about x applies immediately at Y as well. |
| 7 | 1 | trivial | `∡BEX = ∡XBI`<br>`∡BEX = ∡XBE`<br>`∡BEX = ∡IEX` | The symmetry of B and E about y applies immediately at X as well. |
| 8 | 1 | standard | `∠AIF + ∠ABI = 90` | The usual incenter angle formula gives the complementary angle on the extension IF. |
| 9 | 1 | trivial | `on(E, s_5)` | E was placed one third of the way from B to I. |
| 10 | 1 | trivial | `on(D, s_4)` | D was placed halfway from A to I. |

## 6 · [isl-2021-g5](../../examples/isl/isl-2021-g5.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 3 | trivial | `O = circumcenter(A, B, C)` | The first three vertices were all placed on the circle centered at O. |

## 7 · [isl-2023-g7](../../examples/isl/isl-2023-g7.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `collinear(H, O, K)` | H lies on the Euler line of the triangle formed by the reflected lines. |
| 2 | 1 | useful | `concyclic(C, B_1, A_2, Z)` | Z also lies on the reflection of the original circumcircle across CH. |
| 3 | 1 | useful | `concyclic(B, C_1, A_3, Y)` | The reflected circumcircle across BH captures the new vertex Y. |
| 4 | 1 | useful | `concyclic(A, C_2, B_3, X)` | The reflected circumcircle across AH captures X and completes the cyclic pattern. |
| 5 | 1 | useful | `CH = HC_1`<br>`CH = HC_2`<br>`CH = HZ` | The new vertex Z has exactly the same distance from H as C. Link 1 · The mirror BH fixes H when C goes to C₁. Link 2 · The mirror AH fixes H when C goes to C₂. |
| 6 | 1 | useful | `BH = HB_1`<br>`BH = HB_3`<br>`BH = HY` | The intersection Y unexpectedly belongs to the circle about H through B. Link 1 · Reflection across CH preserves HB. Link 2 · Reflection across AH preserves HB. |
| 7 | 1 | useful | `AH = HA_2`<br>`AH = HA_3`<br>`AH = HX` | The radius HX matches HA and completes the correspondence of the two triangles. Link 1 · Reflection across CH preserves HA. Link 2 · Reflection across BH preserves HA. |
| 8 | 1 | key | `∡ABC_1 = ∡AHC_1`<br>`∡ABC_1 = ∡B_1BC_1`<br>`∡ABC_1 = ∡AC_2C_1`<br>`∡ABC_1 = ∡A_2BC_1`<br>`∡ABC_1 = ∡C_2BA_3`<br>`∡ABC_1 = ∡CA_2A_3`<br>`∡ABC_1 = ∡CBA_3`<br>`∡ABC_1 = ∡CHA_3`<br>`∡ABC_1 = ∡B_3BA_3`<br>`∡ABC_1 = ∡OHY`<br>`∡ABC_1 = ∡KYO`<br>`∡ABC_1 = ∡KHY` | Matching OHY and KYO gives similar triangles OHY and OYK on the Euler line. Link 2 · Reflecting B across the altitude CH keeps B₁ on AB. Link 4 · Reflecting A across CH keeps A₂ on AB. Link 5 · C₂ lies on BC and reflection in BH exchanges the two angle descriptions. Link 7 · Reflection in BH exchanges the lines of the angle in reverse order. Link 8 · Reflection in BH simply reverses the earlier angle AHC₁. Link 9 · B₃ lies on BC so the angle is again CBA₃. Link 12 · H, O and K were already found collinear so this repeats OHY. |
| 9 | 2 | trivial | `BA_3 = AB_3` | Both distances equal AB by reflections fixing B and A respectively. |
| 10 | 2 | trivial | `CB_1 = BC_1` | Both distances equal BC by reflections fixing C and B respectively. |

## 8 · [isl-2017-g7](../../examples/isl/isl-2017-g7.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | trivial | `collinear(I, D, I_d)` | I and the incenter of CDA lie on the same bisector at D. |
| 2 | 1 | trivial | `collinear(I, C, I_c)` | I and the incenter of BCD lie on the same bisector at C. |
| 3 | 1 | trivial | `collinear(I, B, I_b)` | I and the incenter of ABC lie on the same bisector at B. |
| 4 | 1 | trivial | `collinear(I, A, I_a)` | I and the incenter of DAB lie on the same bisector at A. |
| 5 | 1 | key | `concyclic(I, I_a, I_c, Y)` | Putting Y on this circle converts the external tangents into an angle at I. |
| 6 | 1 | key | `concyclic(I, I_b, I_d, X)` | The corresponding circle for X gives the other angle at I needed for the target. |
| 7 | 1 | standard | `I_cY = I_aY` | The external center of similitude Y lies on the perpendicular bisector of the common chord. |
| 8 | 1 | standard | `I_dX = I_bX` | The line of centers through X perpendicularly bisects the common chord joining the other incenters. |
| 9 | 1 | key | `perpendicular(s_1, s_2)` | The two required directions through I are perpendicular. |
| 10 | 1 | useful | `perpendicular(line(A, C), line(I_b, I_d))` | Pitot's equality makes the incircles of ABC and CDA touch AC at the same point. |

## 9 · [isl-2022-g3](../../examples/isl/isl-2022-g3.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `concurrent(x, y, z)` | The new tangents meet on CD as required. |
| 2 | 1 | useful | `OP = OQ` | The two tangent constructions produce equal extensions of AB and hence symmetry of P and Q. |
| 3 | 1 | standard | `∡DAC = ∡DBC`<br>`∡DAC = ∡DQA`<br>`∡DAC = ∡DQB`<br>`∡DAC = ∡QPC`<br>`∡DAC = ∡APC`<br>`∡DAC = ∡BPC`<br>`∡DAC = ∡DQP`<br>`∡DAC = ∡DBM`<br>`∡DAC = ∡NAC` | The chord DC and the tangent chord angles at A and B account for the entire angle chain. Link 3 · QB and QA describe the same line through Q. Link 5 · Replacing PQ with PA leaves the angle at P unchanged. Link 6 · PB is another name for the same direction as PQ. Link 7 · QP already coincides with QA. Link 8 · BM lies on BC and repeats DBC. Link 9 · AN lies on AD so this repeats the original angle. |
| 4 | 1 | trivial | `on(A, s_1)` | A lies between Q and P in the given order. |
| 5 | 1 | trivial | `on(B, s_1)` | B lies between Q and P in the given order. |
| 6 | 3 | trivial | `O = circumcenter(A, B, D)` | The original circle centered at O already contains A, B and D. |
| 7 | 3 | trivial | `O = circumcenter(A, C, D)` | The original circle centered at O already contains A, C and D. |
| 8 | 3 | trivial | `O = circumcenter(B, C, D)` | The original circle centered at O already contains B, C and D. |
| 9 | 3 | trivial | `O = circumcenter(A, B, C)` | The original circle centered at O already contains A, B and C. |

## 10 · [isl-2018-g2](../../examples/isl/isl-2018-g2.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `concyclic(A, P, X, Y)` | The two equal angles at X and Y lead to the requested circle through A and P. |
| 2 | 1 | standard | `∡BCA = ∡ABC`<br>`∡BCA = ∡ABM`<br>`∡BCA = ∡MCA`<br>`∡BCA = ∡BAP`<br>`∡BCA = ∡PAC` | The equal base angles of ABC transfer to A along the parallel AP. Link 1 · The two base angles agree immediately by the given symmetry of ABC. Link 2 · BM and BC give the same angle at B. Link 3 · CM and CB give the identical starting angle at C. |
| 3 | 1 | trivial | `on(B, s_2)` | B is explicitly between P and X. |
| 4 | 1 | trivial | `on(C, s_3)` | C is explicitly between P and Y. |
| 5 | 3 | trivial | `M = foot(A, B, C)` | A was chosen on the perpendicular bisector of BC through M. |
| 6 | 3 | standard | `M = kimberling(B, C, A, 115)` | The center numbered 115 is identified with the base midpoint in this symmetric triangle. |
| 7 | 3 | standard | `M = kimberling(B, C, A, 116)` | Center 116 gives another special center coincidence on the symmetry axis. |
| 8 | 3 | standard | `M = kimberling(B, C, A, 11)` | The incircle and nine point circle of this isosceles triangle touch at M. |
| 9 | 3 | standard | `M = kimberling(B, C, A, 122)` | The coincidence of center 122 with M concerns only the isosceles base triangle. |
| 10 | 3 | standard | `M = kimberling(B, C, A, 123)` | Center 123 also specializes to the base midpoint independently of P, X and Y. |

## 11 · [isl-2016-g4](../../examples/isl/isl-2016-g4.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | useful | `on(intersect(line(C, J), line(A, E)), w)` | The second intersection of the axis AE with the circle is unexpectedly on CJ. |
| 2 | 1 | key | `concyclic(B, D, E, J)` | The reflected incenter lies on the required circle through B, D and E. |
| 3 | 1 | useful | `BE = CE`<br>`BE = EJ` | E is also equidistant from J and the two base vertices. Link 1 · E is on the symmetry axis of ABC. |
| 4 | 1 | trivial | `BI = CI`<br>`BI = CJ` | The symmetry axis gives BI equal to CI and reflection fixing C gives CI equal to CJ. |
| 5 | 1 | trivial | `on(C, bisector(J, A, E))` | AC is the mirror swapping AI and AJ and E lies on AI. |
| 6 | 1 | useful | `on(midpoint(B, J), line(C, I))` | The incenter line from C cuts BJ exactly in half. |
| 7 | 2 | trivial | `on(C, bisector(J, D, B))` | The mirror through D swaps DI and DJ and B lies on DI. |
| 8 | 2 | standard | `on(C, bisector(J, I, E))` | The perpendiculars to AC and BC at I transfer the half angle at C to I. |
| 9 | 2 | standard | `∡BCA = ∡ABC`<br>`∡BCA = ∡BIC`<br>`∡BCA = ∡BCD`<br>`∡BCA = ∡DIC`<br>`∡BCA = ∡AED`<br>`∡BCA = ∡IED`<br>`∡BCA = ∡CJD`<br>`∡BCA = ∡AIJ`<br>`∡BCA = ∡IJA`<br>`∡BCA = ∡ICJ`<br>`∡BCA = ∡EIJ` | Symmetry, the incenter angle and the two perpendiculars reproduce the base angle. Link 1 · The symmetry exchanging B and C gives their equal base angles. Link 3 · CD lies on CA and leaves the starting angle unchanged. Link 4 · ID and IB lie on the same line so this repeats BIC. Link 6 · EI lies on EA and repeats AED. Link 7 · Reflecting the lines of DIC across AC gives CJD in reverse order. Link 8 · IA is the same line as EA and IJ is parallel to ED so this repeats AED. Link 9 · The mirror AC interchanges I and J so this repeats AIJ. Link 11 · IE and IA coincide as lines and repeat AIJ. |
| 10 | 2 | standard | `∡BIA = ∡AIC`<br>`∡BIA = ∡DIA`<br>`∡BIA = ∡BIE`<br>`∡BIA = ∡DIE`<br>`∡BIA = ∡EIC`<br>`∡BIA = ∡CJA`<br>`∡BIA = ∡CIJ`<br>`∡BIA = ∡AJD`<br>`∡BIA = ∡IJC` | The symmetry at I combines with reflection in AC and the base angles of ICJ. Link 2 · ID and IB are collinear so this is the starting angle. Link 3 · IE lies on IA and changes no directed angle. Link 4 · Both sides use alternate names for the lines IB and IA. Link 5 · Replacing IA with IE repeats AIC. Link 6 · CJA is the direct reflection of AIC with the order restored. Link 7 · The preceding bisector at I gives this immediately from EIC. Link 8 · Reflection in AC takes the initial angle DIA to AJD after reversing the order. Link 9 · The already equal lengths CI and CJ give the other base angle of ICJ. |

## 12 · [isl-2022-g1](../../examples/isl/isl-2022-g1.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `concyclic(P, Q, R, S)` | The four intersections of the side lines form the required cyclic quadrilateral. |
| 2 | 1 | useful | `concyclic(C, D, Q, S)` | The second circle replaces P and R by C and D and brings both lines through T into play. |
| 3 | 1 | trivial | `DE = BC` | The equality of DE and BC is given. |
| 4 | 1 | standard | `∡TBD = ∡BDT`<br>`∡TBD = ∡TCE`<br>`∡TBD = ∡CET`<br>`∡TBD = ∡QCE`<br>`∡TBD = ∡BDS` | Congruent triangles TBC and TDE give equal turns at T and matching base angles. Link 1 · The first two angles are the base angles for the given equal lengths TB and TD. Link 3 · TC and TE are equal so CET repeats the base angle TCE. Link 4 · CQ lies on CT so this repeats TCE. Link 5 · DS lies on DT so this repeats BDT. |
| 5 | 1 | standard | `∡TBC = ∡TDE`<br>`∡TBC = ∡SDE` | These are corresponding angles of TBC and TDE by the three given side equalities. Link 2 · S, D and T are collinear so SDE repeats TDE. |
| 6 | 2 | trivial | `∡TBA = ∡AET`<br>`∡TBA = ∡TBP`<br>`∡TBA = ∡TBQ`<br>`∡TBA = ∡RET`<br>`∡TBA = ∡SET` | The given equality is repeated along the two straight lines through A. |

## 13 · [isl-2024-g6](../../examples/isl/isl-2024-g6.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | useful | `concyclic(A, X, U, J)` | The circle through a tangency point and its base intersection unexpectedly includes both A and J. |
| 2 | 1 | useful | `concyclic(A, Y, V, J)` | The companion circle gives a second way to transfer angles at J back to A. |
| 3 | 1 | standard | `YJ = XJ` | The bisector TJ of the isosceles triangle TXY is the perpendicular bisector of XY. |
| 4 | 1 | standard | `on(T, polar(L, Γ))` | L belongs to the chord of contact of T so pole and polar reciprocity applies. |
| 5 | 1 | trivial | `YT = XT` | The two tangent lengths were already implicit in the isosceles triangle TXY. |
| 6 | 1 | key | `perpendicular(s_1, s_4)` | Perpendicularity to the external bisector AL gives the required internal bisector AJ. |
| 7 | 1 | trivial | `perpendicular(line(T, J), line(L, X))` | Both T and J have already been found equidistant from X and Y. |
| 8 | 1 | useful | `∡ULJ = ∡VLJ`<br>`∡ULJ = ∡JAT`<br>`∡ULJ = ∡BLJ`<br>`∡ULJ = ∡CLJ` | The equality with JAT transfers the inclination of LJ to a new angle at A. Link 1 · LU and LV are the same base line. Link 3 · LB lies on the line LU. Link 4 · LC gives the same base direction through L. |
| 9 | 1 | trivial | `on(Y, s_2)` | Y is the nearer intersection on the secant from L through X in this drawing. |
| 10 | 2 | standard | `∠UVJ + ∠TJU = 90` | The excenter angle at J is half the angle at V and complements the external half angle. |

## 14 · [isl-2016-g1](../../examples/isl/isl-2016-g1.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | standard | `collinear(D, E, X)` | Equal angles EDA and DAC give DE parallel to AC and the parallelogram gives EX parallel to AC. |
| 2 | 1 | useful | `parallel(line(B, X), line(F, D))` | The direction of BX unexpectedly matches the connector FD between the isosceles triangles. |
| 3 | 1 | useful | `parallel(line(intersect(line(B, D), line(C, A)), intersect(line(A, D), line(B, F))), line(B, A))` | The intersections on FA and FB cut off a triangle similar to FAB. |
| 4 | 1 | useful | `concurrent(line(B, M), line(A, E), line(F, D))` | The intersection of BM and FD falls on AE and links the midpoint to the outer triangle. |
| 5 | 1 | useful | `parallel(s_2, f)` | The direction of the target line FX is fixed by AD. |
| 6 | 1 | key | `concurrent(b, e, f)` | The three requested lines now meet in one point. |
| 7 | 1 | key | `concyclic(B, C, F, D, X)` | Both D and X join the circle with diameter CF and center M. |
| 8 | 1 | trivial | `on(D, s_5)` | D was already found on EX and lies between its endpoints in the drawing. |
| 9 | 2 | useful | `BD = CD`<br>`BD = AD`<br>`BD = EM`<br>`BD = FX` | The lengths of EM and FX match BD across the three linked triangles. Link 2 · The given equality of AD and CD makes this a repeat of the first equality. |
| 10 | 2 | standard | `∠BMD + ∠MDX = 180` | Line MD is the symmetry axis of triangle BMC and DX is parallel to MC. |

## 15 · [isl-2020-g5](../../examples/isl/isl-2020-g5.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | useful | `concurrent(line(B, C), line(K, M), line(A, D))` | The diagonal KM of the rhombus points to the intersection of the two opposite sidelines. |
| 2 | 1 | trivial | `LM = KL` | KL and LM are sides of the given rhombus. |
| 3 | 3 | trivial | `O = circumcenter(A, B, D)` | A, B and D lie on the original circle centered at O. |
| 4 | 3 | trivial | `O = circumcenter(A, C, D)` | A, C and D lie on the original circle centered at O. |
| 5 | 3 | trivial | `O = circumcenter(B, C, D)` | B, C and D lie on the original circle centered at O. |
| 6 | 3 | trivial | `O = circumcenter(A, B, C)` | A, B and C lie on the original circle centered at O. |

## 16 · [isl-2023-g4](../../examples/isl/isl-2023-g4.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `concurrent(s, t, a)` | The tangent at P reaches the required intersection of BS and the internal bisector. |
| 2 | 1 | useful | `collinear(S, L, P)` | The second intersection P can also be found directly on the line SL. |
| 3 | 1 | useful | `concurrent(l, line(C, P), line(S, E))` | The point where CP meets SE lies on the parallel through D, as in Pascal with a tangent at S. |
| 4 | 1 | standard | `perpendicular(a, line(A, S))` | The midpoint of the arc containing A gives the external bisector AS. |
| 5 | 3 | trivial | `S = intersect(perp_bisector(B, C), circumcircle(B, C, P), on_arc(B, C, P))` | P is on the original circle and selects the same arc BC as A. |
| 6 | 3 | trivial | `S = intersect(perp_bisector(B, C), circumcircle(B, C, E), on_arc(B, C, not E))` | Excluding E selects that same arc of the original circle. |
| 7 | 3 | trivial | `S = intersect(perp_bisector(B, C), circumcircle(A, B, C), on_arc(B, C, A))` | This repeats the construction of S on the arc containing A. |

## 17 · [isl-2020-g8](../../examples/isl/isl-2020-g8.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | useful | `on(intersect(line(B, U), line(C, V)), Γ)` | The two normals at B and C meet on the original circle, placing Y there by two right angles. |
| 2 | 1 | key | `concurrent(line(I, X), line(C, Q), line(B, P))` | The intersection of the common chords BP and CQ puts X on the common tangent at I. |
| 3 | 1 | key | `collinear(A, X, Y)` | The ray intersection X and the tangent intersection Y are aligned with A as required. |
| 4 | 1 | standard | `concyclic(P, M, Q, N)` | Equal powers at X from the preceding radical center give the circle through M, N, P and Q. |
| 5 | 1 | useful | `concurrent(m, line(B, C), line(M, N))` | The intersection of MN and BC lies on the line of centers of the tangent circles. |
| 6 | 1 | trivial | `on(X, radical_axis(ω_B, ω_C))` | The circle through P, M, Q and N already gives equal secant products at X. |
| 7 | 1 | trivial | `tangent(line(I, X), ω_B)` | The radical axis of circles tangent at I is their common tangent. |
| 8 | 1 | trivial | `tangent(line(I, X), ω_C)` | The same common tangent touches the second circle at I. |
| 9 | 1 | useful | `IX = AX` | The perpendicular bisector of AI locates X independently of the two secants. |
| 10 | 1 | standard | `∡BIU = ∡UBI`<br>`∡BIU = ∡BIV`<br>`∡BIU = ∡AIN` | The tangent chord angle at I combines with the incenter angle to give AIN. Link 1 · UB and UI are radii so these are the two base angles at I and B. Link 2 · IU and IV lie on the same line of centers. |

## 18 · [isl-2019-g3](../../examples/isl/isl-2019-g3.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | key | `concyclic(P, Q, P_1, Q_1)` | The two new points on the extended rays share the required circle with P and Q. |
| 2 | 1 | trivial | `on(A_1, qq)` | The ray from Q was extended past A₁ to reach Q₁. |
| 3 | 1 | trivial | `on(B_1, pp)` | The ray from P was extended past B₁ to reach P₁. |

## 19 · [isl-2016-g5](../../examples/isl/isl-2016-g5.geo)

<!-- prettier-ignore -->
| Rank | Tier | Rating | Card | Reason |
| --- | --- | --- | --- | --- |
| 1 | 1 | useful | `on(intersect(line(A, P), line(D, K)), ω)` | The second hit of the altitude on the circle gives an unexpected line from D through K. |
| 2 | 1 | standard | `on(intersect(line(O, H), line(A, S)), ω)` | The right angle at D places the intersection of AS and the Euler line opposite A on the circle. |
| 3 | 1 | key | `MK = PK` | K has the two required equal distances to M and P. |
| 4 | 1 | useful | `on(midpoint(S, M), e)` | The centroid on the Euler line balances the distances of S and M from that line. |
| 5 | 1 | trivial | `on(H, s_2)` | The orthocenter of the acute triangle lies on its altitude segment AP. |
| 6 | 2 | standard | `∡XKS = ∡BOC` | Central angles at K and S reduce the angle at K to twice the angle at A. |
| 7 | 2 | trivial | `∡SKY = ∡BOC` | Equal chords XS and SY give equal central angles at K. |
| 8 | 2 | standard | `∡SYK = ∡BOM` | The base angle of the isosceles triangle SKY is the half angle at O cut off by OM. |
| 9 | 2 | trivial | `∡KXS = ∡BOM` | The adjoining isosceles triangle KXS repeats the same base angle. |
| 10 | 2 | trivial | `∡SXK = ∡COM` | Reversing the previous base angle gives COM since OM bisects BOC. |

## 20 · [isl-2018-g6](../../examples/isl/isl-2018-g6.geo)

No shown facts.
