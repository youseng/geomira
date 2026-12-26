@version 2
@writeup "## USA TST 2018 P5\n\nLet $ABCD$ be a convex cyclic quadrilateral which is not a kite, but whose diagonals are perpendicular and meet at $H$. Denote by $M$ and $N$ the midpoints of $\\overline{BC}$ and $\\overline{CD}$. Rays $MH$ and $NH$ meet $\\overline{AD}$ and $\\overline{AB}$ at $S$ and $T$, respectively. Prove there exists a point $E$, lying outside quadrilateral $ABCD$, such that\n\n- ray $EH$ bisects both angles $\\angle BES, \\angle TED$, and\n\n- $\\angle BEN=\\angle MED$.\n"
@title "USA TST 2018 P5"
# Rays through the intersection of perpendicular diagonals
# Source: https://web.evanchen.cc/exams/IMO-2018-TST.pdf

A = (-7, 0)
B = (0, -6.75)
C = (5, 0)
w = circumcircle(A, B, C) [color=gray]
H = foot(B, A, C) [label_angle=20, label_dist=16]
D = intersect(w, line(B, H), other(B))
q = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=gray]
a = mark_right(A, H, D)
M = midpoint(B, C)
N = midpoint(C, D)
S = intersect(ray(M, H), segment(A, D))
T = intersect(ray(N, H), segment(A, B))
ms = segment(M, S) [color=blue]
nt = segment(N, T) [color=teal]
