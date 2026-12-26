@version 2
@writeup "## ISL 2015 G2\n\nLet $ABC$ be a triangle inscribed into a circle $\\Omega$ with center $O$. A circle $\\Gamma$ with center $A$ meets the side $BC$ at points $D$ and $E$ such that $D$ lies between $B$ and $E$. Moreover, let $F$ and $G$ be the common points of $\\Gamma$ and $\\Omega$. We assume that $F$ lies on the arc $AB$ of $\\Omega$ not containing $C$, and $G$ lies on the arc $AC$ of $\\Omega$ not containing $B$. The circumcircles of the triangles $BDF$ and $CEG$ meet the sides $AB$ and $AC$ again at $K$ and $L$, respectively. Suppose that the lines $FK$ and $GL$ are distinct and intersect at $X$.\n\nProve that the points $A$, $X$, and $O$ are collinear.\n"
@title "ISL 2015 G2"
# Two circles meeting on the arcs through A

A = (-3/4, 11/4)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Ω = circumcircle(A, B, C) [color=blue, label="Ω", label_angle=255, label_dist=8]
O = circumcenter(A, B, C) [label_angle=325]
Γ = circle(A, 13/4) [color=teal, label="Γ"]
D = intersect(Γ, segment(B, C), along(-))
E = intersect(Γ, segment(B, C), other(D))
F = intersect(Γ, Ω, on_arc(A, B, not C))
G = intersect(Γ, Ω, other(F))
s = circumcircle(B, D, F) [color=gray]
t = circumcircle(C, G, E) [color=gray]
K = intersect(s, segment(A, B), other(B)) [label_angle=20, label_dist=18]
L = intersect(t, segment(C, A), other(C)) [label_angle=110]
f = line(F, K) [color=purple]
g = line(G, L) [color=purple]
X = intersect(f, g) [label_angle=58, label_dist=9]
ao = line(A, O) [color=gray, dash=dashed]

claim A, X, O collinear
