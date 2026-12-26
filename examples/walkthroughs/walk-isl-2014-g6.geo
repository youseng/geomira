@version 2
@writeup "## ISL 2014 G6\n\nLet $ABC$ be a fixed acute-angled triangle. Consider some points $E$ and $F$ lying on the sides $AC$ and $AB$, respectively, and let $M$ be the midpoint of $EF$. Let the perpendicular bisector of $EF$ intersect the line $BC$ at $K$, and let the perpendicular bisector of $MK$ intersect the lines $AC$ and $AB$ at $S$ and $T$, respectively. We call the pair $(E,F)$ interesting, if the quadrilateral $KSAT$ is cyclic. Suppose that the pairs $(E_1,F_1)$ and $(E_2,F_2)$ are interesting.\n\nProve that $\\frac{E_1E_2}{AB}=\\frac{F_1F_2}{AC}$.\n"
@title "ISL 2014 G6 · Replace two pairs by one invariant"
@layer first [visible=true]
@layer second [visible=false]
@layer pairtwo [visible=false]
@layer axes [visible=false]
@layer normal [visible=false]
@layer base [visible=false]
@layer compare [visible=false]
@view read [layers=main,first,-second,-pairtwo,-axes,-normal,-base,-compare] [ask="Keep the placed points fixed. Work with pair 1 and drop its subscripts. Which relation involving just AE and AF would let us subtract?"] [note="If AE/AB + AF/AC had a fixed value, subtraction and absolute values would prove the claim. It is natural to expect a linear relation because K lies on BC. We need to translate cyclicity into a formula for K."]
@view axes [layers=main,first,-second,-pairtwo,axes,-normal,-base,-compare] [ask="Use M as origin and MF as unit. Take F = (−1,0), E = (1,0), A = (p,q), K = (0,2qt). Where is the line ST?"] [note="Use q > 0. Since ST is the perpendicular bisector of MK, it has height qt. The parallel section of triangle AEF gives S,T with abscissas pt ± (1 − t). The circle through S,T has its centre above or below their midpoint, so write its centre as (pt,v)."]
@view exclude [layers=main,first,-second,-pairtwo,axes,normal,-base,-compare] [ask="Comparing the distances to A and K gives (1 − 2t)(p² + q² + 2tq² − 2qv) = 0. Why is t = 1/2 impossible?"] [note="It would mean AK ∥ EF. Then K lies outside segment BC because every cevian from A meets EF. Drop the altitude from A to BC. Its foot lies inside BC by acuteness. Thus KA has positive dot product with each of KB and KC, so all of triangle ABC is strictly on the A side of the line through K perpendicular to KA. Yet M lies on that line."]
@view solve [layers=main,first,-second,-pairtwo,axes,normal,-base,-compare] [ask="Substitute 2qv = p² + q² + 2tq² into the equal radii at K and S. Which factor comes from S = T?"] [note="The equation is p²t² + (2qt − v)² = (1 − t)² + (qt − v)². On substitution it reduces to (1 − t)[1 + t(p² + q² − 1)] = 0. The case t = 1 collapses S and T at A. Thus the height of K is −2q/(p² + q² − 1)."]
@view turn [layers=main,first,-second,-pairtwo,-axes,-normal,base,-compare] [ask="The area and dot product of AE and AF give tan A = 2q/(p² + q² − 1). What shape has just emerged at K?"] [note="Because A is acute, the denominator is positive. K is on the side of EF away from A, with MK = MF tan A. Thus the base angles of EFK both equal A. Return to the original scale."]
@view vectors [layers=main,first,-second,-pairtwo,-axes,normal,base,-compare] [ask="Take A as origin and u, v as unit vectors along AB, AC. Put e = AE, f = AF. Can you express K in the basis u, v?"] [note="Orient the plane so the turn from u to v is positive. With J a positive quarter-turn, 2K = ev + fu − tan A · J(ev − fu). Write c = cos A and s = sin A. Since Ju = (v − cu)/s and Jv = (cv − u)/s, this simplifies to 2cK = eu + fv."]
@view constant [layers=main,-first,second,pairtwo,-axes,-normal,-base,-compare] [ask="K lies on BC, so the coefficients of B and C in K add to 1. Which fixed value did the first question predict?"] [note="Since B = AB·u and C = AC·v, we have e/AB + f/AC = 2 cos A. Note the swapped denominators. The argument works for a point on the full line BC, because affine coefficients may be negative."]
@view finish [layers=main,-first,-second,pairtwo,-axes,-normal,-base,compare] [ask="Write the same identity for pair 2. What does the minus sign tell you about the way E and F move along their sides?"] [note="Subtract to obtain (AE₁ − AE₂)/AB = −(AF₁ − AF₂)/AC. Thus increasing AE decreases AF. Since the points lie on the indicated sides, taking absolute values gives E₁E₂/AB = F₁F₂/AC. The two endpoint displacements are linked by one constant."]
# Two interesting pairs on the sides of a triangle

A = (-1.5, 8)
B = (-4, 0) [label_angle=195, label_dist=12]
C = (4, 0)
abc = polygon(A, B, C)
b = line(A, B) [color=gray, dash=dashed]
c = line(A, C) [color=gray, dash=dashed]
m = line(B, C) [color=gray, dash=dashed]
# Both F points start at exact positions. Recheck the conditions after dragging.
E_1 = on(segment(A, C), 9/20)
# After a new snap, rounding can make the exact claim read False.
# Guided lesson for isl-2014-g6
# Move F_1 such that dist(F_1, line(A, B)) = 0 and K_1 on w_1
F_1 = (-8019/2248, 1946/1405)
M_1 = midpoint(E_1, F_1) [layers=first]
K_1 = intersect(perp_bisector(E_1, F_1), m) [layers=first]
u_1 = perp_bisector(M_1, K_1) [color=blue, dash=dashed, layers=first]
S_1 = intersect(u_1, c) [layers=first]
T_1 = intersect(u_1, b) [layers=first]
w_1 = circumcircle(S_1, A, T_1) [color=blue, layers=first]
s_1 = segment(E_1, F_1) [color=blue, layers=first]
s_2 = segment(M_1, K_1) [color=blue, layers=first]
E_2 = on(segment(A, C), 3/4) [layers=pairtwo]
# After a new snap, rounding can make the exact claim read False.
# Move F_2 such that dist(F_2, line(A, B)) = 0 and K_2 on w_2
F_2 = (-5757/2248, 1294/281) [layers=pairtwo]
M_2 = midpoint(E_2, F_2) [label_angle=120, label_dist=9, layers=second]
K_2 = intersect(perp_bisector(E_2, F_2), m) [layers=second]
u_2 = perp_bisector(M_2, K_2) [color=teal, dash=dashed, layers=second]
S_2 = intersect(u_2, c) [layers=second]
T_2 = intersect(u_2, b) [label_angle=15, label_dist=11, layers=second]
w_2 = circumcircle(S_2, A, T_2) [color=teal, layers=second]
s_3 = segment(E_2, F_2) [color=teal, layers=second]
s_4 = segment(M_2, K_2) [color=teal, layers=second]

N = midpoint(S_1, T_1) [label_angle=150, label_dist=9, layers=axes]
xaxis = line(E_1, F_1) [color=orange, layers=axes]
yaxis = line(K_1, M_1) [color=purple, layers=axes]
na = segment(A, M_1) [color=orange, layers=axes]

O = center(w_1) [label_angle=120, label_dist=8, layers=normal]
onseg = segment(O, N) [color=purple, dash=dashed, layers=normal]
ok = segment(O, K_1) [color=purple, layers=normal]
oa = segment(O, A) [color=purple, layers=normal]

eq = polygon(E_1, K_1, F_1) [color=orange, layers=base]
aef = mark_angle(E_1, A, F_1) [color=orange, layers=base]
efk = mark_angle(E_1, F_1, K_1) [color=orange, layers=base]

se = segment(E_1, E_2) [color=orange, layers=compare]
sf = segment(F_1, F_2) [color=purple, layers=compare]

claim on(K_1, w_1)
claim on(K_2, w_2)
claim ∠E_1F_1K_1 = ∠E_1AF_1
claim E_1E_2/AB = F_1F_2/AC
