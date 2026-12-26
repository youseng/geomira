@version 2
@writeup "## JBMO 2018 P4\n\nLet $ABC$ be an acute triangle, $A^{\\prime}, B^{\\prime}, C^{\\prime}$ the reflexions of the vertices $A, B$ and $C$ with respect to $BC, CA$, and $AB$, respectively, and let the circumcircles of triangles $ABB^{\\prime}$ and $ACC^{\\prime}$ meet again at $A_{1}$. Points $B_{1}$ and $C_{1}$ are defined similarly. Prove that the lines $AA_{1}, BB_{1}$ and $CC_{1}$ have a common point.\n"
@title "JBMO 2018 P4 · The same radical-axis test at each vertex"
@layer pair [visible=false]
@layer feet [visible=false]
@layer centre [visible=false]
@layer axis [visible=false]
@layer all [visible=false]
@view step_1 [layers=main,-pair,-feet,-centre,-axis,-all] [ask="At A, the line AA₁ is the radical axis of two circles. Which centre of ABC might have equal powers to them?"] [note="Try the circumcentre O. It lies on the perpendicular bisectors of all three sides, as do the relevant circle centres in pairs. If O has equal powers to the two circles at A, the same calculation with the letters cycled will handle the other two vertices."]
@view step_2 [layers=main,pair,-feet,-centre,-axis,-all] [ask="Call the centres of ABB′ and ACC′ respectively U and V. Why must U lie on AC and V on AB?"] [note="Line AC is the perpendicular bisector of BB′, hence contains U. Similarly AB bisects CC′ perpendicularly, so it contains V. Both are on the rays from A since ∠A is acute. Now the centre distances can be computed from the original sides."]
@view step_3 [layers=main,pair,feet,-centre,-axis,-all] [ask="Let M and N be the midpoints of AB and AC. What do right triangles AMU and ANV say about AU and AV?"] [note="UM ⟂ AB and VN ⟂ AC, since U and V are equidistant from the relevant endpoints. Thus AU cos A = AM = AB/2 and AV cos A = AN = AC/2. In particular AU·AC = AV·AB."]
@view step_4 [layers=main,pair,feet,centre,-axis,-all] [ask="Project O onto AC at N. Why does the power OU² − AU² equal OA² − AU·AC?"] [note="By Pythagoras, OU² = ON² + (AU − AN)². Subtract AU² and use ON² + AN² = OA² and 2AN = AC. Likewise OV² − AV² = OA² − AV·AB using the projection onto AB at M."]
@view step_5 [layers=main,pair,feet,centre,axis,-all] [ask="Since AU·AC = AV·AB, what does equality of the powers tell us about O and AA₁?"] [note="Their radical axis is the common chord line AA₁, so O lies on AA₁. The two centres lie on different rays from A, and the circles genuinely cross there. No ordering between a centre and a side midpoint was used."]
@view step_6 [layers=main,pair,-feet,-centre,axis,all] [ask="Cycle A,B,C. Which two further lines pass through the very same point, and why is that point unchanged?"] [note="The argument gives O on BB₁ and CC₁ as well. The circumcentre is independent of the choice of vertex, so all three lines pass through O. Finding a centre that works before choosing a vertex avoids comparing six circles at once."]
# Six circles through the reflected vertices

A = (-0.7, 9.1) [label_angle=66, label_dist=22]
B = (-4, 0) [label_angle=195, label_dist=12]
C = (4, 0) [label_angle=340, label_dist=12]
abc = polygon(A, B, C)
A' = reflect(A, line(B, C))
B' = reflect(B, line(C, A)) [label_angle=160, label_dist=8]
C' = reflect(C, line(A, B))
u = circumcircle(A, B, B') [color=blue, layers=pair]
v = circumcircle(A, C, C') [color=blue, layers=pair]
A_1 = intersect(u, v, other(A)) [label_angle=315, label_dist=8, layers=pair]
w = circumcircle(B, C, C') [color=teal, layers=all]
x = circumcircle(B, A, A') [color=teal, layers=all]
B_1 = intersect(w, x, other(B)) [layers=all]
y = circumcircle(C, A, A') [color=purple, layers=all]
z = circumcircle(C, B, B') [color=purple, layers=all]
C_1 = intersect(y, z, other(C)) [label_angle=110, label_dist=15, layers=all]
a = line(A, A_1) [layers=axis]
b = line(B, B_1) [layers=all]
c = line(C, C_1) [layers=all]
O = circumcenter(A, B, C) [color=orange, label_angle=250, label_dist=9, layers=centre,axis]

U = center(u) [color=blue, label_angle=10, label_dist=11, layers=pair]
V = center(v) [color=teal, label_angle=170, label_dist=11, layers=pair]
r_AU = segment(A, U) [color=orange, layers=pair]
r_AV = segment(A, V) [color=orange, layers=pair]

M = midpoint(A, B) [color=blue, label_angle=95, label_dist=6, layers=feet]
N = midpoint(A, C) [color=teal, label_angle=95, label_dist=6, layers=feet]
f_MU = segment(M, U) [color=orange, layers=feet]
f_NV = segment(N, V) [color=orange, layers=feet]

cent_OM = segment(O, M) [color=teal, layers=centre]
cent_ON = segment(O, N) [color=teal, layers=centre]
cent_OA = segment(O, A) [color=teal, layers=centre]
cent_OU = segment(O, U) [color=teal, layers=centre]
cent_OV = segment(O, V) [color=teal, layers=centre]
