@version 2
@writeup "## IMO 2018 P1\n\nAn acute triangle $ABC$ is inscribed in $\\Gamma$. Choose $D$ on the side $AB$ and $E$ on the side $AC$ with $AD=AE$.\n\nThe perpendicular bisector of $BD$ cuts the shorter arc $AB$ at $F$. The perpendicular bisector of $CE$ cuts the shorter arc $AC$ at $G$.\n\nShow that either $DE\\parallel FG$ or the two lines coincide.\n"
@title "IMO 2018 P1"

A = (-6/5, 11/2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
D = on(segment(A, B), 7/20)
E on segment AC such that AE = AD, closest to A
f = perp_bisector(B, D) [color=gray]
g = perp_bisector(C, E) [color=gray]
F = intersect(f, Γ, on_arc(A, B, not C))
G = intersect(g, Γ, on_arc(A, C, not B))
de = line(D, E) [color=teal]
fg = line(F, G) [color=teal]

claim ∡(DE, FG) = 0
