@version 2
@writeup "## ISL 2017 G4\n\nIn triangle $ABC$, let $\\omega$ be the excircle opposite $A$. Let $D$, $E$, and $F$ be the points where $\\omega$ is tangent to lines $BC$, $CA$, and $AB$, respectively. The circle $AEF$ intersects line $BC$ at $P$ and $Q$. Let $M$ be the midpoint of $AD$.\n\nProve that the circle $MPQ$ is tangent to $\\omega$.\n"
@title "ISL 2017 G4"
# Three excontacts and two circles

A = (-1.6, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = excircle(A, B, C) [color=blue, label="ω"]
J = center(ω) [hidden]
D = foot(J, B, C)
E = foot(J, C, A)
F = foot(J, A, B)
s_1 = segment(A, D) [color=gray]
s_2 = segment(A, E) [color=gray]
s_3 = segment(A, F) [color=gray]
u = circumcircle(A, E, F) [color=gray]
m = line(B, C) [color=gray]
P = intersect(m, u, along(-))
Q = intersect(m, u, other(P))
M = midpoint(A, D)
v = circumcircle(M, P, Q) [color=teal]

claim tangent(v, ω)
