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
f = inversion(circle(A, I))
P = apply(f, B)
Q = apply(f, C) [label_angle=105, label_dist=11]
ω_1 = circumcircle(B, I, P) [color=teal]
ω_2 = circumcircle(C, I, Q) [color=purple]
s = segment(P, Q) [color=orange]

claim tangent(PQ, ω)
