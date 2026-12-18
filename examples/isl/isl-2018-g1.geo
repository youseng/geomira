@version 2
@writeup "## ISL 2018 G1\n\nLet $ABC$ be an acute-angled triangle with circumcircle $\\Gamma$. Let $D$ and $E$ be points on the segments $AB$ and $AC$, respectively, such that $AD=AE$. The perpendicular bisectors of the segments $BD$ and $CE$ intersect the small arcs $\\widehat{AB}$ and $\\widehat{AC}$ at points $F$ and $G$ respectively.\n\nProve that $DE\\parallel FG$.\n"
@title "ISL 2018 G1"
# Equal lengths and two minor arcs

A = (-2, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
D = on(segment(A, B), 3/5)
E = intersect(segment(A, C), circle(A, D), near(A))
u = perp_bisector(B, D) [color=gray]
v = perp_bisector(C, E) [color=gray]
F = intersect(u, Γ, opposite_side(C, line(A, B)))
G = intersect(v, Γ, opposite_side(B, line(A, C)))
s_1 = segment(D, E) [color=teal]
s_2 = segment(F, G) [color=teal]

claim DE ∥ FG
