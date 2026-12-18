@version 2
@writeup "## ISL 2022 G8\n\nLet $AA'BCC'B'$ be a convex cyclic hexagon such that $AC$ is tangent to the incircle of the triangle $A'B'C'$, and $A'C'$ is tangent to the incircle of the triangle $ABC$. Let the lines $AB$ and $A'B'$ meet at $X$ and let the lines $BC$ and $B'C'$ meet at $Y$.\n\nProve that if $XBYB'$ is a convex quadrilateral, then it has an incircle.\n"
@title "ISL 2022 G8"
# Two incircles in a cyclic hexagon

O = (0, 0) [hidden]
w = circle(O, 5) [color=gray]
A = on(w, 5)
A' = on(w, 70)
C = on(w, 170)
C' = on(w, 240)
L = intersect(line(A, C), line(A', C')) [hidden]
U = intersect(perp_bisector(A, C), w, opposite_side(A', line(A, C))) [hidden]
V = intersect(perp_bisector(A', C'), w, opposite_side(A, line(A', C'))) [hidden]
I = intersect(bisector(C, L, A'), circle(U, A), same_side(A', line(A, C))) [hidden]
J = intersect(bisector(C', L, A), circle(V, A'), same_side(A, line(A', C'))) [hidden]
B = intersect(reflect(line(A, C), line(A, I)), reflect(line(A, C), line(C, I)))
B' = intersect(reflect(line(A', C'), line(A', J)), reflect(line(A', C'), line(C', J)))
q = polygon(A, A', B, C, C', B')
u = incircle(A, B, C) [color=blue]
v = incircle(A', B', C') [color=teal]
s_1 = segment(A, B) [color=blue]
s_2 = segment(B, C) [color=blue]
s_3 = segment(A, C) [color=blue]
s_4 = segment(A', B') [color=teal]
s_5 = segment(B', C') [color=teal]
s_6 = segment(A', C') [color=teal]
X = intersect(line(A, B), line(A', B'))
Y = intersect(line(B, C), line(B', C'))
z = polygon(X, B, Y, B') [color=purple]

claim concurrent(bisector(B', X, B), bisector(X, B, Y), bisector(B, Y, B'), bisector(Y, B', X))
