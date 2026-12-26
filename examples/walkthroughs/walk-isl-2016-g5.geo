@version 2
@writeup "## ISL 2016 G5\n\nLet $D$ be the foot of perpendicular from $A$ to the Euler line (the line passing through the circumcentre and the orthocentre) of an acute scalene triangle $ABC$. A circle $\\omega$ with centre $S$ passes through $A$ and $D$, and it intersects sides $AB$ and $AC$ at $X$ and $Y$ respectively. Let $P$ be the foot of altitude from $A$ to $BC$, and let $M$ be the midpoint of $BC$.\n\nProve that the circumcentre of triangle $XSY$ is equidistant from $P$ and $M$.\n"
@title "ISL 2016 G5 · Following a center between two special circles"
@layer start [visible=true]
@layer end [visible=false]
@layer guide [visible=false]
@layer feet [visible=false]
@layer caseQ [visible=false]
@layer nine [visible=false]
@layer caseR [visible=false]
@layer bisect [visible=false]
@view step_1 [layers=main,start,-end,-guide,-feet,-caseQ,-nine,-caseR,-bisect] [ask="Write O,H for the circumcenter and orthocenter of ABC. Why does S lie on the dashed line? Which two midpoints lie there too?"] [note="Since SA = SD, the allowed centers lie on the perpendicular bisector of AD. For either W = H or W = O, the midpoint of AW is equidistant from A and D by the right angle at D, and the same holds if W = D. So Q, the midpoint of AH, and R, the midpoint of AO, lie on this line too. They are distinct because ABC is scalene. Two special cases could suffice if we show that the required circumcenter varies linearly with S."]
@view step_2 [layers=main,start,-end,guide,-feet,-caseQ,-nine,-caseR,-bisect] [ask="Let Z be the midpoint of XY and K the circumcenter of XSY. Why is SK/SZ independent of S?"] [note="Since SX = SY, the perpendicular bisector of XY is SZ and contains K. The central angle XSY is twice α = ∠BAC, with 2α < 180°, so SZ = SX cos α. As KS = KX, the projection of K on SX is the midpoint of SX. Thus K lies on ray SZ and SK cos α = SX/2. Hence SK/SZ = 1/(2 cos² α), a positive constant."]
@view step_3 [layers=main,start,-end,guide,feet,-caseQ,-nine,-caseR,-bisect] [ask="SK/SZ is constant. If S moves on a line, why do X,Y and their midpoint Z each vary linearly with S?"] [note="The foot from S to AB is the midpoint of chord AX. So X is obtained by projecting S onto AB and doubling from A. Projection onto a fixed line preserves affine combinations, as do doubling and taking midpoints. Thus when S = (1 − t)Q + tR, every one of X,Y,Z is the same combination of its values at Q and R. This holds even if t is outside the interval from 0 to 1."]
@view step_4 [layers=main,-start,-end,-guide,-feet,caseQ,-nine,-caseR,-bisect] [ask="K = S + c(Z − S) for constant c, so K also varies linearly. What are X,Y when S is Q, the midpoint of AH?"] [note="The circle now has diameter AH. Its intersections U,V with AB,AC are the feet of the altitudes from C,B since H lies on those altitudes. The corresponding K is therefore the circumcenter of UQV. Where have we seen a circle through two altitude feet and the midpoint of AH?"]
@view step_5 [layers=main,-start,-end,-guide,-feet,caseQ,nine,-caseR,-bisect] [ask="U,V,Q lie on the nine-point circle. Why is its center N equidistant from P and M?"] [note="The nine-point circle contains every altitude foot and side midpoint, including P and M. For a quick derivation, scale (ABC) by one half from H. The reflected orthocenters in the sides lie on (ABC) by the supplementary-angle test and map to the feet. A maps to Q. Its antipode maps to M since that antipode and H are opposite corners of a parallelogram with B,C. Hence this image circle has center N, the midpoint of OH, and NP = NM."]
@view step_6 [layers=main,-start,-end,-guide,-feet,-caseQ,-nine,caseR,-bisect] [ask="Now S = R, the midpoint of AO. What are the new X,Y, and why is their perpendicular bisector also that of PM?"] [note="The new circle has diameter AO. Its intersections L,T with AB,AC are the projections of O, hence the side midpoints. Thus LT ∥ BC and its midpoint is the midpoint of AM. Project onto BC. A goes to P and M stays fixed, so the midpoint of LT projects to the midpoint of PM. Their perpendicular bisectors coincide, containing the new circumcenter of LRT."]
@view step_7 [layers=main,start,end,-guide,-feet,-caseQ,-nine,-caseR,bisect] [ask="The two special centers lie on the perpendicular bisector of PM. Why does this settle the original problem?"] [note="All affine combinations of two points on a fixed line lie on it. In particular, K at the given S is the combination of the two special centers with the same parameter t as S. Thus K lies on the perpendicular bisector of PM and KP = KM. The argument still works if the two special centers happen to coincide."]
# A perpendicular to the Euler line

A = (-1.5, 12)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
H = orthocenter(A, B, C)
e = line(O, H) [color=gray]
D = foot(A, e)
centers = perp_bisector(A, D) [color=gray, dash=dashed]
S = on(centers, -9/8) [label_angle=340, label_dist=10, layers=start]
ω = circle(S, A) [color=blue, label="ω", layers=start]
X = intersect(line(A, B), ω, other(A)) [layers=start]
Y = intersect(line(A, C), ω, other(A)) [layers=start]
P = foot(A, B, C)
M = midpoint(B, C)
s_1 = segment(A, D) [color=gray]
s_2 = segment(A, P) [color=gray]
K = circumcenter(X, S, Y) [label_angle=125, label_dist=6, layers=guide,end]
s_3 = segment(S, X) [color=blue, layers=start]
s_4 = segment(S, Y) [color=blue, layers=start]
s_5 = segment(K, P) [color=purple, layers=end]
s_6 = segment(K, M) [color=purple, layers=end]

Z = midpoint(X, Y) [color=orange, label_angle=205, label_dist=8, layers=guide]
xy = segment(X, Y) [color=orange, layers=guide]
sk = line(S, K) [color=purple, layers=guide]
ks = segment(K, S) [color=purple, layers=guide]

sa = segment(S, A) [color=gray, layers=feet]
sxFoot = segment(S, midpoint(A, X)) [color=orange, layers=feet]
syFoot = segment(S, midpoint(A, Y)) [color=orange, layers=feet]

Q = midpoint(A, H) [color=orange, layers=caseQ]
diamH = circle(Q, A) [color=orange, layers=caseQ]
U = foot(C, A, B) [color=teal, layers=caseQ]
V = foot(B, A, C) [color=teal, layers=caseQ]
cu = segment(C, U) [color=teal, layers=caseQ]
bv = segment(B, V) [color=teal, layers=caseQ]

N = midpoint(O, H) [color=purple, layers=nine]
npCircle = circle(N, P) [color=purple, layers=nine]
np = segment(N, P) [color=purple, layers=nine]
nm = segment(N, M) [color=purple, layers=nine]

R = midpoint(A, O) [color=blue, label_angle=295, label_dist=8, layers=caseR]
diamO = circle(R, A) [color=blue, layers=caseR]
L = midpoint(A, B) [color=teal, layers=caseR]
T = midpoint(A, C) [color=teal, layers=caseR]
lt = segment(L, T) [color=teal, layers=caseR]
om = segment(O, M) [color=gray, layers=caseR]
pmAxis = perp_bisector(P, M) [color=purple, layers=caseR]
am = segment(A, M) [color=gray, layers=caseR]

finalAxis = perp_bisector(P, M) [color=purple, layers=bisect]
