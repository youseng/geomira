@version 2
@writeup "## USAMO 2016 P5\n\nAn equilateral pentagon $AMNPQ$ is inscribed in triangle $ABC$ such that $M\\in\\overline{AB}$, $Q\\in\\overline{AC}$, and $N,P\\in\\overline{BC}$. Let $S$ be the intersection of $\\overleftrightarrow{MN}$ and $\\overleftrightarrow{PQ}$. Denote by $\\ell$ the angle bisector of $\\angle MSQ$.\n\nProve that $\\overline{OI}$ is parallel to $\\ell$, where $O$ is the circumcenter of triangle $ABC$, and $I$ is the incenter of triangle $ABC$.\n"
@title "USAMO 2016 P5"
# An equilateral pentagon inscribed in a triangle
# Source: https://web.evanchen.cc/exams/USAMO-2016-notes.pdf#page=2

N = (-2, 0)
P = (2, 0)
M = on(circle(N, P), 134)
Q = on(circle(P, N), 97)
A = intersect(circle(M, N), circle(Q, P), opposite_side(N, line(M, Q)))
B = intersect(line(A, M), line(N, P))
C = intersect(line(A, Q), line(N, P))
abc = polygon(A, B, C)
p = polygon(A, M, N, P, Q) [color=blue]
S = intersect(line(M, N), line(P, Q))
mn = segment(N, S) [color=gray, dash=dashed]
pq = segment(P, S) [color=gray, dash=dashed]
l = bisector(M, S, Q) [color=teal, label="ℓ"]
R = intersect(l, segment(M, Q)) [hidden]
O = circumcenter(A, B, C)
I = incenter(A, B, C) [label_angle=180]
oi = segment(O, I) [color=purple]

claim parallel(OI, l)
