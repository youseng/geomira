@version 2
@writeup "## USA TST 2019 P1\n\nLet $ABC$ be a triangle and let $M$ and $N$ denote the midpoints of $\\overline{AB}$ and $\\overline{AC}$, respectively. Let $X$ be a point such that $\\overline{AX}$ is tangent to the circumcircle of triangle $ABC$. Denote by $\\omega_B$ the circle through $M$ and $B$ tangent to $\\overline{MX}$, and by $\\omega_C$ the circle through $N$ and $C$ tangent to $\\overline{NX}$. Show that $\\omega_B$ and $\\omega_C$ intersect on line $BC$.\n"
@title "USA TST 2019 P1 · One quarter turn for both tangent circles"
@layer feet [visible=false]
@layer small [visible=false]
@layer left [visible=false]
@layer pair [visible=false]
@layer answer [visible=false]
@view step_1 [layers=main,-feet,-small,-left,-pair,-answer] [ask="Let U,V be the centres of the two tangent circles, D,E their projections on BC. Why would DE = BC/2 in the right direction help?"] [note="Use directed lengths from B toward C. The other cuts with BC are the reflections of B in D and C in E, since perpendiculars from centres bisect chords. Their coordinates on BC are 2D−B and 2E−C. These agree precisely when the vector DE is half of BC. This also handles a repeated cut at tangency."]
@view step_2 [layers=main,feet,-small,-left,-pair,-answer] [ask="MN is already half of BC. Which vector difference would have to be perpendicular to MN for the projections to agree?"] [note="Split UV into MN + NV − MU. Thus we want NV − MU perpendicular to MN. The tangencies give MU ⟂ XM and NV ⟂ XN. Try to get MU and NV from XM and XN by one fixed quarter turn and scaling."]
@view step_3 [layers=main,feet,small,-left,-pair,-answer] [ask="Let O be the centre of AMN. Why is AO perpendicular to XA, and what is AO·AM?"] [note="A dilation of factor 1/2 about A sends the original circle to AMN, preserving its tangent at A. Thus AO ⟂ XA. Since O is equidistant from A and M, the projection of AO on AM is half of AM, giving AO·AM = AM²/2 in vector notation."]
@view step_4 [layers=main,-feet,small,left,-pair,-answer] [ask="Let L be the quarter turn and scaling taking XA to AO. Why do L(XM) and MU have the same dot product with AM?"] [note="Since XM = XA + AM, we have L(XM) = AO + L(AM). The last summand is perpendicular to AM, so L(XM)·AM = AM²/2. Also U lies on the perpendicular bisector of MB, so MU projects onto AM by MB/2 = AM/2 in the same direction. Hence MU·AM = AM²/2."]
@view step_5 [layers=main,-feet,-small,left,pair,-answer] [ask="Both MU and L(XM) are perpendicular to XM. Why must they agree, and what happens on the other side?"] [note="Their difference is perpendicular to both XM and AM by the two facts above. Those directions are distinct since XA is tangent to AMN. Thus MU = L(XM), and the corresponding calculation gives NV = L(XN) using the same L."]
@view step_6 [layers=main,feet,-small,-left,pair,answer] [ask="Subtract to get NV − MU = L(MN). How does this identify the shared point on BC?"] [note="The right side is perpendicular to MN. Therefore UV projects onto BC by exactly MN, so DE = BC/2 with the required orientation. The two reflected points coincide at P, a point of both circles on BC. The midpoint and tangent conditions made one linear map work twice."]
# Two circles tangent at the midpoints of sides
# Source: https://web.evanchen.cc/exams/IMO-2019-TST.pdf

A = (-3.5, 3.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
M = midpoint(A, B)
N = midpoint(A, C)
w = circumcircle(A, B, C) [color=gray]
tgt = tangent(A, w) [color=gray, dash=dashed]
X = on(tgt, -3/4)
ax = segment(A, X)
mx = segment(M, X) [color=teal]
nx = segment(N, X) [color=blue]
U = intersect(perp(M, line(M, X)), perp_bisector(M, B)) [color=teal, layers=feet,left]
V = intersect(perp(N, line(N, X)), perp_bisector(N, C)) [color=blue, layers=feet,pair]
ω_B = circle(U, B) [color=teal, label="ω_B"]
ω_C = circle(V, C) [color=blue, label="ω_C"]
P = intersect(ω_B, line(B, C), other(B)) [color=purple, layers=answer]

D = foot(U, B, C) [color=teal, layers=feet]
E = foot(V, B, C) [color=blue, layers=feet]
drop_UD = segment(U, D) [color=orange, layers=feet]
drop_VE = segment(V, E) [color=orange, layers=feet]
drop_DE = segment(D, E) [color=orange, layers=feet]

mini = circumcircle(A, M, N) [color=orange, layers=small]
O = center(mini) [color=orange, layers=small]
half_AO = segment(A, O) [color=orange, layers=small]
half_MN = segment(M, N) [color=orange, layers=small]

left_MU = segment(M, U) [color=teal, layers=left]
left_XM = segment(X, M) [color=teal, layers=left]
r_UMX = mark_right(U, M, X) [color=teal, layers=left]

right_NV = segment(N, V) [color=blue, layers=pair]
right_XN = segment(X, N) [color=blue, layers=pair]
right_MN = segment(M, N) [color=blue, layers=pair]
r_VNX = mark_right(V, N, X) [color=teal, layers=pair]

meet_BP = segment(B, P) [color=purple, layers=answer]
meet_PC = segment(P, C) [color=purple, layers=answer]
