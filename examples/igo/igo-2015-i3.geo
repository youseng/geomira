@version 2
@writeup "## IGO 2015 Intermediate P3\n\nIn triangle $ABC$, the points $M, N, K$ are the midpoints of $BC, CA, AB$ respectively. Let $\\omega_B$ and $\\omega_C$ be two semicircles with diameter $AC$ and $AB$ respectively, outside the triangle. Suppose that $MK$ and $MN$ intersect $\\omega_C$ and $\\omega_B$ at $X$ and $Y$ respectively. Let the tangents at $X$ and $Y$ to $\\omega_C$ and $\\omega_B$ respectively, intersect at $Z$. Prove that $AZ \\perp BC$.\n"
@title "IGO 2015 Intermediate P3"
# Tangents to two exterior semicircles

A = (-1.6, 5.2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
M = midpoint(B, C)
N = midpoint(C, A)
K = midpoint(A, B)
X = intersect(line(M, K), diameter_circle(A, B), opposite_side(C, line(A, B)))
Y = intersect(line(M, N), diameter_circle(A, C), opposite_side(B, line(A, C)))
ω_C = arc(A, X, B) [color=blue, label="ω_C", label_angle=325, label_dist=14]
ω_B = arc(A, Y, C) [color=teal, label="ω_B", label_angle=270, label_dist=15]
s_1 = segment(M, X) [color=gray]
s_2 = segment(M, Y) [color=gray]
t = tangent(X, ω_C) [color=blue]
u = tangent(Y, ω_B) [color=teal]
Z = intersect(t, u) [label_angle=9, label_dist=12]
s_3 = segment(A, Z) [color=purple]

claim perpendicular(line(A, Z), line(B, C))
