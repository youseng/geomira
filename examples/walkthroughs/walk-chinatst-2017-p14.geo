@version 2
@writeup "## China TST 2017 P14\n\nLet $ABCD$ be a non-cyclic convex quadrilateral. The feet of perpendiculars from $A$ to $BC,BD,CD$ are $P,Q,R$ respectively, where $P,Q$ lie on segments $BC,BD$ and $R$ lies on $CD$ extended. The feet of perpendiculars from $D$ to $AC,BC,AB$ are $X,Y,Z$ respectively, where $X,Y$ lie on segments $AC,BC$ and $Z$ lies on $BA$ extended. Let the orthocenter of $\\triangle ABD$ be $H$. Prove that the common chord of circumcircles of $\\triangle PQR$ and $\\triangle XYZ$ bisects $BH$.\n"
@title "China TST 2017 P14 · Compare powers on a common chord line"
@layer projections [visible=true]
@layer pair [visible=false]
@layer opposite [visible=false]
@layer bases [visible=false]
@layer basepoint [visible=false]
@layer altitude [visible=false]
@layer radii [visible=false]
@layer tangentPair [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,projections,-pair,-opposite,-bases,-basepoint,-altitude,-radii,-tangentPair,-goal] [ask="Set B = (0,0), C = (1,0), A = (x,y), D = (u,v) above BC. Why should PQ and YZ have opposite slopes?"] [note="Write p = uy−xv and q = xu+yv. By projection Q = qD/|D|², whereas P = (x,0). Subtraction gives Q−P = v(p,q)/|D|². Similarly Z−Y = y(−p,q)/|A|². Here p > 0 by convex order and q > 0 by the base projections."]
@view step_2 [layers=main,-projections,pair,-opposite,-bases,-basepoint,-altitude,-radii,-tangentPair,-goal] [ask="Repeat from C. Which two directions describe PR and YX? Why must the directions of PQ and PR be distinct?"] [note="Write p′ = p−y+v and q′ = q−x−u+1, replacing x,u by x−1,u−1. They are again positive. The directions are (p′,q′) and (−p′,q′). We have Δ = qp′−pq′ = y(|D|²−u)−v(|A|²−x). If Δ were zero, A,D would lie on one circle through B,C with equation |W|²−Wₓ = kWᵧ, contrary to the hypothesis."]
@view step_3 [layers=main,-projections,pair,opposite,-bases,-basepoint,-altitude,-radii,-tangentPair,-goal] [ask="The circle on diameter AB contains P,Q. How do we change its power |W|²−A·W to get the power for PQR?"] [note="Subtract (a,b)·(W−P). This keeps P on the circle. Keeping Q requires ap+bq = 0. To include R, use the circle on diameter AC through P,R. Its power differs from the AB power by −(Wₓ−x). Hence (a−1)p′+bq′ = 0. These equations give a = qp′/Δ and b = −pp′/Δ."]
@view step_4 [layers=main,-projections,pair,opposite,bases,-basepoint,-altitude,-radii,-tangentPair,-goal] [ask="How do the reversed slopes give the power for XYZ? Which point on BC must now be on both circles?"] [note="Use |W|²−D·W−(a,−b)·(W−Y). The same two equations now put Z and X on this circle by the diameters DB and DC. At W = (t,0) the two powers become (t−x)(t−a) and (t−u)(t−a). Thus N = (a,0) is common. The positivity of qp′ and pq′ puts a outside [0,1]."]
@view step_5 [layers=main,-projections,-pair,-opposite,-bases,basepoint,altitude,-radii,-tangentPair,-goal] [ask="Let M = H/2 and h = Hᵧ. How does the altitude condition H·A = H·D = q imply ph = (u−x)q?"] [note="Subtract x(H·D) from u(H·A). The first coordinates cancel, giving the desired identity. Since ap+bq = 0, it follows that a(u−x)+bh = 0. The appearance of h here explains why the midpoint of BH is natural."]
@view step_6 [layers=main,-projections,-pair,-opposite,-bases,basepoint,altitude,radii,-tangentPair,-goal] [ask="Subtract the two powers at M. Why does every term vanish?"] [note="Their difference is (D−A)·M+a(x−u)−bh. The first term is zero because BH is perpendicular to AD, and the rest vanishes by the previous step. Hence M lies on the radical axis. We can check that the common chord is genuine by comparing the tangents."]
@view step_7 [layers=main,-projections,-pair,-opposite,-bases,basepoint,-altitude,-radii,tangentPair,-goal] [ask="Write φ,ψ for the inclinations of PQ,PR. Why are the two circles never tangent at N?"] [note="Use line directions modulo 180°. On a circle the tangent direction at P is PQ+PR−QR, by the tangent and chord theorem. On the diameter AD circle use the same formula at A and D. Its tangents there are parallel, so QR−XZ = AQ+AR−DZ−DX = BD+CD−AB−AC. Now φ = 90°+BD−AB and ψ = 90°+CD−AC by the projection formulas (the relative cosine and sine from AB to BD are proportional to q and −p). Thus QR−XZ = φ+ψ. The two tangent directions at P,Y differ by 2φ+2ψ−(QR−XZ) = φ+ψ, strictly between 0° and 180°. Reflection in a vertical diameter interchanges tangents at the two horizontal intercepts. The tangents at N are therefore distinct and there is a second intersection V."]
@view step_8 [layers=main,projections,-pair,-opposite,-bases,basepoint,-altitude,-radii,-tangentPair,goal] [ask="Does the midpoint have to lie between N and V, or only on the common chord line?"] [note="Only the line is guaranteed. For B = (0,0), C = (1,0), A = (1/10,1/10), D = (3/5,1/10), all feet have the required positions. We get H = (0,7/10), a = −7/30 and b = 1/6. Both powers at M are 7/1200 > 0, so the common chord line bisects BH on its extension. In the displayed configuration M lies on the segment."]
# A common chord of the circumcircles of two pedal triangles
# Source: https://artofproblemsolving.com/community/c6h1406290p7878186
# Test 3, Day 1, Problem 2.

A = (-3.68, 3.78) [label_angle=20, label_dist=8]
B = (-5, 0)
C = (5, 0)
D = (1.38, 3.12)
abcd = polygon(A, B, C, D)
ac = segment(A, C)
bd = segment(B, D)
P = foot(A, B, C) [color=blue, label_angle=270]
Q = foot(A, B, D) [color=blue]
R = foot(A, C, D) [color=blue]
X = foot(D, A, C) [color=teal, label_angle=320, label_dist=8]
Y = foot(D, B, C) [color=teal]
Z = foot(D, B, A) [color=teal, label_angle=91]
dr = segment(D, R) [dash=dashed]
az = segment(A, Z) [dash=dashed]
ap = segment(A, P) [color=blue, layers=projections]
aq = segment(A, Q) [color=blue, layers=projections]
ar = segment(A, R) [color=blue, layers=projections]
dx = segment(D, X) [color=teal, layers=projections]
dy = segment(D, Y) [color=teal, layers=projections]
dz = segment(D, Z) [color=teal, layers=projections]
H = orthocenter(A, B, D) [label_angle=125]
bh = segment(B, H) [color=purple, width=2]
M = midpoint(B, H) [color=purple, layers=basepoint]
u = circumcircle(P, Q, R) [color=blue]
v = circumcircle(X, Y, Z) [color=teal]
U = intersect(u, line(B, C), other(P)) [label="N", color=orange, layers=basepoint]
V = intersect(u, v, other(U)) [color=purple, layers=goal]
uv = segment(U, V) [color=purple, width=2, layers=goal]

left_PQ = segment(P, Q) [color=orange, layers=pair]
left_YZ = segment(Y, Z) [color=orange, layers=pair]

right_PR = segment(P, R) [color=purple, layers=opposite]
right_YX = segment(Y, X) [color=purple, layers=opposite]

bc1 = diameter_circle(A, B) [color=blue, dash=dashed, layers=bases]
bc2 = diameter_circle(D, B) [color=teal, dash=dashed, layers=bases]

axis_UB = segment(U, B) [color=orange, dash=dashed, layers=basepoint]

h_AQ = segment(A, Q) [color=purple, layers=altitude]
h_AH = segment(A, H) [color=purple, layers=altitude]
h_DZ = segment(D, Z) [color=purple, layers=altitude]
h_DH = segment(D, H) [color=purple, layers=altitude]
h_BH = segment(B, H) [color=purple, layers=altitude]

pow_MP = segment(M, P) [color=orange, layers=radii]
pow_MY = segment(M, Y) [color=orange, layers=radii]

ad = diameter_circle(A, D) [color=gray, dash=dashed, layers=tangentPair]
ang_AQ = segment(A, Q) [color=orange, layers=tangentPair]
ang_AR = segment(A, R) [color=orange, layers=tangentPair]
ang_DZ = segment(D, Z) [color=orange, layers=tangentPair]
ang_DX = segment(D, X) [color=orange, layers=tangentPair]
ang_QR = segment(Q, R) [color=orange, layers=tangentPair]
ang_XZ = segment(X, Z) [color=orange, layers=tangentPair]
