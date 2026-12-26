@version 2
@writeup "## JBMO 2019 P3\n\nTriangle $ABC$ is such that $AB<AC$. The perpendicular bisector of side $BC$ intersects lines $AB$ and $AC$ at points $P$ and $Q$, respectively. Let $H$ be the orthocentre of triangle $ABC$, and let $M$ and $N$ be the midpoints of segments $BC$ and $PQ$, respectively. Prove that lines $HM$ and $AN$ meet on the circumcircle of $ABC$.\n"
@title "JBMO 2019 P3"
# Two midpoints on the perpendicular bisector

A = (-2, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
l = perp_bisector(B, C) [color=gray]
P = intersect(l, line(A, B))
Q = intersect(l, line(A, C))
p = segment(A, P)
H = orthocenter(A, B, C)
M = midpoint(B, C)
N = midpoint(P, Q)
h = line(H, M) [color=teal]
a = line(A, N) [color=purple]
X = intersect(h, a) [hidden]
Γ = circumcircle(A, B, C) [color=blue]

claim X on Γ
