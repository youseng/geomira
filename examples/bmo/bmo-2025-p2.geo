@version 2
@writeup "## BMO 2025 P2\n\nLet $\\triangle ABC$ be an acute-angled triangle with orthocentre $H$ and let $D$ be an arbitrary interior point on side $BC$. Suppose $E$ and $F$ are points on the segments $AB$ and $AC$ respectively such that the quadrilaterals $ABDF$ and $ACDE$ are cyclic, and let $BF$ and $CE$ intersect at $P$. Let $L$ be the point of line $HA$ such that $LC$ is tangent to the circumcircle of triangle $\\triangle PBC$ at point $C$. Let lines $BH$ and $CP$ intersect at $X$. Prove that $D, L$ and $X$ are collinear.\n"
@title "BMO 2025 P2"
# A variable point on the base and the tangent at C
# Keep BC · BD < AB² and BC · CD < AC² for two distinct side cuts.

A = (-2.7, 6.9)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
D = on(segment(B, C), 43/100) [label_angle=240, label_dist=10]
u = circumcircle(A, B, D) [color=gray]
v = circumcircle(A, C, D) [color=gray]
E = intersect(v, segment(A, B), other(A))
F = intersect(u, segment(A, C), other(A))
b = segment(B, F)
c = segment(C, E)
P = intersect(b, c)
ω = circumcircle(P, B, C) [color=blue]

L = intersect(line(H, A), tangent(C, ω))
t = segment(C, L) [color=teal]
a = segment(H, L) [color=purple]
X = intersect(line(B, H), line(C, E))
x = segment(B, X) [color=purple]

claim DLX collinear
