@version 2
@writeup "## ISL 2011 G5\n\nLet $ABC$ be a triangle with incenter $I$ and circumcircle $\\omega$. Let $D$ and $E$ be the second intersection points of $\\omega$ with the lines $AI$ and $BI$, respectively. The chord $DE$ meets $AC$ at a point $F$, and $BC$ at a point $G$. Let $P$ be the intersection point of the line through $F$ parallel to $AD$ and the line through $G$ parallel to $BE$. Suppose that the tangents to $\\omega$ at $A$ and at $B$ meet at a point $K$.\n\nProve that the three lines $AE$, $BD$, and $KP$ are either parallel or concurrent.\n"
@title "ISL 2011 G5"
# Two extended bisectors and a pair of tangents
# Keep the tangents at A and B nonparallel. The three target lines may be parallel.

A = (-4, 0)
B = (4, 0)
C = (-1.5, 2.5)
abc = polygon(A, B, C)
I = incenter(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
D = intersect(line(A, I), ω, other(A))
E = intersect(line(B, I), ω, other(B))
F = intersect(line(D, E), line(A, C)) [label_angle=270, label_dist=8]
G = intersect(line(D, E), line(B, C))
P = intersect(parallel(F, line(A, D)), parallel(G, line(B, E))) [label_angle=45, label_dist=6]
K = intersect(tangent(A, ω), tangent(B, ω))
s_1 = segment(A, D) [color=gray]
s_2 = segment(B, E) [color=gray]
s_3 = segment(D, E) [color=gray]
s_4 = segment(A, K) [color=gray]
s_5 = segment(B, K) [color=gray]
s_6 = segment(F, P) [color=teal]
s_7 = segment(G, P) [color=teal]
u = line(A, E) [color=purple]
v = line(B, D) [color=purple]
m = line(K, P) [color=purple]
