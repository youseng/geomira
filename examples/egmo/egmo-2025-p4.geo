@version 2
@writeup "## EGMO 2025 P4\n\nLet $ABC$ be an acute triangle with incentre $I$ and $AB \\neq AC$. Let lines $BI$ and $CI$ intersect the circumcircle of $ABC$ at $P \\neq B$ and $Q \\neq C$, respectively. Consider points $R$ and $S$ such that $AQRB$ and $ACSP$ are parallelograms (with $AQ \\parallel RB$, $AB \\parallel QR$, $AC \\parallel SP$, and $AP \\parallel CS$). Let $T$ be the point of intersection of lines $RB$ and $SC$. Prove that points $R$, $S$, $T$, and $I$ are concyclic.\n"
@title "EGMO 2025 P4"
# Parallelograms on two angle bisectors

A = (1.4, 4.6)
B = (-4, 0)
C = (4, 0) [label_angle=205, label_dist=11]
abc = polygon(A, B, C)
I = incenter(A, B, C)
ω = circumcircle(A, B, C) [color=blue]
P = intersect(line(B, I), ω, other(B))
Q = intersect(line(C, I), ω, other(C))
s = segment(B, P) [color=gray]
t = segment(C, Q) [color=gray]
R = translate(Q, A, B)
S = translate(P, A, C)
u = polygon(A, Q, R, B) [color=teal]
v = polygon(A, C, S, P) [color=purple]
g = line(R, B) [color=teal, dash=dashed]
h = line(S, C) [color=purple, dash=dashed]
T = intersect(g, h)

claim RSTI cyclic
