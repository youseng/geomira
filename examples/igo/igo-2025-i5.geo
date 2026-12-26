@version 2
@writeup "## IGO 2025 Intermediate P5\n\nLet $ABC$ be a triangle with $AB<AC$, and let $\\omega$ be an arbitrary circle passing through $B$ and $C$. Denote by $F$ and $E$ the intersections of $\\omega$ with $AB$ and $AC$, respectively. Let $M$ and $N$ be the intersections of the perpendicular bisectors of segments $BF$ and $CE$ with side $BC$, respectively. Let $P$ be the intersection of the perpendicular bisector of $MN$ with $EF$. Prove that as $\\omega$ varies, the point $P$ lies on a fixed line.\n"
@title "IGO 2025 Intermediate P5"
# A variable circle and three perpendicular bisectors

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
O = on(perp_bisector(B, C), -1/8) [color=blue]
ω = circle(O, B) [color=blue, label="ω"]
F = intersect(ω, line(A, B), other(B))
E = intersect(ω, line(A, C), other(C))
ef = segment(E, F) [color=blue]
m = perp_bisector(B, F) [color=teal]
n = perp_bisector(C, E) [color=teal]
M = intersect(m, line(B, C))
N = intersect(n, line(B, C))
p = perp_bisector(M, N) [color=purple]
P = intersect(p, line(E, F)) [color=purple]
# Drag O on the perpendicular bisector of BC to vary ω.
