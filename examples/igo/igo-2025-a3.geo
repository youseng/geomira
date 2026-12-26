@version 2
@writeup "## IGO 2025 Advanced P3\n\nPoint $M$ is the midpoint of side $BC$ of triangle $ABC$ ($AB \\ne AC$). $X$ is an arbitrary point on the segment $AM$. Point $A'$ lies on the circumcircle of triangle $\\bigtriangleup ABC$ such that $AA' \\parallel BC$. Circumcircle of triangle $AXA'$ intersects the sides $AB, AC$ at points $F, E$ and $P$ is the intersection of lines $BC, A'X$. Prove that points $P, M, E, F$ lie on a circle.\n"
@title "IGO 2025 Advanced P3"
# A median and a chord parallel to the opposite side

A = (-1.5, 6.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
M = midpoint(B, C) [label_angle=270]
am = segment(A, M) [color=teal]
X = on(am, 3/5)
ω = circumcircle(A, B, C) [color=gray]
A' = intersect(ω, parallel(A, line(B, C)), other(A))
aa = segment(A, A') [color=blue]
u = circumcircle(A, X, A') [color=blue]
F = intersect(line(A, B), u, other(A))
E = intersect(line(A, C), u, other(A)) [label_angle=0, label_dist=11]
P = intersect(line(B, C), line(A', X))
ap = segment(A', P) [color=teal]
ef = segment(E, F) [color=purple]

claim PMEF cyclic
