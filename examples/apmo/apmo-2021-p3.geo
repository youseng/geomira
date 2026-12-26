@version 2
@writeup "## APMO 2021 P3\n\nLet $ABCD$ be a cyclic convex quadrilateral and $\\Gamma$ be its circumcircle. Let $E$ be the intersection of the diagonals $AC$ and $BD$, let $L$ be the center of the circle tangent to sides $AB, BC$, and $CD$, and let $M$ be the midpoint of the arc $BC$ of $\\Gamma$ not containing $A$ and $D$. Prove that the excenter of triangle $BCE$ opposite $E$ lies on the line $LM$.\n"
@title "APMO 2021 P3"
# A three-side contact circle and an arc midpoint

O = (0, 0) [hidden]
Γ = circle(O, 5) [color=blue, label="Γ"]
A = on(Γ, 111)
B = on(Γ, 218)
C = on(Γ, 287)
D = on(Γ, 71)
q = polygon(A, B, C, D)
s_1 = segment(A, C) [color=gray]
s_2 = segment(B, D) [color=gray]
E = intersect(s_1, s_2)
L = intersect(bisector(A, B, C), bisector(B, C, D))
u = circle(L, foot(L, B, C)) [color=teal]
M = intersect(perp_bisector(B, C), Γ, opposite_side(A, line(B, C)))
J = excenter(E, B, C)
m = line(L, M) [color=purple]

claim J on m
