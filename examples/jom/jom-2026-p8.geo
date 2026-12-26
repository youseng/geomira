@version 2
@writeup "## JOM 2026 P8\n\nLet $ABC$ be an acute triangle and let $D$, $E$, $F$ be the midpoints of sides $BC$, $CA$, $AB$ respectively. Point $K$ lies on $BC$ such that line $KE$ is tangent to the circumcircle of $\\triangle AEF$. Suppose $BE$ intersects the circumcircles of $\\triangle AEF$ and $\\triangle CEK$ at $P$, $Q$ respectively such that $B,P,Q,E$ lie on segment $BE$ in that order. Let $R$ be the midpoint of segment $AQ$.\n\nProve that $AP=RD$.\n"
@title "JOM 2026 P8"
# A tangent and two circles meeting a median
# Source: https://nghia71.github.io/contests/jom-2026#p8
# Day 2, January 10, 2026.

A = (2.5, 5.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = midpoint(B, C)
E = midpoint(C, A)
F = midpoint(A, B)
ef = segment(E, F) [color=gray]
u = circumcircle(A, E, F) [color=blue]
K = intersect(segment(B, C), tangent(E, u))
ke = segment(K, E) [color=blue]
v = circumcircle(C, E, K) [color=teal]
be = segment(B, E)
P = intersect(be, u, other(E))
Q = intersect(segment(P, E), v, other(E)) [label_angle=340, label_dist=12]
aq = segment(A, Q) [color=gray]
R = midpoint(A, Q) [label_angle=320, label_dist=8]
ap = segment(A, P) [color=purple]
rd = segment(R, D) [color=purple]

claim AP = RD
