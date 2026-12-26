@version 2
@writeup "## IGO 2023 Intermediate P1\n\nPoints $M$ and $N$ are the midpoints of sides $AB$ and $BC$ of the square $ABCD$. According to the figure, we have drawn a regular hexagon and a regular $12$-gon. The points $P, Q$ and $R$ are the centers of these three polygons. Prove that $PQRS$ is a cyclic quadrilateral.\n"
@title "IGO 2023 Intermediate P1 · Measuring two angles between centres"
@layer edge [visible=false]
@layer hex [visible=false]
@layer upper [visible=false]
@layer lower [visible=false]
@layer radii [visible=false]
@layer target [visible=false]
@view start [layers=main,-edge,-hex,-upper,-lower,-radii,-target] [ask="Look at the edge shared by the hexagon and the twelve-sided polygon. What must the line of their centres do to it?"] [note="Call the common edge BE, with E below AB. Both centres Q and R are equidistant from B and E. Thus QR is the perpendicular bisector of BE. To read an angle at Q, seek a line through Q parallel to BE."]
@view normal [layers=main,edge,-hex,-upper,-lower,-radii,-target] [ask="Why is NQ parallel to BE? How large is ∠NQR, and which segment from P to a side midpoint has length NQ?"] [note="The triangles BNQ and BQE are equilateral since consecutive hexagon radii make 60°. Their union is a rhombus, giving NQ ∥ BE. Thus ∠NQR = 90°. Also NQ = BN = NP since P is the square centre."]
@view hexagon [layers=main,edge,hex,-upper,-lower,-radii,-target] [ask="NP = NQ. What is ∠PNQ? How much of the right angle NQR does QP cut off?"] [note="At N, ∠PNB = 90° and ∠BNQ = 60° are adjacent. Thus ∠PNQ = 150°. The other two angles of PNQ are each 15°. QP lies inside ∠NQR, so ∠PQR = 90° − 15° = 75°."]
@view square [layers=main,edge,hex,upper,lower,-radii,-target] [ask="At Q we found 75°. Which two lengths in triangle PMS match, and how does the dodecagon give ∠PMS?"] [note="PM = MB by the square and MB = MS by regularity. The dodecagon angle BMS is 150°. The angle PMB is 90° on the other side of MB, leaving ∠PMS = 360° − 150° − 90° = 120°. Thus ∠PSM = 30°."]
@view radii [layers=main,-edge,-hex,-upper,lower,radii,-target] [ask="∠PSM = 30°. Join R to S and M. What angle does the radius SR make with SM, and what is ∠PSR?"] [note="The two equal radii enclose a central angle of 360°/12 = 30°, so ∠MSR = 75°. At S the ray SM lies between SP and SR. Thus ∠PSR = 30° + 75° = 105°."]
@view finish [layers=main,-edge,-hex,-upper,-lower,-radii,target] [ask="The angles at Q and S are 75° and 105°. Why does their sum locate S on the circle through P,Q,R?"] [note="The two vertices Q and S are on opposite sides of PR in the given arrangement. Their angles on PR are supplementary, so PQRS is cyclic by the converse inscribed angle theorem. The two different regular polygons entered through the turns of 60° and 30°."]
# Centres of a square, a hexagon and a dodecagon

A = (-4, 1) [label_angle=135]
B = (2, 1)
C = rotate(A, B, -90)
D = translate(A, B, C)
square = polygon(A, B, C, D)
M = midpoint(A, B)
N = midpoint(B, C) [label_angle=195]
P = midpoint(A, C)

Q = rotate(N, B, -60)
E = rotate(B, Q, 60) [layers=edge]
H_1 = rotate(N, Q, -60) [hidden]
H_2 = rotate(N, Q, -120) [hidden]
H_3 = rotate(N, Q, -180) [hidden]
hexagon = polygon(B, N, H_1, H_2, H_3, E) [color=teal]

R = circumcenter(M, B, E)
S = rotate(M, R, 30) [label_angle=180]
V_1 = rotate(E, R, -30) [hidden]
V_2 = rotate(E, R, -60) [hidden]
V_3 = rotate(E, R, -90) [hidden]
V_4 = rotate(E, R, -120) [hidden]
V_5 = rotate(E, R, -150) [hidden]
V_6 = rotate(E, R, -180) [hidden]
V_7 = rotate(E, R, -210) [hidden]
V_8 = rotate(E, R, -240) [hidden]
dodecagon = polygon(S, M, B, E, V_1, V_2, V_3, V_4, V_5, V_6, V_7, V_8) [color=blue]
q = polygon(P, Q, R, S) [color=purple, dash=dashed, layers=target]

be = segment(B, E) [color=orange, width=3, layers=edge]
qr = segment(Q, R) [color=purple, width=2, layers=edge]
nq = segment(N, Q) [color=orange, width=2, layers=edge]

pn = segment(P, N) [color=teal, width=2, layers=hex]
pq = segment(P, Q) [color=teal, width=2, layers=hex]
pnq = mark_angle(P, N, Q) [color=orange, layers=hex]

nqr = mark_right(N, Q, R) [color=gray, layers=upper]
pqr = mark_angle(P, Q, R) [color=purple, layers=upper]

pm = segment(P, M) [color=orange, width=2, layers=lower]
ms = segment(M, S) [color=orange, width=2, layers=lower]
ps = segment(P, S) [color=purple, width=2, layers=lower]
pms = mark_angle(P, M, S) [color=orange, layers=lower]

mr = segment(M, R) [color=teal, layers=radii]
sr = segment(S, R) [color=teal, width=2, layers=radii]
msr = mark_angle(M, S, R) [color=teal, layers=radii]

ring = circumcircle(P, Q, R) [color=orange, dash=dashed, layers=target]
psr = mark_angle(P, S, R) [color=purple, layers=target]
