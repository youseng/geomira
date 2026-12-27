@version 2
@writeup "## IGO 2026 Intermediate P2\n\nLet $ABC$ be a triangle with circumcircle $\\omega$. Let $P$ be a point on $BC$ such that $PA = PB$, and let $Q$ be the intersection of the tangents to $\\omega$ at $A$ and $C$. If $AP$ meets $\\omega$ again at $R$, and $S$ is the intersection of $PQ$ and $AC$, prove that the intersection of $RS$ and $BQ$ lies on $\\omega$.\n"
@title "IGO 2026 Intermediate P2"
# Exterior point P
# Use BC as a line. P starts beyond C. Drag A to (−8, 7) to put P beyond B. Require finite, distinct crossings.

A = (0.5, 8.75)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
bc = line(B, C) [color=gray, dash=dashed]
ac = line(A, C) [color=gray, dash=dashed]
ω = circumcircle(A, B, C) [color=blue, label="ω"]

P = intersect(perp_bisector(A, B), line(B, C))
Q = intersect(tangent(A, ω), tangent(C, ω))
a = segment(A, Q) [color=gray]
c = segment(C, Q) [color=gray]
R = intersect(ω, line(A, P), other(A))
r = line(A, P)
p = line(P, Q) [color=teal]
S = intersect(line(P, Q), line(A, C))
s = line(R, S) [color=purple]
b = line(B, Q) [color=purple]
X = intersect(s, line(B, Q)) [hidden]

claim X on ω
