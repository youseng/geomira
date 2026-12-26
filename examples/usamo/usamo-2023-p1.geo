@version 2
@writeup "## USAMO 2023 P1\n\nIn an acute triangle $ABC$, let $M$ be the midpoint of $\\overline{BC}$. Let $P$ be the foot of the perpendicular from $C$ to $AM$. Suppose that the circumcircle of triangle $ABP$ intersects line $BC$ at two distinct points $B$ and $Q$. Let $N$ be the midpoint of $\\overline{AQ}$. Prove that $NB=NC$.\n"
@title "USAMO 2023 P1"
# Two midpoints and a perpendicular to a median
# Source: https://web.evanchen.cc/exams/USAMO-2023-notes.pdf#page=2

A = (-2, 3.75)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
M = midpoint(B, C)
P = foot(C, A, M)
ap = segment(A, P) [color=teal]
cp = segment(C, P) [color=teal]
m = mark_right(A, P, C) [color=teal]
w = circumcircle(A, B, P) [color=blue]
Q = intersect(w, line(B, C), other(B))
aq = segment(A, Q) [color=gray]
N = midpoint(A, Q) [label_angle=270, label_dist=10]
nb = segment(N, B) [color=purple]
nc = segment(N, C) [color=purple]

claim NB = NC
