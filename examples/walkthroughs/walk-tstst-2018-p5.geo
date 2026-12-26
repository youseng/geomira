@version 2
@writeup "## USA TSTST 2018 P5\n\nLet $ABC$ be an acute triangle with circumcircle $\\omega$, and let $H$ be the foot of the altitude from $A$ to $\\overline{BC}$. Let $P$ and $Q$ be the points on $\\omega$ with $PA=PH$ and $QA=QH$. The tangent to $\\omega$ at $P$ intersects lines $AC$ and $AB$ at $E_1$ and $F_1$ respectively; the tangent to $\\omega$ at $Q$ intersects lines $AC$ and $AB$ at $E_2$ and $F_2$ respectively. Show that the circumcircles of $\\triangle AE_1F_1$ and $\\triangle AE_2F_2$ are congruent, and the line through their centers is parallel to the tangent to $\\omega$ at $A$.\n"
@title "USA TSTST 2018 P5 · A rotation linking two tangent sections"
@layer both [visible=true]
@layer circles [visible=false]
@layer target [visible=false]
@layer feet [visible=false]
@layer turn [visible=false]
@layer chord [visible=false]
@view read [layers=main,both,-circles,-target,-feet,-turn,-chord] [ask="What does the equal-distance condition tell us about the intersections M,N of PQ with AB,AC?"] [note="PQ is the perpendicular bisector of AH, parallel to BC. Cutting both sides halfway down the altitude gives their midpoints M and N. The circumcentre O has perpendicular feet M,N on these lines."]
@view feet [layers=main,both,-circles,-target,feet,-turn,-chord] [ask="The feet of O on AB and AC are M,N. Which third foot is collinear with them for triangle AE₁F₁?"] [note="The third foot is P, by tangency. The converse of the Simson line theorem gives O on (AE₁F₁). For a direct proof, look at the right angles at P,N and at M,N."]
@view chord [layers=main,-both,circles,-target,feet,-turn,chord] [ask="Since O,P,E₁,N and O,M,A,N are cyclic, what is ∠F₁E₁O? How does that locate O on both new circles?"] [note="Modulo 180°, ∠F₁E₁O=∠PE₁O=∠PNO=∠MNO=∠MAO=∠F₁AO. Thus A,O,E₁,F₁ are concyclic. Use Q in place of P to get O on (AE₂F₂) as well."]
@view parallel [layers=main,-both,circles,target,-feet,-turn,chord] [ask="AO is a common chord. What is the direction of the line through the centres U,V?"] [note="Both centres lie on the perpendicular bisector of AO. Thus UV is perpendicular to AO and parallel to the tangent at A. To compare radii we will rotate one triangle of points on the first circle onto another on the second."]
@view turn [layers=main,-both,-circles,-target,feet,turn,-chord] [ask="Rotate around O taking P to Q. Since ∠POE₁=∠PNE₁ and ∠QOE₂=∠QNE₂, where does E₁ go?"] [note="The two angles are equal modulo 180° since P,N,Q are collinear and E₁,N,E₂ are collinear. Thus line OE₁ maps to OE₂. The tangent at P maps to the tangent at Q, so their intersection E₁ maps to E₂."]
@view finish [layers=main,-both,circles,-target,-feet,turn,chord] [ask="The rotation sends E₁ to E₂ and fixes O. Can you check it also sends F₁ to F₂, giving congruence even if A moves?"] [note="Use O,P,F₁,M and O,Q,F₂,M cyclic to show F₁ maps to F₂. The rotation fixes O, so it sends the circle through O,E₁,F₁ to that through O,E₂,F₂. These are precisely the two circles in the question."]
# Tangents at the endpoints of a chord bisecting an altitude
# Source: https://web.evanchen.cc/exams/TSTST-2018.pdf

A = (-0.5, 6) [label_angle=90, label_dist=13]
B = (-4, 0) [label_angle=265, label_dist=12]
C = (4, 0) [label_angle=0, label_dist=20]
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=gray, label="ω", label_angle=180, label_dist=9]
O = center(ω) [color=orange, label_angle=300, label_dist=9]
H = foot(A, B, C)
ah = segment(A, H) [color=gray]
P = intersect(ω, perp_bisector(A, H), along(+))
Q = intersect(ω, perp_bisector(A, H), other(P)) [label_angle=205, label_dist=10]
pq = segment(P, Q) [color=gray, dash=dashed]
u_1 = tangent(P, ω) [color=teal, layers=both]
u_2 = tangent(Q, ω) [color=blue, layers=both]
E_1 = intersect(u_1, line(A, C))
F_1 = intersect(u_1, line(A, B))
E_2 = intersect(u_2, line(A, C)) [label_angle=145, label_dist=15]
F_2 = intersect(u_2, line(A, B))
ee = segment(E_1, E_2)
ff = segment(F_1, F_2)
u = circumcircle(A, E_1, F_1) [color=teal, layers=circles]
v = circumcircle(A, E_2, F_2) [color=blue, layers=circles]
U = center(u) [layers=target]
V = center(v) [layers=target]
uv = line(U, V) [color=purple, layers=target]
t = tangent(A, ω) [color=purple, layers=target]

M = midpoint(A, B) [color=orange, layers=feet]
N = midpoint(A, C) [color=orange, label_angle=165, label_dist=17, layers=feet]
om = segment(O, M) [color=orange, layers=feet]
on = segment(O, N) [color=orange, layers=feet]
op = segment(O, P) [color=teal, layers=feet]
oq = segment(O, Q) [color=blue, layers=feet]
claim collinear(P, M, N)
claim collinear(M, N, Q)

tri = polygon(O, E_1, F_1) [color=teal, layers=turn]
tri2 = polygon(O, E_2, F_2) [color=blue, layers=turn]
claim OE_1 = OE_2
claim OF_1 = OF_2

ao = segment(A, O) [color=orange, layers=chord]
claim on(O, u)
claim on(O, v)
claim UA = VA
claim parallel(UV, t)
