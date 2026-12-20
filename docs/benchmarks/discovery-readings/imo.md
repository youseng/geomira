# IMO • simulated review

[All readings](README.md) · [Rating criteria](../discovery-solution-protocol.md)

## imo-2015-p3

[Drawing](../../../examples/imo/imo-2015-p3.geo)

<!-- prettier-ignore -->
| Card | Display | Checked statements | Rating | Reason | Trivial links |
| --- | --- | --- | --- | --- | --- |
| 1 | T1 | `collinear(H, M, Q)` | key | The antipode of A lies on HQ and is the reflection of H in M so the diameter line passes through M. | – |
| 2 | T1 | `on(intersect(line(B, K), line(C, H)), u)` | useful | The intersection on BK gives an extra point on the circle with diameter HQ using the altitude from C. | – |
| 3 | T1 | `on(intersect(line(C, K), line(B, H)), u)` | useful | The altitude from B supplies the complementary point on CK on the same diameter circle. | – |
| 4 | T1 | `tangent(u, v)` | key | The two specified circles touch as required. | – |
| 5 | T1 | `on(C, polar(B, u))` | useful | Conjugacy of B and C converts the diameter circle into a power relation on the line BC. | – |
| 6 | T1 · Placement fold | `on(H, af)` | trivial | H lies inside the acute triangle on the altitude AF. | – |
| 7 | T2 | `concyclic(A, F, M, Q)` | standard | The right angles at F and Q now lie on diameter AM since M lies on QH. | – |

## imo-2015-p4

[Drawing](../../../examples/imo/imo-2015-p4.geo)

<!-- prettier-ignore -->
| Card | Display | Checked statements | Rating | Reason | Trivial links |
| --- | --- | --- | --- | --- | --- |
| 1 | T1 | `collinear(A, O, X)` | key | The two secants meet on the required line of centres. | – |
| 2 | T1 | `on(intersect(line(A, F), line(E, L)), Γ)` | useful | EL passes through the antipode of F on Γ, giving a right angle at E. | – |
| 3 | T1 | `on(intersect(line(A, G), line(D, K)), Γ)` | useful | DK passes through the matching antipode of G and is perpendicular to DG. | – |
| 4 | T2 | `∡ALX = ∡ADK` | useful | The angle at L links the G secant directly to the direction of DK. | – |
| 5 | T2 · Title 4, 5 | `∡EFB = ∡CGD`<br>`∡EFB = ∡AXF`<br>`∡EFB = ∡AXK`<br>`∡EFB = ∡GXA`<br>`∡EFB = ∡GXO`<br>`∡EFB = ∡LXA`<br>`∡EFB = ∡LXO`<br>`∡EFB = ∡OXF`<br>`∡EFB = ∡OXK` | standard | Angles on the two circles transfer to X, where the line of centres exchanges F and G. | 3 · XK is XF.<br>4 · XA is already the perpendicular bisector direction of FG.<br>5 · XO follows XA.<br>6 · XL follows XG.<br>7 · XL and XO follow XG and XA.<br>8 · XO follows XA in the angle with XF.<br>9 · XO and XK follow XA and XF. |
| 6 | T2 | `∠ALG - ∠AGD = 90` | standard | The earlier angle at L and the right angle between DK and DG reduce this to AD equal to AG. | – |

## imo-2016-p1

[Drawing](../../../examples/imo/imo-2016-p1.geo)

<!-- prettier-ignore -->
| Card | Display | Checked statements | Rating | Reason | Trivial links |
| --- | --- | --- | --- | --- | --- |
| 1 | T1 | `parallel(line(B, X), line(F, D))` | useful | The parallel through B connects the translated point X with the auxiliary line FD. | – |
| 2 | T1 | `parallel(line(C, F), line(D, X))` | useful | This puts D on the line of the translated edge EX. | – |
| 3 | T1 | `parallel(line(intersect(line(B, F), line(A, D)), intersect(line(F, A), line(B, D))), line(B, A))` | useful | The two intersections cut off a triangle similar to FBA inside the extended side lines. | – |
| 4 | T1 | `concurrent(line(B, M), line(A, E), line(F, D))` | useful | The auxiliary intersection of BM and AE also lies on FD. | – |
| 5 | T1 | `parallel(ad, f)` | key | The direction of FX is now controlled by the original bisector AD for the concurrency argument. | – |
| 6 | T1 | `concurrent(b, f, m)` | key | The three lines named in the problem have a common point. | – |
| 7 | T1 | `concyclic(B, C, F, D, X)` | key | Both D and X join B on the circle with diameter CF and center M. | – |
| 8 | T1 | `on(D, ex)` | trivial | DX was already parallel to CF and EX is the parallel through X by construction. | – |
| 9 | T2 | `concyclic(B, A, D, E, M)` | useful | The second five point circle connects the two isosceles constructions to B and M. | – |
| 10 | T2 | `concyclic(F, E, M, X)` | useful | The circle identifies FEMX as an isosceles trapezoid and relates its legs and diagonals. | – |
| 11 | T2 · Title 1, 3, 6 | `FE = AE`<br>`FE = DE`<br>`FE = BM`<br>`FE = CM`<br>`FE = FM`<br>`FE = DM`<br>`FE = MX` | standard | The trapezoid legs and the offset between D and E tie FE to the radius of the first circle. | 2 · The given equality EA equals ED substitutes into the first link.<br>4 · CM and BM are radii of the established circle centered at M.<br>5 · FM and CM are equal by the midpoint construction.<br>6 · DM is another radius of the same circle centered at M.<br>7 · MX equals AE by the parallelogram so this repeats the first link. |
| 12 | T2 · Title 3 | `BD = CD`<br>`BD = AD`<br>`BD = EM`<br>`BD = FX` | standard | Equal angles on the diameter circle and equal diagonals of the two cyclic trapezoids give the common length. | 2 · The first link and the given AD equals DC give this equality directly. |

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
| 1 | T1 | `on(intersect(line(B, Q), line(E, F)), u)` | useful | The secant BQ reaches the opposite circle exactly on the contact chord EF. | – |
| 2 | T1 | `on(intersect(line(C, Q), line(E, F)), v)` | useful | The matching crossing of CQ puts a second point of the other circle on EF. | – |
| 3 | T1 | `on(intersect(line(I, Q), line(E, R)), u)` | useful | The line IQ cuts the first auxiliary circle on the incircle chord ER. | – |
| 4 | T1 | `on(intersect(line(I, Q), line(F, R)), v)` | useful | The second intersection on IQ links the other auxiliary circle to FR. | – |
| 5 | T1 | `concurrent(line(C, F), line(A, D), line(B, E))` | standard | The three contact cevians meet at the Gergonne point. | – |
| 6 | T1 | `concurrent(i, p, h)` | key | The radical axis meets DI on the required perpendicular at A. | – |
| 7 | T1 | `concyclic(D, E, F, R, P)` | trivial | All five points were chosen on the incircle. | – |
| 8 | T1 | `harmonic(E, F; R, P)` | standard | The secant RP through the intersection of the tangents at E and F gives harmonic division on the circle. | – |
| 9 | T1 | `concurrent(p, line(I, R), line(E, F))` | key | A second description of the radical axis through the crossing of IR and EF fixes its direction from P. | – |
| 10 | T1 | `conconic(B, C, I, E, F, Q)` | useful | The conic joins Q and I to the two tangencies and the base vertices. | – |
| 11 | T1 | `conconic(A, I, D, E, F, R)` | useful | A second conic ties both ends of DR to the contact pair and the axis AI. | – |
| 12 | T1 · Title 2 | `∡ADB = ∡ADC`<br>`∡ADB = ∡RIQ` | useful | The inclination of IQ to the radius IR is controlled by the contact cevian AD. | 1 · DB and DC give the same directed line. |
| 13 | T2 | `concyclic(B, C, I, Q)` | useful | The common point Q lies on the circumcircle of BIC, making its directions accessible from the base. | – |
| 14 | T2 · Title 6, 7, 9, 10, 12 | `∡ABI = ∡IBC`<br>`∡ABI = ∡IBD`<br>`∡ABI = ∡IFD`<br>`∡ABI = ∡FBI`<br>`∡ABI = ∡FDI`<br>`∡ABI = ∡RDE`<br>`∡ABI = ∡REA`<br>`∡ABI = ∡REC`<br>`∡ABI = ∡RFE`<br>`∡ABI = ∡APE`<br>`∡ABI = ∡RPE`<br>`∡ABI = ∡IQC` | standard | The contact triangle at B and DR perpendicular to EF carry the half-angle to chord RE. | 1 · BI bisects the angle at B.<br>2 · BD follows BC in that bisector equality.<br>4 · BF follows BA.<br>5 · IF and ID are equal radii in the triangle of link three.<br>8 · EC follows EA.<br>9 · RFE repeats RDE on chord RE.<br>10 · PA follows PR on the same angle over RE.<br>11 · RPE repeats the preceding angle.<br>12 · IQC repeats IBC on the earlier circle through B, C, I and Q. |
| 15 | T2 · Title 6, 7, 8, 10, 12 | `∡ACI = ∡ICB`<br>`∡ACI = ∡ICD`<br>`∡ACI = ∡IED`<br>`∡ACI = ∡ECI`<br>`∡ACI = ∡EDI`<br>`∡ACI = ∡RDF`<br>`∡ACI = ∡REF`<br>`∡ACI = ∡RFA`<br>`∡ACI = ∡RFB`<br>`∡ACI = ∡APF`<br>`∡ACI = ∡RPF`<br>`∡ACI = ∡IQB` | standard | The contact triangle at C and the normal to EF give the corresponding angle on RF. | 1 · CI bisects the angle at C.<br>2 · CD follows CB.<br>4 · CE follows CA.<br>5 · IE and ID are equal radii in the triangle of link three.<br>7 · REF and RDF subtend RF.<br>9 · FB follows FA.<br>10 · PA follows PR in the angle on RF.<br>11 · RPF repeats the preceding angle.<br>12 · IQB repeats ICB on the circle through B, C, I and Q. |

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
| 1 | T1 | `concurrent(line(Z, Y), line(X, T), line(B, D))` | standard | Pascal on the cyclic hexagon XAYZCT puts this crossing on BD. | – |
| 2 | T1 | `IT = IZ` | standard | The bisector CI makes equal inscribed angles on the chords IT and IZ. | – |
| 3 | T1 | `IY = IX` | standard | The bisector AI gives the matching equality of chords IY and IX. | – |
| 4 | T2 | `parallel(line(Z, T), line(X, Y))` | standard | The two chords share the perpendicular bisector through I and the circumcenter. | – |
| 5 | T2 · Title 1 | `∡DIB = ∡DCX`<br>`∡DIB = ∡DAZ`<br>`∡DIB = ∡YIZ`<br>`∡DIB = ∡YXZ`<br>`∡DIB = ∡YAZ`<br>`∡DIB = ∡YCZ`<br>`∡DIB = ∡YCB`<br>`∡DIB = ∡YTZ`<br>`∡DIB = ∡TIX`<br>`∡DIB = ∡TZX`<br>`∡DIB = ∡TYX`<br>`∡DIB = ∡TAX`<br>`∡DIB = ∡TAB`<br>`∡DIB = ∡TCX` | useful | The angle between the bisectors at D and B equals the inscribed angles on the two matching cross chords. | – |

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
| 24 | T2 · Title 3 | `∡BB_1C = ∡AB_1B`<br>`∡BB_1C = ∡BB_1A_2`<br>`∡BB_1C = ∡C_1B_2C`<br>`∡BB_1C = ∡C_1B_2A_1`<br>`∡BB_1C = ∡AB_2C`<br>`∡BB_1C = ∡AB_2A_1`<br>`∡BB_1C = ∡C_2B_1B` | trivial | The same central angle relation at B_1 repeats with collinear ray substitutions. | – |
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
| 1 | T1 | `on(intersect(h, line(M, E)), w)` | key | The radius ME picks out a candidate point of contact on the proposed tangent. | – |
| 2 | T1 | `on(intersect(h, line(N, F)), w)` | useful | The other radius NF supplies a second way to locate the point on h. | – |
| 3 | T1 | `on(intersect(line(N, F), line(M, E)), w)` | trivial | This recovers the same point where the two preceding radii reach h. | – |
| 4 | T1 | `on(intersect(line(P, H), line(B, C)), w)` | useful | The altitude PH meets BC at a new point of the target circle. | – |
| 5 | T1 | `on(intersect(line(P, H), line(B, D)), w)` | useful | The other crossing of PH with the circle is on BD. | – |
| 6 | T1 | `on(intersect(line(P, H), line(C, E)), w)` | useful | CE goes through the preceding BD point on the altitude. | – |
| 7 | T1 | `on(intersect(line(P, H), line(D, F)), w)` | useful | DF passes through the BC point on the altitude, completing the two crossings. | – |
| 8 | T1 | `on(intersect(line(B, C), line(D, P)), Γ)` | useful | The second intersection of BC with Γ lies on the circumradius DP. | – |
| 9 | T1 | `on(intersect(line(C, P), line(B, D)), Ω)` | useful | The other circumradius CP gives the corresponding intersection of BD with Ω. | – |
| 10 | T1 | `concurrent(line(A, H), line(M, E), line(D, F))` | useful | AH contains the crossing of ME and DF, connecting H to the prospective contact radius. | – |
| 11 | T1 | `concurrent(line(M, A), line(C, P), line(D, H))` | useful | The crossing of MA and CP lies on the line DH through the orthocentre. | – |
| 12 | T1 | `concurrent(line(N, A), line(C, H), line(D, P))` | useful | The companion crossing of NA and DP identifies the direction CH. | – |
| 13 | T1 | `concurrent(line(N, F), line(A, H), line(C, E))` | useful | AH also passes through the crossing of the other radius NF with CE. | – |
| 14 | T1 | `tangent(h, w)` | key | The parallel through H touches the required circle. | – |
| 15 | T1 · Title 1 | `∡MCH = ∡HDM`<br>`∡MCH = ∡HDN`<br>`∡MCH = ∡HDC`<br>`∡MCH = ∡NCH`<br>`∡MCH = ∡DCH` | trivial | PH is the perpendicular bisector of CD, and the remaining labels merely repeat the base line. | – |
| 16 | T2 | `concyclic(N, D, P, F)` | useful | The circle through N, D and F extends to P, relating the radius NF to DP. | – |
| 17 | T2 | `concyclic(M, C, P, E)` | useful | The companion circle through M, C and E also reaches P. | – |
| 18 | T2 | `concyclic(M, A, D, P)` | standard | The base angles of MAC, PAC and PCD give matching angles MAP and MDP. | – |
| 19 | T2 | `concyclic(N, A, C, P)` | standard | The base angles of NAD, PAD and PCD similarly give matching angles NAP and NCP. | – |
| 20 | T2 | `parallel(line(N, F), line(M, A))` | standard | The circles through NDPF and MADP transfer the same angle on the line AP to the base. | – |
| 21 | T2 · Title 2 | `∡MHC = ∡ECH`<br>`∡MHC = ∡HDB` | useful | The angle at the orthocentre connects CH to the two secant directions CE and DB. | – |
| 22 | T2 | `∡EBA = ∡ABF` | standard | The parallel radii pair the two central angles, giving equal inscribed angles at B. | – |
| 23 | T2 · Title 1 | `∠BCP = ∠PNF`<br>`∠BCP = ∠PDF` | standard | The shared crossing of BC and DF on the perpendicular bisector of CD gives the reflected angle pair. | 2 · PDF and PNF already stand on PF in the same circle. |
| 24 | T2 | `∡BDP = ∡PME` | standard | Reflecting BD to CE in PH and using the circle through MCEP transfers the angle to M. | – |
| 25 | T2 | `∡DBN = ∡EMH` | standard | The reflected base angles at B and the altitude MH convert the radius direction into this angle. | – |
| 26 | T2 | `∡HNF = ∡MBC` | standard | The matching angle uses NH perpendicular to PM and the earlier parallel between NF and MA. | – |
| 27 | T2 | `∠BEC + ∠FNH = 90` | standard | The cyclic angles on Ω and the preceding angle at N reduce the sum to a radius and chord relation. | – |
| 28 | T2 | `∠BFD - ∠EMH = 90` | standard | The corresponding cyclic angle on Γ and the earlier angle at M give the right-angle difference. | – |

## imo-2026-p2

[Drawing](../../../examples/imo/imo-2026-p2.geo)

<!-- prettier-ignore -->
| Card | Display | Checked statements | Rating | Reason | Trivial links |
| --- | --- | --- | --- | --- | --- |
| 1 | T1 · Title 2 | `∠ABK = ∠MBK`<br>`∠ABK = ∠ACL`<br>`∠ABK = ∠NCL` | trivial | The first given angle equality is repeated with M and N on the same rays. | – |
