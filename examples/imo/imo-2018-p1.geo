@version 2
@writeup "## IMO 2018 P1\n\nLet $\\Gamma$ be the circumcircle of acute-angled triangle $ABC$. Points $D$ and $E$ lie on segments $AB$ and $AC$, respectively, such that $AD = AE$. The perpendicular bisectors of $BD$ and $CE$ intersect the minor arcs $AB$ and $AC$ of $\\Gamma$ at points $F$ and $G$, respectively.\n\nProve that the lines $DE$ and $FG$ are parallel (or are the same line).\n"
@title "IMO 2018 P1"
# Parallel or coincident lines
# Use an acute triangle. Choose D with 0 < AD < min(AB, AC) so both perpendicular bisectors exist.

A = (-6/5, 11/2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
D = on(segment(A, B), 7/20)
E = intersect(segment(A, C), circle(A, D), near(A))
f = perp_bisector(B, D) [color=gray]
g = perp_bisector(C, E) [color=gray]
F = intersect(f, Γ, on_arc(A, B, not C))
G = intersect(g, Γ, on_arc(A, C, not B))
de = line(D, E) [color=teal]
fg = line(F, G) [color=teal]

claim ∡(DE, FG) = 0
