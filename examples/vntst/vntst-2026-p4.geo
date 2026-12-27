@version 2
@writeup "## Vietnam TST 2026 P4\n\nLet $ABC$ be a triangle with $O$ being the midpoint of $BC$. Draw the tangents $AE, AF$ to the circle $(O)$ with diameter $BC$, where $E, F \\in (O)$. The rays $AE, AF$ intersect $BC$ at points $K, L$, respectively. Let $KF, LE$ intersect $(O)$ again at points $M, N$, respectively. The circumcircle of triangle $MON$ intersects the circles with diameters $AB, AC$ again at points $X, Y$, respectively. Prove that $\\angle XAB = \\angle YAC$.\n"
@title "Vietnam TST 2026 P4"
# A circle through the midpoint and two second intersections
# Source: https://nttuan.org/2026/03/26/vietnamtst2026/

# Keep A exterior, both ray intersections finite and H on the circle MON.

B = (-4, 0)
C = (4, 0)
A = (-0.5, 4.375)
abc = polygon(A, B, C)

O = midpoint(B, C)
w = circle(O, B) [color=gray]
E = tangent_point(A, w, same_side(B, line(A, O)))
F = tangent_point(A, w, other(E)) [label_angle=15, label_dist=11]
K = intersect(ray(A, E), line(B, C))
L = intersect(ray(A, F), line(B, C))
kl = segment(K, L)
ak = segment(A, K)
al = segment(A, L)
kf = segment(K, F) [color=blue]
le = segment(L, E) [color=teal]
M = intersect(line(K, F), w, other(F)) [label_angle=180, label_dist=11]
N = intersect(line(L, E), w, other(E)) [label_angle=20, label_dist=13]
u = circumcircle(M, O, N) [color=purple]
v = diameter_circle(A, B) [color=blue]
s = diameter_circle(A, C) [color=teal]
H = foot(A, line(B, C)) [hidden]
X = intersect(u, v, other(H))
Y = intersect(u, s, other(H))
ax = segment(A, X) [color=blue]
ay = segment(A, Y) [color=teal]
u_1 = diameter_circle(A, O) [hidden]

claim angle(X, A, B) = angle(Y, A, C)
