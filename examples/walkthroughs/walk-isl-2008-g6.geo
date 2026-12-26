@version 2
@writeup "## ISL 2008 G6\n\nThere is given a convex quadrilateral $ABCD$.\n\nProve that there exists a point $P$ inside the quadrilateral such that $\\angle PAB+\\angle PDC$ $=\\angle PBC+\\angle PAD$ $=\\angle PCD+\\angle PBA$ $=\\angle PDA+\\angle PCB=90^\\circ$ if and only if the diagonals $AC$ and $BD$ are perpendicular.\n"
@title "ISL 2008 G6 · Building the rectangle of four perpendicular feet"
@layer diagonals [visible=true]
@layer rays [visible=false]
@layer feet [visible=false]
@layer rectangle [visible=false]
@layer local [visible=false]
@layer centers [visible=false]
@layer origin [visible=false]
@layer reflect [visible=false]
@layer checks [visible=false]
@view step_1 [layers=main,diagonals,-rays,-feet,-rectangle,-local,-centers,-origin,-reflect,-checks] [ask="Assume an interior point P satisfies all four angle sums. Where do its perpendicular feet on the four side lines land?"] [note="Call the feet on AB,BC,CD,DA respectively K,L,M,N. Every angle in a sum is positive and has a positive complement, so all eight are acute. Hence each foot lies strictly inside its side. Try to read one angle sum at N using the two adjacent pairs of right angles."]
@view step_2 [layers=main,-diagonals,rays,feet,-rectangle,local,-centers,-origin,-reflect,-checks] [ask="The circles with diameters AP and DP both pass through N. What does ∠PAB + ∠PDC become at N?"] [note="The right angles make A,K,P,N cyclic and D,N,P,M cyclic. Therefore ∠PAB = ∠PNK and ∠PDC = ∠PNM. The feet K,M are on opposite sides of NP. In fact, orient AD to the right with P above it. The outward normal PK to AB points left, and PM to DC points right. The sum is ∠KNM, hence a right angle."]
@view step_3 [layers=main,-diagonals,rays,feet,rectangle,-local,-centers,-origin,-reflect,-checks] [ask="Cycling the labels gives a rectangle KLMN. How can the centers of the circles on AP and CP connect it to AC?"] [note="The centers U,V of the circles with diameters AP,CP lie on the perpendicular bisectors of KN and LM respectively. These are the same line because KLMN is a rectangle. Thus UV ∥ KL. But U,V are midpoints on AP,CP, so UV ∥ AC as well."]
@view step_4 [layers=main,diagonals,rays,feet,rectangle,-local,centers,-origin,-reflect,-checks] [ask="We have AC ∥ KL. What about BD? Which direction of the statement have we established?"] [note="The same reasoning at B,D gives BD ∥ KN. Thus AC ⟂ BD. This was the necessary condition. Conversely we need a point whose feet form a rectangle inside the sides. Once found, the four angle computations can be read backwards."]
@view step_5 [layers=main,diagonals,-rays,feet,rectangle,-local,-centers,origin,-reflect,-checks] [ask="Now let the perpendicular diagonals meet at R. Cut AB,AD from A and CB,CD from C at the same fraction t. What shape results?"] [note="Use axes along AC and BD with A=(−a,0), C=(c,0), B=(0,−b), D=(0,d), all four lengths positive. For 0 < t < 1 write s = 1 − t. The four cuts are K=(−as,−bt), L=(cs,−bt), M=(cs,dt), N=(−as,dt). They form a rectangle. A candidate for P should make KP perpendicular to AB and NP perpendicular to AD."]
@view step_6 [layers=main,diagonals,-rays,feet,rectangle,-local,-centers,origin,reflect,-checks] [ask="Try reflecting R in the rectangle’s center. What are P and vector KP, and which equation makes KP ⟂ AB?"] [note="The opposite corners K and M have sum P = ((c − a)s,(d − b)t). Thus KP = (cs,dt) in vectors. Its dot product with AB = (a,−b) is acs − bdt. To make this zero choose t = ac/(ac + bd), which lies strictly between 0 and 1."]
@view step_7 [layers=main,-diagonals,rays,feet,rectangle,-local,-centers,origin,-reflect,checks] [ask="Choosing ac(1 − t) = bdt makes KP ⟂ AB. Why do the other three perpendiculars work at the same time?"] [note="The vectors LP, MP, NP are (−as,dt), (−as,−bt), (cs,−bt). Dot them with BC = (c,b), CD = (−c,d), DA = (−a,−d) respectively. Each result is either acs − bdt or its negative, hence zero. Therefore the four cuts really are the feet of P."]
@view step_8 [layers=main,diagonals,rays,feet,rectangle,-local,-centers,-origin,-reflect,checks] [ask="Why is P interior, and how do the right angles of KLMN recover all four original sums?"] [note="R lies strictly in the rectangle because each coordinate is between a negative and a positive endpoint. Its reflection P in the rectangle’s center also lies strictly inside, hence inside ABCD by convexity. All feet are interior to their sides. Each right angle of the rectangle equals one required sum by the same two cyclic quadrilaterals used at N. Thus perpendicularity suffices too."]

A = (-4, 0)
B = (0, -3)
C = (3, 0)
D = (0, 6)
q = polygon(A, B, C, D)
R = intersect(line(A, C), line(B, D)) [color=purple, layers=origin]
cut = dist(A, R)*dist(C, R) / (dist(A, R)*dist(C, R) + dist(B, R)*dist(D, R))
K = homothety(B, A, cut) [color=orange, layers=feet]
L = homothety(B, C, cut) [color=orange, layers=feet]
M = homothety(D, C, cut) [color=orange, layers=feet]
N = homothety(D, A, cut) [color=orange, layers=feet]
P = reflect(R, midpoint(K, M)) [color=purple, layers=rays,reflect]
s_1 = segment(P, A) [color=teal, layers=rays]
s_2 = segment(P, B) [color=teal, layers=rays]
s_3 = segment(P, C) [color=teal, layers=rays]
s_4 = segment(P, D) [color=teal, layers=rays]
s_5 = segment(A, C) [color=gray, dash=dashed, layers=diagonals]
s_6 = segment(B, D) [color=gray, dash=dashed, layers=diagonals]

cuts = polygon(K, L, M, N) [color=orange, layers=rectangle]

ap = diameter_circle(A, P) [color=blue, layers=local]
dp = diameter_circle(D, P) [color=teal, layers=local]
np = segment(N, P) [color=orange, layers=local]
m_PNK = mark_angle(P, N, K) [color=orange, layers=local]
m_PNM = mark_angle(P, N, M) [color=orange, layers=local]

U = midpoint(A, P) [color=blue, layers=centers]
V = midpoint(C, P) [color=blue, layers=centers]
uv = line(U, V) [color=blue, layers=centers]
first = diameter_circle(A, P) [color=blue, layers=centers]
opposite = diameter_circle(C, P) [color=teal, layers=centers]

W = midpoint(K, M) [color=orange, label_angle=160, label_dist=8, layers=reflect]
rp = segment(R, P) [color=purple, layers=reflect]
km = segment(K, M) [color=orange, layers=reflect]
kp = segment(K, P) [color=blue, layers=reflect]

p_KP = segment(K, P) [color=purple, layers=checks]
p_LP = segment(L, P) [color=purple, layers=checks]
p_MP = segment(M, P) [color=purple, layers=checks]
p_NP = segment(N, P) [color=purple, layers=checks]
r_PKA = mark_right(P, K, A) [color=orange, layers=checks]
r_PLB = mark_right(P, L, B) [color=orange, layers=checks]
r_PMC = mark_right(P, M, C) [color=orange, layers=checks]
r_PND = mark_right(P, N, D) [color=orange, layers=checks]
