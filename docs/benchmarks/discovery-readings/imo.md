# IMO • simulated review

[All readings](README.md) · [Rating criteria](../discovery-solution-protocol.md)

## imo-2015-p3

[Drawing](../../../examples/imo/imo-2015-p3.geo)

<!-- prettier-ignore -->
| Card | Display | Checked statements | Rating | Reason | Trivial links |
| --- | --- | --- | --- | --- | --- |
| 1 | T1 | `collinear(H, M, Q)` | standard | The antipode of A reflects H across M and lies on HQ. | – |
| 2 | T1 | `on(intersect(line(B, K), line(C, H)), u)` | useful | The intersection on CH makes its join to Q parallel to AB. | – |
| 3 | T1 | `on(intersect(line(C, K), line(B, H)), u)` | standard | Interchanging B and C repeats the preceding perpendicular construction. | – |
| 4 | T1 | `tangent(u, v)` | key | The contact at K is the requested conclusion. | – |
| 5 | T1 | `on(C, polar(B, u))` | useful | The conjugacy identifies the power of M with the square of MB. | – |
| 6 | T1 · Placement fold | `on(H, af)` | trivial | The orthocenter already lies on the altitude AF. | – |

## imo-2015-p4

[Drawing](../../../examples/imo/imo-2015-p4.geo)

<!-- prettier-ignore -->
| Card | Display | Checked statements | Rating | Reason | Trivial links |
| --- | --- | --- | --- | --- | --- |
| 1 | T1 | `collinear(A, O, X)` | key | Putting X on the line of centers settles the target. | – |
| 2 | T1 | `on(intersect(line(A, F), line(E, L)), Γ)` | useful | The antipode of F on Γ unexpectedly lies on EL. | – |
| 3 | T1 | `on(intersect(line(A, G), line(D, K)), Γ)` | standard | The same antipode argument applies at D after exchanging the two sides. | – |
| 4 | T2 | `on(A, bisector(L, X, F))` | trivial | The established axis AX reflects F to G on XL. | – |
| 5 | T2 · Title 1 | `∡KFG = ∡FGL`<br>`∡KFG = ∡FGX`<br>`∡KFG = ∡XFG` | trivial | Reflection across AX exchanges the base angles and K lies on FX. | – |
| 6 | T2 | `∡XGA = ∡AFX` | trivial | Reflection across AX swaps these two angles at F and G. | – |
| 7 | T2 · Title 1 | `∡KFO = ∡OGL`<br>`∡KFO = ∡XFO`<br>`∡KFO = ∡OGX` | trivial | The same reflection fixes O and exchanges FX and GX. | – |
| 8 | T2 | `∡ALX = ∡ADK` | standard | Transfer the angle at L to E and use the antipode of G on DK. | – |
| 9 | T2 | `∠ALG - ∠AGD = 90` | trivial | The previous angle equality and the right angle between GD and DK give this difference. | – |
| 10 | T2 | `∠CGD + ∠AXG = 180` | standard | Combine the preceding angle difference with the tangent angle for chord AC. | – |

## imo-2016-p1

[Drawing](../../../examples/imo/imo-2016-p1.geo)

<!-- prettier-ignore -->
| Card | Display | Checked statements | Rating | Reason | Trivial links |
| --- | --- | --- | --- | --- | --- |
| 1 | T1 | `parallel(line(B, X), line(F, D))` | useful | The direction of BX unexpectedly matches a chord through F. | – |
| 2 | T1 | `parallel(line(C, F), line(D, X))` | standard | The base angles of AED put DE along the parallel EX. | – |
| 3 | T1 | `parallel(line(intersect(line(B, F), line(A, D)), intersect(line(F, A), line(B, D))), line(B, A))` | useful | Intersecting opposite sides exposes a second line in the direction of AB. | – |
| 4 | T1 | `concurrent(line(B, M), line(A, E), line(F, D))` | useful | A second concurrence connects the midpoint to the equal side construction. | – |
| 5 | T1 | `parallel(ad, f)` | key | Translating AD onto FX makes the target lines much easier to locate. | – |
| 6 | T1 | `concurrent(b, f, m)` | key | These are the three lines of the requested concurrence. | – |
| 7 | T1 | `concurrent(de, mx, f)` | trivial | The lines MX and FX already meet at X on DE. | – |
| 8 | T1 | `concurrent(ad, ex, b)` | trivial | The lines AD and BD already meet at D on EX. | – |
| 9 | T1 | `concyclic(B, C, F, D, X)` | key | Putting both D and X on the circle with diameter CF reveals a common center. | – |
| 10 | T1 | `on(D, ex)` | trivial | The parallel through X from card two already contains D. | – |
| 11 | T2 | `parallel(ab, m)` | standard | The two parallelograms and equal radii at M give EM the reflected direction of AD. | – |
| 12 | T2 · Title 3 | `FE = AE`<br>`FE = DE`<br>`FE = BM`<br>`FE = CM`<br>`FE = FM`<br>`FE = DM`<br>`FE = MX` | standard | The parallelogram EFMD transfers a radius to FE. | 2 · AE and DE are given equal.<br>3 · BM and DM are radii of the earlier circle.<br>4 · BM and CM are radii about M.<br>5 · FM is another radius about M.<br>7 · MX copies AE by translation. |
| 13 | T2 · Title 3 | `BD = CD`<br>`BD = AD`<br>`BD = EM`<br>`BD = FX` | standard | Chasing the base angles puts B on the circle centered at D through A and C. | 2 · AD and CD are given equal.<br>3 · The reflected lines AD and EM span the same parallels.<br>4 · The parallel sides AD and FX span the same two parallels. |
| 14 | T2 · Title 3, 6 | `∡BDA = ∡BEA`<br>`∡BDA = ∡FEA`<br>`∡BDA = ∡BMC`<br>`∡BDA = ∡BMF`<br>`∡BDA = ∡BMA`<br>`∡BDA = ∡DMX` | useful | The angle at E reveals a circle through A, B and D and aligns BE with FE. | 4 · MC and MF are the same line.<br>5 · MA also lies on CF.<br>6 · DM and MX follow FE and EA by the earlier parallelograms. |

## imo-2017-p4

[Drawing](../../../examples/imo/imo-2017-p4.geo)

<!-- prettier-ignore -->
| Card | Display | Checked statements | Rating | Reason | Trivial links |
| --- | --- | --- | --- | --- | --- |
| 1 | T1 | `concyclic(J, O, reflect(K, perp_bisector(J, S)), intersect(a, perp_bisector(J, S)))` | standard | Reflecting the chord and comparing the angles in two isosceles radius triangles gives this circle. | – |
| 2 | T1 | `tangent(Γ, k)` | key | The tangency at T is the target. | – |

## imo-2018-p1

[Drawing](../../../examples/imo/imo-2018-p1.geo)

<!-- prettier-ignore -->
| Card | Display | Checked statements | Rating | Reason | Trivial links |
| --- | --- | --- | --- | --- | --- |
| 1 | T1 | `parallel(de, fg)` | key | The parallelism gives the required common direction, including coincidence. | – |
| 2 | T1 | `on(F, bisector(E, G, B))` | standard | Chase angles from FG parallel to DE using GE equal to GC and the circumcircle. | – |
| 3 | T1 | `on(G, bisector(D, F, C))` | standard | The corresponding chase at F uses FD equal to FB and the angle subtended by chord CG. | – |

## imo-2018-p6

[Drawing](../../../examples/imo/imo-2018-p6.geo)

No tier 1 or tier 2 result.

## imo-2019-p2

[Drawing](../../../examples/imo/imo-2019-p2.geo)

<!-- prettier-ignore -->
| Card | Display | Checked statements | Rating | Reason | Trivial links |
| --- | --- | --- | --- | --- | --- |
| 1 | T1 | `concyclic(P, Q, P_1, Q_1)` | key | This is the requested circle through the four constructed points. | – |
| 2 | T1 · Placement fold | `on(A_1, qq)` | trivial | Q was extended through A_1 to Q_1. | – |
| 3 | T1 · Placement fold | `on(B_1, pp)` | trivial | P was extended through B_1 to P_1. | – |

## imo-2019-p6

[Drawing](../../../examples/imo/imo-2019-p6.geo)

<!-- prettier-ignore -->
| Card | Display | Checked statements | Rating | Reason | Trivial links |
| --- | --- | --- | --- | --- | --- |
| 1 | T1 | `on(intersect(line(B, Q), line(E, F)), u)` | useful | Extending BQ to EF gives a new point on the circle through C. | – |
| 2 | T1 | `on(intersect(line(C, Q), line(E, F)), v)` | standard | Swapping the sides repeats the same tangent and chord chase. | – |
| 3 | T1 | `on(intersect(line(I, Q), line(E, R)), u)` | useful | The new intersection on ER brings the incenter into the circle through C. | – |
| 4 | T1 | `on(intersect(line(I, Q), line(F, R)), v)` | standard | The matching FR construction follows by the same circle chase. | – |
| 5 | T1 | `concurrent(line(C, F), line(A, D), line(B, E))` | standard | The three contact cevians meet at the Gergonne point. | – |
| 6 | T1 | `concurrent(i, p, h)` | key | This is the requested concurrence with the perpendicular at A. | – |
| 7 | T1 | `concyclic(D, E, F, R, P)` | trivial | The three contacts and the two secant points already lie on the incircle. | – |
| 8 | T1 | `harmonic(E, F; R, P)` | standard | A is the pole of EF and the secant AR yields harmonic division. | – |
| 9 | T1 | `concurrent(p, line(I, R), line(E, F))` | key | The intersection of IR and EF gives a second way to locate the target line PQ. | – |
| 10 | T1 | `conconic(B, C, I, E, F, Q)` | useful | One conic links Q and I with both pairs of side points. | – |
| 11 | T1 | `conconic(A, I, D, E, F, R)` | useful | Adding A and I to four contact circle points gives a new conic constraint. | – |
| 12 | T2 | `concyclic(B, C, I, Q)` | key | The circle through B, C and I fixes the direction of IQ relative to QC. | – |
| 13 | T2 · Title 6, 7, 9, 10, 12 | `∡ABI = ∡IBC`<br>`∡ABI = ∡IBD`<br>`∡ABI = ∡IFD`<br>`∡ABI = ∡FBI`<br>`∡ABI = ∡FDI`<br>`∡ABI = ∡RDE`<br>`∡ABI = ∡REA`<br>`∡ABI = ∡REC`<br>`∡ABI = ∡RFE`<br>`∡ABI = ∡APE`<br>`∡ABI = ∡RPE`<br>`∡ABI = ∡IQC` | standard | The perpendicular chord DR transfers the half angle at B to arc RE. | 1 · BI already bisects the angle at B.<br>2 · BD lies along BC in the bisector identity.<br>4 · BF lies along BA.<br>5 · The equal radii ID and IF repeat the base angle at F.<br>8 · EA and EC are the same line.<br>9 · RFE and RDE subtend the same chord.<br>10 · PA lies along PR and the chord is still RE.<br>11 · PR and PA are the same line.<br>12 · The preceding BCIQ circle transfers the angle at B directly. |
| 14 | T2 · Title 6, 7, 8, 10, 12 | `∡ACI = ∡ICB`<br>`∡ACI = ∡ICD`<br>`∡ACI = ∡IED`<br>`∡ACI = ∡ECI`<br>`∡ACI = ∡EDI`<br>`∡ACI = ∡RDF`<br>`∡ACI = ∡REF`<br>`∡ACI = ∡RFA`<br>`∡ACI = ∡RFB`<br>`∡ACI = ∡APF`<br>`∡ACI = ∡RPF`<br>`∡ACI = ∡IQB` | standard | The perpendicular chord construction likewise identifies arc RF with the half angle at C. | 1 · CI already bisects the angle at C.<br>2 · CD lies along CB in the bisector identity.<br>4 · CE lies along CA.<br>5 · The equal radii ID and IE repeat the base angle at E.<br>7 · REF and RDF subtend the same chord.<br>9 · FA and FB are the same line.<br>10 · PA lies along PR and the chord is still RF.<br>11 · PR and PA are the same line.<br>12 · The BCIQ circle transfers the angle at C directly. |

## imo-2020-p1

[Drawing](../../../examples/imo/imo-2020-p1.geo)

<!-- prettier-ignore -->
| Card | Display | Checked statements | Rating | Reason | Trivial links |
| --- | --- | --- | --- | --- | --- |
| 1 | T1 | `concurrent(d, c, m)` | key | This places the two internal bisectors together on the required perpendicular bisector. | – |

## imo-2021-p3

[Drawing](../../../examples/imo/imo-2021-p3.geo)

<!-- prettier-ignore -->
| Card | Display | Checked statements | Rating | Reason | Trivial links |
| --- | --- | --- | --- | --- | --- |
| 1 | T1 | `concurrent(b, e, o)` | key | The two circumcenters line up with the required intersection. | – |
| 2 | T1 | `concyclic(B, C, E, F)` | useful | The two angle prescriptions combine to put E and F on a common circle with B and C. | – |
| 3 | T1 · Title 4 | `∡BCA = ∡BCE`<br>`∡BCA = ∡AFE`<br>`∡BCA = ∡BFE`<br>`∡BCA = ∡XBC`<br>`∡BCA = ∡BCX` | trivial | These are the same chord BE on the preceding circle and the given isosceles base angles. | – |
| 4 | T2 | `∠EAO_1 + ∠DEF = 90` | standard | The chord AC at D and the new cyclic quadrilateral give complementary angles. | – |
| 5 | T2 | `∠ECO_1 + ∠DEF = 90` | trivial | Triangle AO₁C has equal base angles. | – |

## imo-2021-p4

[Drawing](../../../examples/imo/imo-2021-p4.geo)

<!-- prettier-ignore -->
| Card | Display | Checked statements | Rating | Reason | Trivial links |
| --- | --- | --- | --- | --- | --- |
| 1 | T1 | `concurrent(line(Z, Y), line(X, T), line(B, D))` | standard | Pascal on XAYZCT gives the three intersections directly. | – |
| 2 | T1 | `IT = IZ` | standard | The bisector at C cuts equal arcs from T and Z to I. | – |
| 3 | T1 | `IY = IX` | standard | The bisector at A gives the companion pair of equal chords. | – |
| 4 | T1 · Title 1 | `∡DIB = ∡DCX`<br>`∡DIB = ∡DAZ`<br>`∡DIB = ∡YIZ`<br>`∡DIB = ∡YXZ`<br>`∡DIB = ∡YAZ`<br>`∡DIB = ∡YCZ`<br>`∡DIB = ∡YCB`<br>`∡DIB = ∡YTZ`<br>`∡DIB = ∡TIX`<br>`∡DIB = ∡TZX`<br>`∡DIB = ∡TYX`<br>`∡DIB = ∡TAX`<br>`∡DIB = ∡TAB`<br>`∡DIB = ∡TCX` | useful | The angle between the bisectors at B and D links the chords YZ and XT. | 3 · The second link already measures the chord YZ at A.<br>4 · X simply replaces I on the same chord YZ.<br>5 · AY is the same line as AD in the second link.<br>6 · C sees the chord YZ already measured at A.<br>7 · CB is the same line as CZ in the sixth link.<br>8 · T sees that same chord YZ.<br>9 · The first link already measures chord TX at C.<br>10 · Z sees the same chord TX as I.<br>11 · The vertex Y gives another view of TX.<br>12 · The vertex A gives the same angle on TX.<br>13 · AB replaces AX on the same line in the twelfth link.<br>14 · CT replaces CD on the same line in the first link. |
| 5 | T2 | `ZY = XT` | trivial | The previous equal inscribed angles already give equal chords ZY and XT. | – |
| 6 | T2 | `∡ZYX = ∡YXT` | standard | The two equal chord pairs through I give reflection symmetry exchanging X with Y and Z with T. | – |
| 7 | T2 | `∡ZTX = ∡YZT` | trivial | These are the same arcs ZX and YT seen from the other vertices. | – |
| 8 | T2 | `∡ZTX = ∡DAT` | trivial | Replace D by Y on AD and reuse the equal arcs ZX and YT. | – |
| 9 | T2 | `∡ZYX = ∡YIT` | trivial | Moving the vertex to I keeps the angle subtending YT. | – |
| 10 | T2 | `∡ZYX = ∡YAT` | trivial | Moving the vertex to A keeps the angle subtending YT. | – |
| 11 | T2 | `∡ZYX = ∡YCT` | trivial | The vertex C sees the same chord YT as A. | – |
| 12 | T2 | `∡ZTX = ∡YIT` | trivial | T and Y see the same chord ZX in the ninth finding. | – |
| 13 | T2 | `∡ZTX = ∡YCT` | trivial | The earlier comparison at C already matches the angle subtending ZX. | – |
| 14 | T2 | `∡ZIX = ∡YXT` | trivial | I and Y see the same chord ZX from the sixth finding. | – |
| 15 | T2 | `∡ZIX = ∡YZT` | trivial | Z and X see the same chord YT from the previous finding. | – |
| 16 | T2 | `∡ZAX = ∡YXT` | trivial | Moving the vertex from I to A preserves the angle on ZX. | – |
| 17 | T2 | `∡ZAX = ∡YZT` | trivial | The same comparison just views YT from Z. | – |
| 18 | T2 | `∡ZIX = ∡DAT` | trivial | AD coincides with AY and the eighth finding already compares these arcs. | – |
| 19 | T2 | `∡ZIX = ∡YCT` | trivial | This repeats the thirteenth comparison from I instead of T. | – |
| 20 | T2 | `∡ZAX = ∡YIT` | trivial | A replaces Y as the vertex on chord ZX in the ninth finding. | – |
| 21 | T2 | `∡TCY = ∡BAZ` | trivial | Reverse both angles of the same chord comparison and use AB along AX. | – |

## imo-2022-p4

[Drawing](../../../examples/imo/imo-2022-p4.geo)

<!-- prettier-ignore -->
| Card | Display | Checked statements | Rating | Reason | Trivial links |
| --- | --- | --- | --- | --- | --- |
| 1 | T1 | `concyclic(P, Q, R, S)` | key | This is the target circle through both pairs of intercepts. | – |
| 2 | T1 | `concyclic(C, D, Q, S)` | standard | The first circle transfers to C and D by the rotation between the congruent triangles. | – |
| 3 | T1 | `DE = BC` | trivial | Equal sides BC and DE are given. | – |
| 4 | T1 · Title 2 | `∡TBD = ∡BDT`<br>`∡TBD = ∡TCE`<br>`∡TBD = ∡CET`<br>`∡TBD = ∡QCE`<br>`∡TBD = ∡BDS` | standard | The rotation about T gives equal base angles on chords BD and CE. | 1 · TB and TD are given equal.<br>3 · TC and TE give the same base angle.<br>4 · Q lies on CT.<br>5 · S lies on DT. |
| 5 | T1 · Title 1 | `∡TBC = ∡TDE`<br>`∡TBC = ∡SDE` | standard | The triangles TBC and TDE are congruent by their three sides. | 2 · DS is along DT. |
| 6 | T2 · Title 1 | `∡TBA = ∡AET`<br>`∡TBA = ∡TBP`<br>`∡TBA = ∡TBQ`<br>`∡TBA = ∡RET`<br>`∡TBA = ∡SET` | trivial | The given angle equality repeats along the lines AB and AE. | – |

## imo-2023-p2

[Drawing](../../../examples/imo/imo-2023-p2.geo)

<!-- prettier-ignore -->
| Card | Display | Checked statements | Rating | Reason | Trivial links |
| --- | --- | --- | --- | --- | --- |
| 1 | T1 | `concurrent(s, t, a)` | key | This gives the requested common point of the tangent and the two lines. | – |
| 2 | T1 | `collinear(S, L, P)` | key | The secant SL locates P on both circles and opens a tangent angle chase. | – |
| 3 | T1 | `concurrent(l, line(C, P), line(S, E))` | useful | The crossing of CP with SE gives a new point on the parallel through D. | – |
| 4 | T1 | `perpendicular(a, line(A, S))` | standard | The far arc midpoint puts AS on the external angle bisector. | – |

## imo-2023-p6

[Drawing](../../../examples/imo/imo-2023-p6.geo)

<!-- prettier-ignore -->
| Card | Display | Checked statements | Rating | Reason | Trivial links |
| --- | --- | --- | --- | --- | --- |
| 1 | T1 | `on(C, m)` | trivial | C is equidistant from A and B by the equilateral construction. | – |
| 2 | T1 | `parallel(line(intersect(line(B, A), line(C, B_2)), intersect(line(C, A), line(B, C_2))), line(B, C))` | standard | Reflection in the median through A exchanges the two intercepts. | – |
| 3 | T1 | `parallel(line(intersect(line(B, C), line(A, C_2)), intersect(line(B, A), line(C, A_2))), line(C, A))` | trivial | Cycling the preceding median reflection gives this parallel. | – |
| 4 | T1 | `parallel(line(intersect(line(B, C), line(A, B_2)), intersect(line(C, A), line(B, A_2))), line(B, A))` | trivial | This is the third copy of the same median reflection. | – |
| 5 | T1 | `concurrent(line(C, C_2), line(B, B_2), line(A, A_2))` | useful | The three opposite intersections yield a new center of perspective. | – |
| 6 | T1 | `concurrent(line(B, C), line(B_2, C_2), line(B_1, C_1))` | useful | The corresponding sides of three different triangles meet in one point. | – |
| 7 | T1 | `concurrent(line(A_1, A_2), line(C_1, C_2), line(B_1, B_2))` | key | The common point of these three chords can control all three radical axes. | – |
| 8 | T1 | `concurrent(line(C, A), line(A_2, C_2), line(A_1, C_1))` | trivial | Cycling the side concurrence on BC gives the one on CA. | – |
| 9 | T1 | `concurrent(line(B, A), line(A_2, B_2), line(A_1, B_1))` | trivial | This is the remaining cyclic copy of the side concurrence. | – |
| 10 | T1 | `concurrent(line(A, A_1), line(C, C_1), line(B, B_1))` | trivial | The three lines are the medians of ABC. | – |
| 11 | T1 | `concyclic(A_1, C_1, A_2, C_2)` | key | The circle links two of the target chords to the concurrence just found. | – |
| 12 | T1 | `concyclic(B_1, C_1, B_2, C_2)` | trivial | Cycling the first four point circle gives the B and C version. | – |
| 13 | T1 | `concyclic(A_1, B_1, A_2, B_2)` | trivial | Cycling the same circle again covers the remaining pair. | – |
| 14 | T1 | `concyclic(B, C_1, reflect(C_2, perp_bisector(A, B)), intersect(line(B, A_1), perp_bisector(A, B)))` | useful | Reflecting C_2 makes the apex at C_1 accessible by an inscribed angle. | – |
| 15 | T1 | `concyclic(A, C_1, reflect(C_2, perp_bisector(A, B)), intersect(line(A, B_1), perp_bisector(A, B)))` | standard | Reflecting back gives the other half of the angle at C_1. | – |
| 16 | T1 | `concyclic(C, B_1, reflect(B_2, perp_bisector(C, A)), intersect(line(C, A_1), perp_bisector(C, A)))` | trivial | Relabeling the reflected construction gives the same circle relation at B_1. | – |
| 17 | T1 | `concyclic(A, B_1, reflect(B_2, perp_bisector(C, A)), intersect(line(A, C_1), perp_bisector(C, A)))` | trivial | This repeats the other reflected circle at B_1. | – |
| 18 | T1 | `concyclic(B, A_1, reflect(A_2, perp_bisector(B, C)), intersect(line(B, C_1), perp_bisector(B, C)))` | trivial | This repeats the reflected circle relation at A_1. | – |
| 19 | T1 | `concyclic(C, A_1, reflect(A_2, perp_bisector(B, C)), intersect(line(C, B_1), perp_bisector(B, C)))` | trivial | This is its companion with the two base vertices exchanged. | – |
| 20 | T1 | `CB_1 = AB_1`<br>`CB_1 = B_1B_2` | key | The extra radius puts B_2 on a circle centered at B_1 through A and C. | 1 · Equal distances to A and C are given. |
| 21 | T1 | `BA_1 = CA_1`<br>`BA_1 = A_1A_2` | trivial | The first equality is given and the second cycles the new radius relation. | – |
| 22 | T1 | `on(B, bisector(C_2, B_1, A_2))` | trivial | The two rays lie symmetrically on the lines B_1A and B_1C. | – |
| 23 | T1 · Title 1, 2 | `∡BA_1A = ∡AA_1C`<br>`∡BA_1A = ∡BA_2C`<br>`∡BA_1A = ∡BA_2B_1`<br>`∡BA_1A = ∡C_1A_2C`<br>`∡BA_1A = ∡C_1A_2B_1`<br>`∡BA_1A = ∡AA_1B_2`<br>`∡BA_1A = ∡C_2A_1A` | standard | The new circle about A_1 halves the central angle at A_2. | 1 · The median through A bisects the apex angle.<br>3 · B_1 lies on A_2C.<br>4 · C_1 lies on A_2B.<br>5 · Both substitutions follow the defining lines of A_2.<br>6 · B_2 lies on A_1C.<br>7 · C_2 lies on A_1B. |
| 24 | T1 · Title 3 | `∡BB_1C = ∡AB_1B`<br>`∡BB_1C = ∡BB_1A_2`<br>`∡BB_1C = ∡C_1B_2C`<br>`∡BB_1C = ∡C_1B_2A_1`<br>`∡BB_1C = ∡AB_2C`<br>`∡BB_1C = ∡AB_2A_1`<br>`∡BB_1C = ∡C_2B_1B` | trivial | The same central angle relation at B_1 repeats with collinear ray substitutions. | – |
| 25 | T2 | `∡CAA_1 = ∡A_1AB`<br>`∡CAA_1 = ∡ABB_1`<br>`∡CAA_1 = ∡B_1BC`<br>`∡CAA_1 = ∡BCC_1`<br>`∡CAA_1 = ∡C_1CA` | trivial | Each angle is half a vertex angle of the equilateral triangle. | – |
| 26 | T2 · Title 1 | `∡A_1BB_1 = ∡C_1CA_1`<br>`∡A_1BB_1 = ∡C_1CB_2`<br>`∡A_1BB_1 = ∡C_2BB_1` | standard | Subtracting equal base angles from the two half vertex angles gives the match. | 2 · B_2 lies on CA_1.<br>3 · C_2 lies on BA_1. |

## imo-2024-p4

[Drawing](../../../examples/imo/imo-2024-p4.geo)

<!-- prettier-ignore -->
| Card | Display | Checked statements | Rating | Reason | Trivial links |
| --- | --- | --- | --- | --- | --- |
| 1 | T1 | `concurrent(line(A, P), line(Y, L), line(X, K))` | useful | Two lines joining tangent intersections to side midpoints meet on the bisector. | – |
| 2 | T1 | `concurrent(x, y, ap)` | trivial | The half turn about I sends A to the meeting point of x and y on AI. | – |
| 3 | T1 | `tangent(ω, y)` | trivial | The tangent through Y is given and is the image of AB. | – |
| 4 | T1 | `tangent(ω, x)` | trivial | The tangent through X is given and is the image of AC. | – |
| 5 | T1 | `on(midpoint(A, Y), line(K, L))` | standard | The midline KL contains the halfway point of every cevian to BC. | – |
| 6 | T1 | `on(midpoint(A, X), line(K, L))` | trivial | This repeats the same midline fact with X in place of Y. | – |
| 7 | T1 | `perpendicular(line(B, I), line(I, Y))` | standard | BI and YI bisect supplementary angles between BC and the parallel tangents. | – |
| 8 | T1 | `perpendicular(line(C, I), line(I, X))` | standard | The supplementary tangent angles at C and X give the other right angle. | – |
| 9 | T1 · Title 3 | `∡PXY = ∡PXB`<br>`∡PXY = ∡PXC`<br>`∡PXY = ∡AIL`<br>`∡PXY = ∡PIL` | key | Matching the angle at X to AIL supplies one half of the desired angle sum. | 1 · Y and B lie on the same line through X.<br>2 · Y and C lie on the same line through X.<br>4 · IA and IP are the same line. |
| 10 | T1 · Title 3 | `∡PYB = ∡PYC`<br>`∡PYB = ∡PYX`<br>`∡PYB = ∡AIK`<br>`∡PYB = ∡PIK` | key | Matching the angle at Y to AIK completes the two parts of the target sum. | 1 · B and C lie on the same line through Y.<br>2 · B and X lie on the same line through Y.<br>4 · IA and IP are the same line. |
| 11 | T1 · Placement fold | `on(I, ap)` | trivial | P was chosen on AI with I between A and P. | – |

## imo-2025-p2

[Drawing](../../../examples/imo/imo-2025-p2.geo)

<!-- prettier-ignore -->
| Card | Display | Checked statements | Rating | Reason | Trivial links |
| --- | --- | --- | --- | --- | --- |
| 1 | T1 | `on(intersect(h, line(M, E)), w)` | key | The radius line ME singles out a candidate for the required contact point. | – |
| 2 | T1 | `on(intersect(h, line(N, F)), w)` | useful | The radius through F supplies a second way to locate contact. | – |
| 3 | T1 | `on(intersect(line(N, F), line(M, E)), w)` | useful | The crossing of both radius lines lies on the target circle independently of h. | – |
| 4 | T1 | `on(intersect(line(P, H), line(B, C)), w)` | useful | The altitude through P locates a new point on the circle via BC. | – |
| 5 | T1 | `on(intersect(line(P, H), line(B, D)), w)` | useful | The other line through B locates the second end of this chord. | – |
| 6 | T1 | `on(intersect(line(P, H), line(C, E)), w)` | useful | The line CE supplies another route to the chord on PH. | – |
| 7 | T1 | `on(intersect(line(P, H), line(D, F)), w)` | standard | Exchanging the two circles gives the corresponding intercept from DF. | – |
| 8 | T1 | `on(intersect(line(B, C), line(D, P)), Γ)` | useful | The radius DP of the auxiliary circle locates a second point of Γ on BC. | – |
| 9 | T1 | `on(intersect(line(C, P), line(B, D)), Ω)` | standard | Exchanging the circles gives the companion incidence on Ω. | – |
| 10 | T1 | `concurrent(line(A, H), line(M, E), line(D, F))` | useful | The line AH links the radius through E to the chord DF. | – |
| 11 | T1 | `concurrent(line(M, A), line(C, P), line(D, H))` | useful | The altitude intersection H enters a new concurrence with the two center lines. | – |
| 12 | T1 | `concurrent(line(N, A), line(C, H), line(D, P))` | standard | The previous concurrence transfers by swapping the circles. | – |
| 13 | T1 | `concurrent(line(N, F), line(A, H), line(C, E))` | standard | Exchanging E and F gives the other concurrence on AH. | – |
| 14 | T1 | `tangent(h, w)` | key | The required tangency is now explicit. | – |
| 15 | T1 · Title 1 | `∡MCH = ∡HDM`<br>`∡MCH = ∡HDN`<br>`∡MCH = ∡HDC`<br>`∡MCH = ∡NCH`<br>`∡MCH = ∡DCH` | trivial | The altitude PH already bisects CD perpendicularly and all four base points are collinear. | – |
| 16 | T2 | `parallel(line(N, F), line(M, A))` | useful | This parallel identifies the direction of the second candidate contact line. | – |
| 17 | T2 | `∡EBA = ∡ABF` | standard | The parallel radii and the common secant give equal inscribed angles. | – |
| 18 | T2 | `∡EMH = ∡MPC` | useful | This ties the altitude through M to a base angle at the auxiliary center. | – |
| 19 | T2 | `∡EBA = ∡ADF` | trivial | The earlier angle ABF subtends AF just like ADF. | – |
| 20 | T2 | `∡BDP = ∡PME` | standard | The base angles of PCD and the previous altitude angle give this equality. | – |
| 21 | T2 | `∠BFD - ∠EMH = 90` | standard | The angle at F transfers to A and the center line supplies the right angle. | – |

## imo-2026-p2

[Drawing](../../../examples/imo/imo-2026-p2.geo)

<!-- prettier-ignore -->
| Card | Display | Checked statements | Rating | Reason | Trivial links |
| --- | --- | --- | --- | --- | --- |
| 1 | T1 · Title 2 | `∠ABK = ∠MBK`<br>`∠ABK = ∠ACL`<br>`∠ABK = ∠NCL` | trivial | The first given angle equality is repeated with M and N on the same rays. | – |
