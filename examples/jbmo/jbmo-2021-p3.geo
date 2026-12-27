@version 2
@writeup "## JBMO 2021 P3\n\nLet $ABC$ be an acute scalene triangle with circumcenter $O$. Let $D$ be the foot of the altitude from $A$ to the side $BC$. The lines $BC$ and $AO$ intersect at $E$. Let $s$ be the line through $E$ perpendicular to $AO$. The line $s$ intersects $AB$ and $AC$ at $K$ and $L$, respectively. Denote by $\\omega$ the circumcircle of triangle $AKL$. Line $AD$ intersects $\\omega$ again at $X$.\n\nProve that $\\omega$ and the circumcircles of triangles $ABC$ and $DEX$ have a common point.\n"
@title "JBMO 2021 P3"
# A perpendicular to AO and three circumcircles

A = (-1.5, 5.2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
D = foot(A, B, C)
h_0 = line(A, O) [hidden]
E = intersect(line(B, C), h_0)
e = segment(A, E) [color=gray]
s = perp(E, h_0) [color=purple, label="s"]
K = intersect(s, line(A, B))
L = intersect(s, line(A, C))
b = segment(B, K)
ω = circumcircle(A, K, L) [color=blue, label="ω"]
X = intersect(line(A, D), ω, other(A))
h = segment(A, X)
u = circle(O, A) [color=gray]
v = circumcircle(D, E, X) [color=teal]
P = intersect(ω, u, other(A)) [hidden]

claim P on v
