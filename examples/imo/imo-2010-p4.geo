@version 2
@writeup "## IMO 2010 P4\n\nLet $P$ be a point inside the triangle $ABC$. The lines $AP$, $BP$ and $CP$ intersect the circumcircle $\\Gamma$ of triangle $ABC$ again at the points $K$, $L$ and $M$ respectively. The tangent to $\\Gamma$ at $C$ intersects the line $AB$ at $S$. Suppose that $SC = SP$. Prove that $MK = ML$.\n"
@title "IMO 2010 P4"
# Three cevians and the tangent at C

A = (3, 4.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ", label_angle=90, label_dist=16]
S = intersect(tangent(C, Γ), line(A, B))
P = on(circle(S, C), 226)
K = intersect(line(A, P), Γ, other(A))
L = intersect(line(B, P), Γ, other(B))
M = intersect(line(C, P), Γ, other(C))
s_1 = segment(A, K) [color=gray]
s_2 = segment(B, L) [color=gray]
s_3 = segment(C, M) [color=gray]
s_4 = segment(S, B) [color=teal]
s_5 = segment(S, C) [color=teal]
s_6 = segment(S, P) [color=teal]
s_7 = segment(M, K) [color=purple]
s_8 = segment(M, L) [color=purple]
a = mark_segment(S, C)
b = mark_segment(S, P)

claim MK = ML
