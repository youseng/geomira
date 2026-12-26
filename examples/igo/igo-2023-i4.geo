@version 2
@writeup "## IGO 2023 Intermediate P4\n\nLet $ABC$ be a triangle and $P$ be the midpoint of arc $BAC$ of circumcircle of triangle $ABC$ with orthocenter $H$. Let $Q, S$ be points such that $HAPQ$ and $SACQ$ are parallelograms. Let $T$ be the midpoint of $AQ$, and $R$ be the intersection point of the lines $SQ$ and $PB$. Prove that $AB$, $SH$ and $TR$ are concurrent.\n"
@title "IGO 2023 Intermediate P4"
# Two parallelograms at an arc midpoint

A = (-3, 9.5) [label_angle=135]
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=gray]
H = orthocenter(A, B, C)
P = intersect(ω, perp_bisector(B, C), same_side(A, line(B, C)))
Q = translate(H, A, P)
S = translate(A, C, Q)
p = polygon(H, A, P, Q) [color=blue]
q = polygon(S, A, C, Q) [color=teal]
T = midpoint(A, Q)
aq = segment(A, Q) [color=gray, dash=dashed]
pb = segment(P, B) [color=gray]
R = intersect(line(S, Q), line(P, B))
sh = segment(S, H) [color=purple]
tr = line(T, R) [color=purple]

claim AB, SH, TR concurrent
