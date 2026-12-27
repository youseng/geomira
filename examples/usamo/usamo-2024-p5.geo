@version 2
@writeup "## USAMO 2024 P5\n\nPoint $D$ is selected inside acute $\\triangle ABC$ so that $\\angle DAC = \\angle ACB$ and $\\angle BDC = 90^\\circ + \\angle BAC$. Point $E$ is chosen on ray $BD$ so that $AE = EC$. Let $M$ be the midpoint of $BC$.\n\nShow that line $AB$ is tangent to the circumcircle of triangle $BEM$.\n"
@title "USAMO 2024 P5"
# A point on a ray equidistant from two vertices
# Source: https://web.evanchen.cc/exams/USAMO-2024-notes.pdf#page=2

A = (-3.5, 6.25)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
K = pole(line(B,C), circumcircle(A,B,C)) [hidden]
w = circle(K,B) [hidden]
n = perp_bisector(A,C) [hidden]
F = intersect(line(B,C), n) [hidden]
D = intersect(segment(A,F), w, same_side(A, line(B,C)))
ad = segment(A, D) [color=gray]
cd = segment(C, D) [color=gray]
a = mark_angle(D, A, C) [color=teal]
b = mark_angle(A, C, B) [color=teal]
E = intersect(ray(B, D), n)
be = segment(B, E)
ae = segment(A, E) [color=teal]
ec = segment(E, C) [color=teal]
M = midpoint(B, C)
u = circumcircle(B, E, M) [color=blue]

claim tangent(AB, u)
