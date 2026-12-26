@version 2
@writeup "## APMO 2019 P3\n\nLet $ABC$ be a scalene triangle with circumcircle $\\Gamma$. Let $M$ be the midpoint of $BC$. A variable point $P$ is selected in the line segment $AM$. The circumcircles of triangles $BPM$ and $CPM$ intersect $\\Gamma$ again at points $D$ and $E$, respectively. The lines $DP$ and $EP$ intersect (a second time) the circumcircles to triangles $CPM$ and $BPM$ at $X$ and $Y$, respectively. Prove that as $P$ varies, the circumcircle of $\\triangle AXY$ passes through a fixed point $T$ distinct from $A$.\n"
@title "APMO 2019 P3"
# Two moving circles through a point on a median

A = (-1, 6)
B = (-4, 0) [label_angle=255, label_dist=11]
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ", label_angle=270, label_dist=9]
M = midpoint(B, C)
s_1 = segment(A, M) [color=gray]
P = on(segment(A, M), 3/10)
u = circumcircle(B, P, M) [color=teal]
v = circumcircle(C, P, M) [color=teal]
D = intersect(u, Γ, other(B))
E = intersect(v, Γ, other(C))
g = line(D, P) [color=gray]
h = line(E, P) [color=gray]
X = intersect(g, v, other(P))
Y = intersect(h, u, other(P))
w = circumcircle(A, X, Y) [color=purple]
# Slide P along the median to look for a fixed point.
