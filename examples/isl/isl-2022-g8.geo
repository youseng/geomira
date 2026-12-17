@version 2
@writeup "## ISL 2022 G8\n\nLet $AA'BCC'B'$ be a convex cyclic hexagon such that $AC$ is tangent to the incircle of the triangle $A'B'C'$, and $A'C'$ is tangent to the incircle of the triangle $ABC$. Let the lines $AB$ and $A'B'$ meet at $X$ and let the lines $BC$ and $B'C'$ meet at $Y$.\n\nProve that if $XBYB'$ is a convex quadrilateral, then it has an incircle.\n"
@title "ISL 2022 G8"
# Two incircles in a cyclic hexagon

O = (0, 0) [hidden]
w = circle(O, 5) [color=gray]
A = on(w, 5)
A_1 = on(w, 70)
C = on(w, 170)
C_1 = on(w, 240)
L = intersect(line(A, C), line(A_1, C_1)) [hidden]
U = intersect(perp_bisector(A, C), w, opposite_side(A_1, line(A, C))) [hidden]
V = intersect(perp_bisector(A_1, C_1), w, opposite_side(A, line(A_1, C_1))) [hidden]
I = intersect(bisector(C, L, A_1), circle(U, A), same_side(A_1, line(A, C))) [hidden]
J = intersect(bisector(C_1, L, A), circle(V, A_1), same_side(A, line(A_1, C_1))) [hidden]
B = intersect(reflect(line(A, C), line(A, I)), reflect(line(A, C), line(C, I)))
B_1 = intersect(reflect(line(A_1, C_1), line(A_1, J)), reflect(line(A_1, C_1), line(C_1, J)))
q = polygon(A, A_1, B, C, C_1, B_1)
u = incircle(A, B, C) [color=blue]
v = incircle(A_1, B_1, C_1) [color=teal]
s_1 = segment(A, B) [color=blue]
s_2 = segment(B, C) [color=blue]
s_3 = segment(A, C) [color=blue]
s_4 = segment(A_1, B_1) [color=teal]
s_5 = segment(B_1, C_1) [color=teal]
s_6 = segment(A_1, C_1) [color=teal]
X = intersect(line(A, B), line(A_1, B_1))
Y = intersect(line(B, C), line(B_1, C_1))
z = polygon(X, B, Y, B_1) [color=purple]
