@version 2
@writeup "## IGO 2023 Elementary P4\n\nLet $ABCD$ be a convex quadrilateral. Let $E$ be the intersection of its diagonals. Suppose that $CD = BC = BE$. Prove that $AD + DC\\ge AB$.\n"
@title "IGO 2023 Elementary P4"
# Three equal lengths at a diagonal intersection

B = (-4, 0)
C = (2, -2)
E = on(circle(B, C), 20)
D = intersect(line(B, E), circle(C, B), other(B))
A = on(ray(C, E), 9/5)
q = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=blue]
u = mark_segment(B, C)
v = mark_segment(C, D)
w = mark_segment(B, E)
