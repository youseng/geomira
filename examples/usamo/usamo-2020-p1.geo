@version 2
@writeup "## USOMO 2020 P1\n\nLet $ABC$ be a fixed acute triangle inscribed in a circle $\\omega$ with center $O$. A variable point $X$ is chosen on minor arc $AB$ of $\\omega$, and segments $CX$ and $AB$ meet at $D$. Denote by $O_1$ and $O_2$ the circumcenters of triangles $ADX$ and $BDX$, respectively. Determine all points $X$ for which the area of triangle $OO_1O_2$ is minimized.\n"
@title "USOMO 2020 P1"
# Three circumcenters and a moving point on the minor arc
# Source: https://web.evanchen.cc/exams/USAMO-2020-notes.pdf#page=2

A = (-4, 0)
B = (4, 0)
C = (-2.75, 4)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
ω = circle(O, A) [color=gray, label="ω"]
X = on(ω, -107)
cx = segment(C, X) [color=gray]
D = intersect(cx, segment(A, B)) [label_angle=210]
u = circumcircle(A, D, X) [color=teal]
v = circumcircle(B, D, X) [color=blue]
O_1 = center(u)
O_2 = center(v)
t = polygon(O, O_1, O_2) [color=purple]
# Keep X on the minor arc AB.
