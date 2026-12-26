@version 2
@writeup "## Iran TST 2015 P18\n\n$H$ is the foot of the altitude of vertex $A$ of triangle $ABC$ and $H'$ is the reflection of $H$ with respect to the midpoint of $BC$. If tangents to the circumcircle of triangle $ABC$ at points $B$ and $C$ intersect each other at $X$ and the perpendicular to $XH'$ at $H'$ intersects lines $AB$ and $AC$ at $Y$ and $Z$, respectively, prove that $\\angle YXB=\\angle ZXC$.\n"
@title "Iran TST 2015 P18 · Keep the signs when comparing two turns"
@layer paper [visible=true]
@layer goal [visible=true]
@layer normal [visible=false]
@layer section [visible=false]
@layer paired [visible=false]
@layer different [visible=false]
@view read [layers=main,paper,goal,-normal,-section,-paired,-different] [ask="The drawing is acute. Will equal turns between lines always give equal angles between rays? Which signs would you want to keep?"] [note="First compare the directed angles modulo 180°. We will then check the ordinary-angle interpretation. Take B = (−1,0), C = (1,0), A = (u,v) with v > 0. Thus H′ = (−u,0). Only consider configurations where the intersections in the statement are defined."]
@view pole [layers=main,paper,-goal,normal,-section,-paired,-different] [ask="Put h = u²+v²−1. Where are the circumcentre O and the intersection X of the two tangents?"] [note="From OA = OB we obtain O = (0,h/(2v)). Perpendicularity of OB and XB gives X = (0,t), with t = −2v/h. If h = 0 the tangents are parallel."]
@view equation [layers=main,paper,-goal,-normal,section,-paired,-different] [ask="Write an equation for YZ. To keep track of the order on AB, put Y = B+s(A−B). Which signs can s have?"] [note="The normal XH′ has direction (u,t), so u(x+u)+ty = 0. Substitution gives s[u(u+1)+tv] = u(1−u). Let p = |A−B|², q = |A−C|² and m = up+2v², n = −uq+2v²."]
@view pair [layers=main,paper,-goal,-normal,section,paired,-different] [ask="Simplify s using h[u(u+1)+tv] = (u−1)m. How can symmetry supply Z with no new computation?"] [note="Thus Y−B = −uh(A−B)/m. Reflect the axes and interchange B,C to obtain Z−C = uh(A−C)/n. The cases u = ±1 make one named intersection nonunique, and a zero remaining denominator gives a parallel."]
@view complex [layers=main,paper,goal,-normal,-section,paired,-different] [ask="Use complex coordinates a = u+iv and X = it. Which two complex ratios measure the turns from XB to XY and XC to XZ?"] [note="Write R = (Y−X)/(B−X) and S = (Z−X)/(C−X). They are 1 + uh(a+1)/[m(1+it)] and 1 + uh(a−1)/[n(1−it)]. Try multiplying by m/p and n/q respectively. These real factors preserve line angles."]
@view factor [layers=main,paper,-goal,normal,-section,paired,-different] [ask="Use (a+1)/p = 1/(ā+1) and (a−1)/q = 1/(ā−1). What common expression remains?"] [note="Substitute th = −2v and h = aā−1. Clearing factors gives mR/p = nS/q = ā(uh−2iv)/(ā²−1). One check is to multiply both expressions by (ā−1)(ā+1). Thus R/S is real, proving equality as directed line angles."]
@view acute [layers=main,paper,goal,normal,-section,-paired,-different] [ask="What extra fact proves equality of ordinary angles in the acute case?"] [note="Now |u| < 1 and v² > 1−u². Hence m = u(u+1)² + (u+2)v² > 2(1+u) > 0 and similarly n > 2(1−u) > 0. So R/S is positive, and the two turns agree even as ray angles."]
@view caution [layers=main,-paper,-goal,-normal,-section,-paired,different] [ask="Try the same question with A = (1/2,1/4). What goes wrong with the ordinary equality?"] [note="Here m = 41/32 and n = −1/32. The ray angles are supplementary, about 11.82° and 168.18°. This second figure shows the issue. The original statement has no acuteness restriction. The line-angle identity remains valid whenever the objects are defined."]
# A reflected altitude foot and two tangents
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 3, day 2, problem 6.

# 2015 Team Selection Test, p. 22.

B = (-4, 0) [layers=paper]
C = (4, 0) [layers=paper]
A = (-2, 12.375) [layers=paper]
abc = polygon(A, B, C) [layers=paper]

H = foot(A, line(B, C)) [layers=paper]
M = midpoint(B, C) [label="", layers=paper]
H' = reflect(H, M) [layers=paper]
ah = segment(A, H) [color=gray, layers=paper]
w = circumcircle(A, B, C) [color=gray, layers=paper]
X = intersect(tangent(B, w), tangent(C, w)) [layers=paper]
bx = segment(B, X) [color=blue, layers=paper]
cx = segment(C, X) [color=blue, layers=paper]
xh = segment(X, H') [color=gray, dash=dashed, layers=paper]
l = perp(H', line(X, H')) [color=teal, layers=paper]
Y = intersect(l, line(A, B)) [layers=paper]
Z = intersect(l, line(A, C)) [layers=paper]
cz = segment(C, Z) [layers=paper]
xy = segment(X, Y) [color=purple, layers=goal]
xz = segment(X, Z) [color=purple, layers=goal]

O = circumcenter(A, B, C) [color=orange, layers=normal]
ob = segment(O, B) [color=orange, layers=normal]
oc = segment(O, C) [color=orange, layers=normal]
ox = segment(O, X) [color=orange, dash=dashed, layers=normal]

by = segment(B, Y) [color=orange, width=2, layers=section]
hx = segment(H', X) [color=blue, width=2, layers=section]

yb = segment(Y, B) [color=orange, width=2, layers=paired]
zc = segment(Z, C) [color=teal, width=2, layers=paired]
xb = segment(X, B) [color=orange, layers=paired]
xc = segment(X, C) [color=teal, layers=paired]

A_2 = (2, 1) [label="A", label_angle=90, layers=different]
B_2 = (-4, 0) [label="B", label_angle=270, layers=different]
C_2 = (4, 0) [label="C", label_angle=0, layers=different]
other = polygon(A_2, B_2, C_2) [color=blue, layers=different]
X_2 = (0, 32/11) [label="X", layers=different]
Z_2 = (-18, 11) [label="Z", layers=different]
Y_2 = intersect(line(A_2, B_2), line(Z_2, (-2, 0))) [label="Y", layers=different]
yz2 = segment(Y_2, Z_2) [color=teal, layers=different]
xz2 = segment(X_2, Z_2) [color=purple, layers=different]
xy2 = segment(X_2, Y_2) [color=purple, layers=different]
xb2 = segment(X_2, B_2) [color=orange, layers=different]
xc2 = segment(X_2, C_2) [color=orange, layers=different]

claim angle(Y, X, B) = angle(Z, X, C)
claim perpendicular(line(O, B), line(X, B))
