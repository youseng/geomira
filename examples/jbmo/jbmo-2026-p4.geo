@version 2
@writeup "## JBMO 2026 P4\n\nLet $ABC$ be a triangle with $AB \\neq AC$ and let $I$ be its incenter. Let $P$ and $Q$ be points inside triangle $ABC$ such that $PB = PC > QC = QB$. Lines $BP$ and $CQ$ meet at $X$. Suppose that line $AI$ is tangent to the circumcircle of triangle $IPQ$. Prove that the circumcircles of triangles $ABQ, ACP$ and $PQX$ have a common point.\n"
@title "JBMO 2026 P4"
# Two interior points and a tangent at the incentre

A = (-0.6, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
a = line(A, I) [color=gray]
l = perp_bisector(B, C) [hidden]
P = on(l, 33/80) [label_angle=194, label_dist=21]
O = intersect(perp(I, a), perp_bisector(I, P)) [hidden]
ω = circle(O, I) [color=gray]
Q = intersect(ω, l, other(P)) [label_angle=142, label_dist=23]
X = intersect(line(B, P), line(C, Q))
b = segment(B, P)
c = segment(C, X)
u = circumcircle(A, B, Q) [color=blue]
v = circumcircle(A, C, P) [color=teal]
w = circumcircle(P, Q, X) [color=purple]
Y = intersect(u, v, other(A)) [hidden]

claim Y on w
