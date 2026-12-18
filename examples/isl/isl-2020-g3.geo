@version 2
@writeup "## ISL 2020 G3\n\nLet $ABCD$ be a convex quadrilateral with $\\angle ABC>90^\\circ$, $\\angle CDA>90^\\circ$, and $\\angle DAB=\\angle BCD$. Denote by $E$ and $F$ the reflections of $A$ in lines $BC$ and $CD$, respectively. Suppose that the segments $AE$ and $AF$ meet the line $BD$ at $K$ and $L$, respectively.\n\nProve that the circumcircles of triangles $BEK$ and $DFL$ are tangent to each other.\n"
@title "ISL 2020 G3"
# Reflections across adjacent sides

A = (-4, 0)
C = (4, 0)
B = (-0.4, 2.8)
θ = 35
D = intersect(rotate(ray(A, C), A, -θ), rotate(ray(C, A), C, θ+angle(B, A, C)-angle(B, C, A)))
q = polygon(A, B, C, D)
E = reflect(A, line(B, C))
F = reflect(A, line(C, D))
m = line(B, D) [color=gray]
K = intersect(segment(A, E), m)
L = intersect(segment(A, F), m)
s_1 = segment(A, E) [color=blue]
s_2 = segment(A, F) [color=teal]
u = circumcircle(B, E, K) [color=blue]
v = circumcircle(D, F, L) [color=teal]

claim tangent(u, v)
