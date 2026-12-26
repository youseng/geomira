@version 2
@writeup "## China TST 2023 P8\n\nIn a non-isosceles acute triangle $ABC$ with orthocenter $H$, let $AP$, $BQ$, $CR$ be the altitudes. Let $A_1$ be the midpoint of $BC$. $AA_1$ intersects $QR$ at $K$, and $QR$ intersects the line through $A$ parallel to $BC$ at $D$. The line connecting $K$ and the midpoint of $AH$ intersects $DA_1$ at $A_2$. Define $B_2$, $C_2$ similarly. Triangle $A_2B_2C_2$ is known to be non-degenerate. Let $\\omega$ be its circumcircle.\n\nProve that there are circles $\\odot A'$, $\\odot B'$, $\\odot C'$ inside and tangent to $\\omega$ satisfying both of the following conditions.\n\n(1) $\\odot A'$ is tangent to $AB$ and $AC$, $\\odot B'$ is tangent to $BC$ and $BA$, and $\\odot C'$ is tangent to $CA$ and $CB$.\n\n(2) $A'$, $B'$, $C'$ are distinct and collinear.\n"
@title "China TST 2023 P8"
# Three analogous constructions from the feet of the altitudes
# Source: https://pythagoras.eisatopon.gr/p/cnt.2023.3.8
# Test 1, Day 3, Problem 8. Problem by Sihui Zhang.

@layer from_B [visible=false]
@layer from_C [visible=false]
A = (2.45, 6.65)
B = (-5, -2)
C = (5, -2)
abc = polygon(A, B, C)
P = foot(A, B, C)
Q = foot(B, A, C)
R = foot(C, A, B)
H = orthocenter(A, B, C)
ap = segment(A, P) [dash=dashed, color=gray]
bq = segment(B, Q) [dash=dashed, color=gray]
cr = segment(C, R) [dash=dashed, color=gray]
A_1 = midpoint(B, C)
K = intersect(line(A, A_1), line(Q, R))
D = intersect(line(Q, R), parallel(A, line(B, C)))
X = midpoint(A, H) [label=""]
A_2 = intersect(line(X, K), line(D, A_1)) [color=purple]
aa = segment(A, A_1)
dq = segment(D, Q)
ad = segment(A, D)
da = segment(D, A_1) [color=teal]
xa = segment(X, A_2) [color=teal]
B_1 = midpoint(C, A) [layers=from_B]
K_2 = intersect(line(B, B_1), line(R, P)) [layers=from_B]
D_2 = intersect(line(R, P), parallel(B, line(C, A))) [layers=from_B]
Y = midpoint(B, H) [label="", layers=from_B]
B_2 = intersect(line(Y, K_2), line(D_2, B_1)) [color=purple]
bb = segment(B, B_1) [layers=from_B]
dp = segment(D_2, P) [layers=from_B]
bd = segment(B, D_2) [layers=from_B]
db = segment(D_2, B_1) [color=teal, layers=from_B]
yb = segment(Y, B_2) [color=teal, layers=from_B]
C_1 = midpoint(A, B) [layers=from_C]
K_3 = intersect(line(C, C_1), line(P, Q)) [layers=from_C]
D_3 = intersect(line(P, Q), parallel(C, line(A, B))) [layers=from_C]
Z = midpoint(C, H) [label="", layers=from_C]
C_2 = intersect(line(Z, K_3), line(D_3, C_1)) [color=purple, label_angle=357, label_dist=11]
cc = segment(C, C_1) [layers=from_C]
dr = segment(D_3, Q) [layers=from_C]
cd = segment(C, D_3) [layers=from_C]
dc = segment(D_3, C_1) [color=teal, layers=from_C]
zc = segment(Z, C_2) [color=teal, layers=from_C]
t = polygon(A_2, B_2, C_2) [color=purple]
ω = circle(A_2, B_2, C_2) [color=blue]
name = text(rotate(B_2, center(ω), 82), "ω") [color=blue, label_angle=132, label_dist=15]
