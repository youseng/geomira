@version 2
@writeup "## ISL 2019 G8\n\nLet $\\mathcal{L}$ be the set of all lines in the plane and let $f$ be a function that assigns to each line $\\ell\\in\\mathcal{L}$ a point $f(\\ell)$ on $\\ell$. Suppose that for any point $X$, and for any three lines $\\ell_1$, $\\ell_2$, $\\ell_3$ passing through $X$, the points $f(\\ell_1)$, $f(\\ell_2)$, $f(\\ell_3)$ and $X$ lie on a circle.\n\nProve that there is a unique point $P$ such that $f(\\ell)=P$ for any line $\\ell$ passing through $P$.\n"
@title "ISL 2019 G8 · Finding a common point from six points on a line"
@layer given [visible=true]
@layer circle [visible=true]
@layer core [visible=false]
@layer tri [visible=false]
@layer pair [visible=false]
@layer six [visible=false]
@layer four [visible=false]
@layer group [visible=false]
@layer other [visible=false]
@layer line [visible=false]
@view collect [layers=main,given,circle,-core,-tri,-pair,-six,-four,-group,-other,-line] [ask="At X, can one circle g(X) contain X and every value f(ℓ) from a line through X, even when some values equal X?"] [note="Two values distinct from X on different lines form a noncollinear triple with X. They determine a circle, and the hypothesis puts every other value on it. With at most one such value, choose any circle through X and that value if present. Make a choice for every X."]
@view three [layers=main,-given,circle,core,tri,-pair,-six,-four,-group,-other,-line] [ask="For triangle XAB, suppose U = f(XA), V = f(XB), H = f(AB) avoid the vertices. Which triples determine g(X), g(A), g(B)?"] [note="Each line selects a point on both corresponding circles. Here the circles are XUV, AUH and BVH. Each pair is distinct, since two vertices and their chosen point are collinear. Look for a second common point by Miquel’s theorem. The drawing illustrates projections onto lines from a fixed point. No perpendicularity is assumed."]
@view miquel [layers=main,-given,circle,core,tri,pair,-six,-four,group,-other,-line] [ask="The circles AUH and BVH meet at H and P, counting tangency twice. In the ordinary case, how does ∠UPH + ∠HPV put P on XUV?"] [note="Modulo 180° the sum is ∠UAH + ∠HBV = ∠UXV, so all three second intersections agree. In a tangent pair, count the contact twice. Coincidences follow by perturbing the three marked side points independently, then taking limits. The circles stay distinct and the second point varies continuously, as the reflection of the first in the line of centres."]
@view choose [layers=main,-given,circle,core,-tri,-pair,six,-four,-group,-other,-line] [ask="The second intersections agree. Choose six points on m other than H = f(m), and X off m and their circles. How many miss g(X)?"] [note="Choose X on neither m nor any of the six associated circles. This excludes only finitely many curves. Its own circle g(X) can contain at most two of the six points. Keep four off g(X), labelled A, B, C, D. For each of them, say A, f(XA) is neither X nor A because it lies on both circles."]
@view common [layers=main,-given,circle,core,-tri,-pair,-six,four,group,-other,-line] [ask="Keep four points A, B, C, D off g(X). Why do all six pairs of their circles have the same second meeting P after H?"] [note="Because f(XA) lies on both g(X) and g(A), it cannot be X or A. The same holds for the other three. For each pair, Miquel gives the same second meeting as for X and either member. Triangles sharing a side through X thus give the same point. Call it P. If P lies on m it must be H, because g(A) and g(B) cut m at A, H and B, H respectively."]
@view extend [layers=main,-given,-circle,core,-tri,-pair,-six,four,group,other,-line] [ask="All four circles contain P, with P = H if P lies on m. For Z off m and all four circles, why must g(Z) also contain P?"] [note="At most two of A, B, C, D lie on g(Z). Choose the other two. The triangle they form with Z has no assigned vertex, so its circle at Z contains the already fixed second meeting of their circles. Thus g(Z) contains P."]
@view secant [layers=main,-given,-circle,-core,-tri,-pair,-six,-four,group,other,line] [viewport=3.4,0.6,57] [frame=350,450] [ask="On ℓ through P, ℓ ≠ m, choose distinct eligible Z and T away from P. Both g(Z) and g(T) contain P. What can f(ℓ) be?"] [note="Only finitely many points of ℓ are excluded. The chosen value must lie in both g(Z) ∩ ℓ = {P, Z} and g(T) ∩ ℓ = {P, T}. Thus f(ℓ) = P. If m itself passes through P we already know P = H = f(m)."]
@view unique [layers=main,-given,-circle,-core,-tri,-pair,-six,-four,group,other,line] [viewport=3.4,0.6,57] [frame=350,450] [ask="Every line through P selects P. If a different point also had this property, which single line would give a contradiction?"] [note="The line joining the two points would have to select both of them. Since f assigns a single point, uniqueness follows."]
# Three concurrent lines and their assigned points

# One triple of lines illustrating the hypothesis.
X = (-4, 0) [label_angle=112.5, label_dist=9, layers=circle]
O = (0, 0) [hidden]
w = circle(O, X) [color=gray, layers=circle]
F_1 = on(w, 108) [color=blue, label="f(ℓ₁)", layers=given]
F_2 = on(w, 15) [color=teal, label="f(ℓ₂)", layers=given]
F_3 = on(w, -80) [color=purple, label="f(ℓ₃)", label_angle=225, label_dist=9, layers=given]
a = line(X, F_1) [color=blue, label="ℓ₁", label_angle=155, label_dist=11, layers=given]
b = line(X, F_2) [color=teal, label="ℓ₂", layers=given]
c = line(X, F_3) [color=purple, label="ℓ₃", layers=given]

P = reflect(X, O) [color=orange, layers=group]

A = (-5, -2.8) [layers=core]
B = (1, -2.8) [label_angle=241, label_dist=8, layers=core]
m = line(A, B) [color=gray, label="m", label_angle=270, label_dist=14, layers=core]
H = foot(P, m) [color=orange, layers=core]

U = foot(P, line(X, A)) [color=blue, layers=tri]
V = foot(P, line(X, B)) [color=teal, layers=tri]
xa = line(X, A) [color=blue, layers=tri]
xb = line(X, B) [color=teal, layers=tri]

g_A = circumcircle(A, U, H) [color=blue, layers=pair]
g_B = circumcircle(B, V, H) [color=teal, layers=pair]
up = segment(U, P) [color=orange, layers=pair]
vp = segment(V, P) [color=orange, layers=pair]
hp = segment(H, P) [color=orange, layers=pair]

C_1 = (-1.5, -2.8) [label="C", layers=six]
D_1 = (-0.5, -2.8) [label="D", layers=six]
Y = intersect(m, w, along(-)) [layers=six]
Z_1 = intersect(m, w, along(+)) [label="Y′", label_angle=109, label_dist=8, layers=six]

C = (-1.5, -2.8) [layers=four]
D = (-0.5, -2.8) [layers=four]
wa = circle(midpoint(A, P), A) [color=blue, layers=four]
wb = circle(midpoint(B, P), B) [color=teal, layers=four]
wc = circle(midpoint(C, P), C) [color=orange, layers=four]
wd = circle(midpoint(D, P), D) [color=purple, layers=four]

Z = (2, 2) [layers=other]
wz = circle(midpoint(Z, P), Z) [color=orange, layers=other]

T = divide(P, Z, -1/2) [layers=line]
l = line(Z, P) [color=purple, label="ℓ", layers=line]
wt = circle(midpoint(T, P), T) [color=teal, layers=line]
