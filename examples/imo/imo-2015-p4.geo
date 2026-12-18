@version 2
@writeup "## IMO 2015 P4\n\nLet $\\Omega$ be the circumcircle of $ABC$ and $O$ its centre. Draw a circle $\\Gamma$ about $A$ that cuts $BC$ at $D$ and $E$, with $B,D,E,C$ distinct and in that order.\n\nName the intersections of $\\Gamma$ and $\\Omega$ so that the order on $\\Omega$ is $A,F,B,C,G$.\n\nThe circle through $B,D,F$ cuts the segment $AB$ again at $K$. The circle through $C,G,E$ cuts the segment $CA$ again at $L$. Assume $FK$ and $GL$ are distinct lines meeting at $X$.\n\nShow that $X$ belongs to the line $AO$.\n"
@title "IMO 2015 P4"

A = (-3/4, 11/4)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Ω = circumcircle(A, B, C) [color=blue, label="Ω"]
O = circumcenter(A, B, C) [label_angle=325]
Γ = circle(A, 13/4) [color=teal, label="Γ"]
D = intersect(Γ, segment(B, C), near(B))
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
