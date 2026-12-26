@version 2
@writeup "## APMO 2015 P1\n\nLet $ABC$ be a triangle, and let $D$ be a point on side $BC$. A line through $D$ intersects side $AB$ at $X$ and ray $AC$ at $Y$. The circumcircle of triangle $BXD$ intersects the circumcircle $\\omega$ of triangle $ABC$ again at point $Z \\neq B$. The lines $ZD$ and $ZY$ intersect $\\omega$ again at $V$ and $W$, respectively. Prove that $AB=VW$.\n"
@title "APMO 2015 P1"
# Two circumcircles and a transversal

A = (-1, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = on(segment(B, C), 39/50)
X = on(segment(A, B), 13/25)
Y = intersect(line(D, X), ray(A, C))
s_1 = segment(X, Y) [color=teal]
s_2 = segment(C, Y)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
u = circumcircle(B, X, D) [color=teal]
Z = intersect(u, ω, other(B))
V = intersect(line(Z, D), ω, other(Z))
W = intersect(line(Z, Y), ω, other(Z))
s_3 = segment(Z, V) [color=gray]
s_4 = segment(Z, Y) [color=gray]
s_5 = segment(V, W) [color=purple]

claim AB = VW
