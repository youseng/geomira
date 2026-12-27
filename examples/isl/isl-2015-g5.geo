@version 2
@writeup "## ISL 2015 G5\n\nLet $ABC$ be a triangle with $CA\\ne CB$. Let $D$, $F$, and $G$ be the midpoints of the sides $AB$, $AC$, and $BC$, respectively. A circle $\\Gamma$ passing through $C$ and tangent to $AB$ at $D$ meets the segments $AF$ and $BG$ at $H$ and $I$, respectively. The points $H'$ and $I'$ are symmetric to $H$ and $I$ about $F$ and $G$, respectively. The line $H'I'$ meets $CD$ and $FG$ at $Q$ and $M$, respectively. The line $CM$ meets $\\Gamma$ again at $P$.\n\nProve that $CQ=QP$.\n"
@title "ISL 2015 G5"
# Contact at the midpoint of a side

A = (-4, 0)
B = (4, 0)
C = (1.5, 6)
abc = polygon(A, B, C)
D = midpoint(A, B)
F = midpoint(A, C)
G = midpoint(B, C)
Γ = circle(intersect(perp_bisector(C, D), perp(D, line(A, B))), C) [color=blue, label="Γ"]
H = intersect(segment(A, F), Γ, near(A))
I = intersect(segment(B, G), Γ, near(B))
H' = reflect(H, F)
I' = reflect(I, G)
u = line(H', I') [color=teal]
Q = intersect(u, line(C, D))
m = line(F, G) [color=gray]
M = intersect(u, m)
P = intersect(line(C, M), Γ, other(C))
s_1 = segment(C, D) [color=purple]
s_2 = segment(Q, P) [color=purple]
s_3 = segment(C, P) [color=purple]

claim CQ = QP
