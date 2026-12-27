@version 2
@writeup "## IGO 2021 Intermediate P3\n\nGiven a convex quadrilateral $ABCD$ with $AB = BC$ and $\\angle ABD = \\angle BCD = 90^\\circ$. Let point $E$ be the intersection of diagonals $AC$ and $BD$. Point $F$ lies on the side $AD$ such that $\\frac{AF}{FD}=\\frac{CE}{EA}$. Circle $\\omega$ with diameter $DF$ and the circumcircle of triangle $ABF$ intersect for the second time at point $K$. Point $L$ is the second intersection of $EF$ and $\\omega$. Prove that the line $KL$ passes through the midpoint of $CE$.\n"
@title "IGO 2021 Intermediate P3"
# Two circles through a division point on a quadrilateral
# Keep ABCD convex and L distinct from F.

B = (0, 0)
A = (-4, 0)
D = on(perp(B, line(A, B)), 15/8)
C = intersect(circle(B, A), diameter_circle(B, D), opposite_side(A, line(B, D)))
quad = polygon(A, B, C, D)
ac = segment(A, C)
bd = segment(B, D)
E = intersect(ac, bd)
F = divide(A, D, dist(C, E) / dist(C, A))
ω = diameter_circle(D, F) [color=blue, label="ω"]
u = circumcircle(A, B, F) [color=teal]
K = intersect(ω, u, other(F))
L = foot(D, E, F)
el = segment(E, L) [color=gray]
M = midpoint(C, E)
kl = line(K, L) [color=purple]
a = mark_right(A, B, D)
b = mark_right(B, C, D)
c = mark_segment(A, B)
d = mark_segment(B, C)

claim on(M, kl)
