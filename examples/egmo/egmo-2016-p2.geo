@version 2
@writeup "## EGMO 2016 P2\n\nLet $ABCD$ be a cyclic quadrilateral, and let diagonals $AC$ and $BD$ intersect at $X$. Let $C_{1}, D_{1}$ and $M$ be the midpoints of segments $CX$, $DX$ and $CD$, respectively. Lines $AD_{1}$ and $BC_{1}$ intersect at $Y$, and line $MY$ intersects diagonals $AC$ and $BD$ at different points $E$ and $F$, respectively. Prove that line $XY$ is tangent to the circle through $E, F$ and $X$.\n"
@title "EGMO 2016 P2"
# The line through the two intersections

O = (0, 0) [hidden]
Γ = circle(O, 5) [color=gray]
A = on(Γ, 26)
B = on(Γ, 85)
C = on(Γ, 153)
D = on(Γ, 227)
q = polygon(A, B, C, D)
u = segment(A, C)
v = segment(B, D)
X = intersect(u, v)
C_1 = midpoint(C, X) [label_angle=270, label_dist=7]
D_1 = midpoint(D, X)
M = midpoint(C, D) [label_angle=340]
Y = intersect(line(A, D_1), line(B, C_1))
g = segment(A, Y) [color=purple]
h = segment(B, Y) [color=purple]
h_0 = line(M, Y) [hidden]
E = intersect(h_0, u)
F = intersect(h_0, v)
s = segment(Y, E) [color=gray]
ω = circumcircle(E, F, X) [color=blue]
l = segment(X, Y) [color=teal]

claim tangent(XY, ω)
