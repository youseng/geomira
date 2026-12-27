@version 2
@writeup "## China TST 2015 P9\n\nAs shown in the figure, in acute triangle $ABC$, $AB<AC$, and $O,G$ are the circumcenter and centroid of $\\triangle ABC$, respectively. Let $D$ be the midpoint of side $BC$. A point $E$ on the circle with diameter $BC$ satisfies $AE\\perp BC$, and $A,E$ lie on the same side of line $BC$. Extend $EG$ beyond $G$ to meet $OD$ at $F$. The lines through $F$ parallel to $OB,OC$ meet $BC$ at $K,L$, respectively. There exist points $M,N$ in the interiors of segments $AB,AC$, respectively, such that $MK\\perp BC$ and $NL\\perp BC$. Let $\\omega$ be the circle through $B,C$ tangent to $OB,OC$. Prove that the circumcircle of $\\triangle AMN$ is tangent to $\\omega$.\n"
@title "China TST 2015 P9"
# Two parallels through a point on the line of centers
# Source: https://www.zyymat.com/2015-china-imo-team-selection-test-2.html
# Test 2, Day 1, Problem 3. English translation from Chinese.

# Retain M and N inside the indicated sides, with F on the perpendicular bisector of BC.

@layer parallels
A = (-2.15, 7.8)
B = (-4, 0)
C = (4, 0) [label_angle=275, label_dist=21]
abc = polygon(A, B, C)
O = circumcenter(A, B, C) [label_angle=20, label_dist=10]
G = centroid(A, B, C) [label_angle=110, label_dist=4]
D = midpoint(B, C) [label_angle=270, label_dist=7]
v = diameter_circle(B, C) [color=gray, dash=dashed]
l = line(B, C) [hidden]
E = intersect(v, perp(A, l), same_side(A, l)) [label_angle=60, label_dist=11]
ae = segment(A, E)
od = segment(O, D)
F = intersect(line(E, G), line(O, D)) [label_angle=0, label_dist=8]
ef = segment(E, F) [color=purple]
K = intersect(l, parallel(F, line(O, B)))
L = reflect(K, D)
ob = segment(O, B) [layers=parallels]
oc = segment(O, C) [layers=parallels]
fk = segment(F, K) [color=purple, layers=parallels]
fl = segment(F, L) [color=purple, layers=parallels]
M = intersect(line(A, B), perp(K, l)) [label_angle=180]
N = intersect(line(A, C), perp(L, l)) [label_angle=60, label_dist=24]
mk = segment(M, K) [color=teal]
nl = segment(N, L) [color=teal]
W = intersect(perp(B, line(O, B)), perp(C, line(O, C))) [hidden]
ω = circle(W, B) [color=blue, label="ω"]
u = circumcircle(A, M, N) [color=teal, width=2]

claim tangent(u, ω)
