@version 2
@writeup "## EGMO 2019 P4\n\nLet $ABC$ be a triangle with incentre $I$. The circle through $B$ tangent to $AI$ at $I$ meets side $AB$ again at $P$. The circle through $C$ tangent to $AI$ at $I$ meets side $AC$ again at $Q$. Prove that $PQ$ is tangent to the incircle of $ABC$.\n"
@title "EGMO 2019 P4"
# The tangent through the two second intersections

A = (-1.8, 5.8)
B = (-5, 0)
C = (5, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
ω = incircle(A, B, C) [color=blue]
a = line(A, I) [color=gray, dash=dashed]
h = perp(I, a) [hidden]
U = intersect(h, perp_bisector(B, I)) [hidden]
V = intersect(h, perp_bisector(C, I)) [hidden]
ω_1 = circle(U, B) [color=teal]
ω_2 = circle(V, C) [color=purple]
P = intersect(ω_1, line(A, B), other(B))
Q = intersect(ω_2, line(A, C), other(C)) [label_angle=105, label_dist=11]
s = segment(P, Q) [color=orange]

claim tangent(PQ, ω)
