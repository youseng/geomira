@version 2
@writeup "## Iran TST 2017 P5\n\nIn triangle $ABC$, arbitrary points $P,Q$ lie on side $BC$ such that $BP=CQ$ and $P$ lies between $B,Q$. The circumcircle of triangle $APQ$ intersects sides $AB$ and $AC$ at $E$ and $F$, respectively. The point $T$ is the intersection point of $EP$ and $FQ$. Two lines passing through the midpoint of $BC$ and parallel to $AB$ and $AC$, intersect $EP$ and $FQ$ at points $X$ and $Y$, respectively. Prove that the circumcircles of triangles $TXY$ and $APQ$ are tangent to each other.\n"
@title "Iran TST 2017 P5"
# Two parallels through a midpoint
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Keep P and Q symmetric in the base midpoint and E,F inside the named sides. X or Y may lie beyond T.

# Test 1, day 2, problem 5.

# 2017 Team Selection Test, p. 14.

B = (-4, 0)
C = (4, 0)
A = (-1.25, 5)
abc = polygon(A, B, C)

M = midpoint(B, C) [label=""]
P = on(segment(B, M), 1/2)
Q = reflect(P, M)
u = circumcircle(A, P, Q) [color=blue]
E = intersect(u, segment(A, B), other(A))
F = intersect(u, segment(A, C), other(A))
T = intersect(line(E, P), line(F, Q))
et = line(E, P) [color=gray]
ft = line(F, Q) [color=gray]
X = intersect(et, parallel(M, line(A, B)))
Y = intersect(ft, parallel(M, line(A, C)))
mx = segment(M, X) [color=purple]
my = segment(M, Y) [color=purple]
v = circumcircle(T, X, Y) [color=teal]

claim tangent(u, v)
