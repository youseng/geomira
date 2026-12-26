@version 2
@writeup "## JBMO 2017 P3\n\nLet $ABC$ be an acute triangle such that $AB \\neq AC$, with circumcircle $\\Gamma$ and circumcenter $O$. Let $M$ be the midpoint of $BC$ and $D$ be a point on $\\Gamma$ such that $AD \\perp BC$. Let $T$ be a point such that $BDCT$ is a parallelogram and $Q$ a point on the same side of $BC$ as $A$ such that\n\n$$\\angle BQM=\\angle BCA \\text { and } \\angle CQM=\\angle CBA$$\n\nLet the line $AO$ intersect $\\Gamma$ at $E, (E \\neq A)$ and let the circumcircle of $\\triangle ETQ$ intersect $\\Gamma$ at point $X \\neq E$. Prove that the points $A, M$, and $X$ are collinear.\n"
@title "JBMO 2017 P3"
# Two prescribed angles and a parallelogram across the base

A = (3, 4.8)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ", label_angle=20, label_dist=7]
O = circumcenter(A, B, C)
M = midpoint(B, C) [label_angle=315]
D = intersect(Γ, perp(A, line(B, C)), other(A))
d = segment(A, D) [color=gray]
T = homothety(D, M, -1)
p = polygon(B, D, C, T) [color=teal]
V = intersect(perp_bisector(B, M), rotate(line(B, M), B, 90 - angle(B, C, A))) [hidden]
W = intersect(perp_bisector(C, M), rotate(line(C, M), C, angle(C, B, A) - 90)) [hidden]
Q = intersect(circle(V, M), circle(W, M), other(M))
b = segment(B, Q) [color=gray]
m = segment(Q, M) [color=gray]
c = segment(C, Q) [color=gray]
E = intersect(Γ, line(A, O), other(A))
e = segment(A, E)
ω = circumcircle(E, T, Q) [color=purple]
X = intersect(ω, Γ, other(E)) [label_angle=120]

claim AMX collinear
