@version 2
@writeup "## IMO 2015 P4\n\nTriangle $ABC$ has circumcircle $\\Omega$ and circumcentre $O$. A circle $\\Gamma$ with centre $A$ intersects the segment $BC$ at points $D$ and $E$, such that $B$, $D$, $E$ and $C$ are all different and lie on line $BC$ in this order. Let $F$ and $G$ be the points of intersection of $\\Gamma$ and $\\Omega$, such that $A$, $F$, $B$, $C$ and $G$ lie on $\\Omega$ in this order. Let $K$ be the second point of intersection of the circumcircle of triangle $BDF$ and the segment $AB$. Let $L$ be the second point of intersection of the circumcircle of triangle $CGE$ and the segment $CA$. Suppose that the lines $FK$ and $GL$ are different and intersect at the point $X$.\n\nProve that $X$ lies on the line $AO$.\n"
@title "IMO 2015 P4"
# An intersection on the line of centres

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
