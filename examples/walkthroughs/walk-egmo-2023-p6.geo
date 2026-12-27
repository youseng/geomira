@version 2
@writeup "## EGMO 2023 P6\n\nLet $ABC$ be a triangle with circumcircle $\\Omega$. Let $S_{b}$ and $S_{c}$ respectively denote the midpoints of the arcs $AC$ and $AB$ that do not contain the third vertex. Let $N_{a}$ denote the midpoint of arc $BAC$ (the arc $BC$ containing $A$). Let $I$ be the incentre of $ABC$. Let $\\omega_{b}$ be the circle that is tangent to $AB$ and internally tangent to $\\Omega$ at $S_{b}$, and let $\\omega_{c}$ be the circle that is tangent to $AC$ and internally tangent to $\\Omega$ at $S_{c}$. Show that the line $IN_{a}$, and the line through the intersections of $\\omega_{b}$ and $\\omega_{c}$, meet on $\\Omega$.\n\nThe incentre of a triangle is the centre of its incircle, the circle inside the triangle that is tangent to all three sides.\n"
@title "EGMO 2023 P6 · A ratio carried by intersecting chords"
@layer centres [visible=false]
@layer normal [visible=false]
@layer ratio [visible=false]
@layer bisectors [visible=false]
@layer pair [visible=false]
@layer axis [visible=false]
@view step_1 [layers=main,-centres,-normal,-ratio,-bisectors,-pair,-axis] [ask="Write P = S_b, Q = S_c and N = N_a. Let IN meet Ω again at T. What pair of powers would place T on the other line?"] [note="The line through the intersections of the two smaller circles is their radical axis. Thus we want equal powers of T. A circle tangent to Ω at P is a scaled copy about P, so expect a multiple of TP² in the answer. Call the circumcentre O and radius R."]
@view step_2 [layers=main,centres,-normal,-ratio,-bisectors,-pair,-axis] [ask="Suppose the circle at P has radius tR. Its centre U lies t of the way from P to O. How does its power at T simplify?"] [note="U = (1 − t)P + tO in vector notation. Expanding TU² − t²R² gives (1 − t)TP² + t(TO² − R²), since PO = R. The second term vanishes on Ω. Now we can find the coefficient 1 − t using the tangent line AB."]
@view step_3 [layers=main,centres,normal,-ratio,-bisectors,-pair,-axis] [ask="Use the tangent to Ω at Q as a baseline. It is parallel to AB. What are the heights of A and P above this line?"] [note="Measure inward along QO. For any point Z on Ω its height is QZ²/(2R), by projecting QZ onto QO. The height of A is therefore AQ²/(2R). Since the smaller circle is tangent to AB on the P side, its lowest height is that of A. Its centre has height (1 − t)PQ²/(2R) + tR. Subtracting tR yields 1 − t = AQ²/PQ²."]
@view step_4 [layers=main,-centres,normal,ratio,-bisectors,-pair,-axis] [ask="So the power is TP²·AQ²/PQ². What ratio of TP and TQ makes the two powers equal?"] [note="Exchange P and Q to get TQ²·AP²/PQ² for the other power. Equality asks for TP/TQ = AP/AQ. The arc midpoints give AP = IP and AQ = IQ. To see the first, BP bisects B and passes through I. Both ∠IAP and the exterior angle ∠AIP of ABI are (A + B)/2. Swap B and C for the second."]
@view step_5 [layers=main,-centres,-normal,-ratio,bisectors,-pair,-axis] [ask="We want TP/TQ = IP/IQ. Since IT·IN = IP·IB = IQ·IC, which triangles compare TP with NB?"] [note="The intersecting chords through I give IT/IB = IP/IN. The included angles are vertical, so ITP and IBN are similar. In particular TP/NB = IP/IN. Pairing ITQ with ICN gives TQ/NC = IQ/IN. The same distance identities hold by continuity for aligned chords."]
@view step_6 [layers=main,-centres,-normal,-ratio,bisectors,pair,-axis] [ask="TP/NB = IP/IN and TQ/NC = IQ/IN. Where do we finally use the choice of N?"] [note="N bisects arc BAC, so NB = NC. Division gives TP/TQ = IP/IQ = AP/AQ as desired. Hence the powers at T agree, placing T on the radical axis and on Ω. The chosen midpoint made the extra chord lengths cancel."]
@view step_7 [layers=main,centres,-normal,ratio,-bisectors,-pair,axis] [ask="T is on both lines. Can we also check that the smaller circles really intersect? Compare their radii with R."] [note="The arc PQ through A has measure B + C < 180°, so ∠PAQ is obtuse. Thus PQ² > AP² + AQ². The two radius fractions 1 − AQ²/PQ² and 1 − AP²/PQ² sum to more than 1. The centres are less than R apart via O, and neither circle contains the other since each touches Ω at its own point. They cross twice. If AB = AC the two lines coincide by symmetry and T remains a common point on Ω."]
# Three arc midpoints and two internally tangent circles

A = (-3, 7.7)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Ω = circumcircle(A, B, C) [color=blue, label="Ω", label_angle=125, label_dist=23]
O = circumcenter(A, B, C) [layers=centres]
I = incenter(A, B, C)
S_b = intersect(Ω, perp_bisector(A, C), opposite_side(B, line(A, C)))
S_c = intersect(Ω, perp_bisector(A, B), opposite_side(C, line(A, B)))
N_a = intersect(Ω, perp_bisector(B, C), same_side(A, line(B, C)))
T_b = intersect(line(S_b, S_c), line(A, B)) [hidden]
T_c = intersect(line(S_b, S_c), line(A, C)) [hidden]
U = intersect(line(O, S_b), perp(T_b, line(A, B))) [layers=centres]
V = intersect(line(O, S_c), perp(T_c, line(A, C))) [layers=centres]
ω_b = circle(U, S_b) [color=teal, label="ω_b"]
ω_c = circle(V, S_c) [color=purple, label="ω_c", label_angle=180, label_dist=7]
X = intersect(ω_b, ω_c, orient(+)) [label="", width=2]
Y = intersect(ω_b, ω_c, other(X)) [label="", width=2]
g = line(X, Y) [color=gray, layers=axis]
h = line(I, N_a) [color=gray]
T = intersect(h, Ω, other(N_a)) [color=orange, layers=centres,ratio,bisectors]

c_OS_b = segment(O, S_b) [color=orange, layers=centres]
c_OS_c = segment(O, S_c) [color=orange, layers=centres]
c_TU = segment(T, U) [color=orange, layers=centres]
c_TS_b = segment(T, S_b) [color=orange, layers=centres]

base = perpendicular(S_c, line(O, S_c)) [color=gray, dash=dashed, layers=normal]
span_S_bS_c = segment(S_b, S_c) [color=purple, layers=normal]
span_S_cA = segment(S_c, A) [color=purple, layers=normal]

want_TS_b = segment(T, S_b) [color=orange, layers=ratio]
want_TS_c = segment(T, S_c) [color=orange, layers=ratio]
want_AS_b = segment(A, S_b) [color=orange, layers=ratio]
want_AS_c = segment(A, S_c) [color=orange, layers=ratio]

sim_BS_b = segment(B, S_b) [color=blue, layers=bisectors]
sim_CS_c = segment(C, S_c) [color=blue, layers=bisectors]
sim_TS_b = segment(T, S_b) [color=blue, layers=bisectors]
sim_TS_c = segment(T, S_c) [color=blue, layers=bisectors]

pair_N_aB = segment(N_a, B) [color=orange, layers=pair]
pair_N_aC = segment(N_a, C) [color=orange, layers=pair]

tail_S_bS_c = segment(S_b, S_c) [color=purple, layers=axis]
