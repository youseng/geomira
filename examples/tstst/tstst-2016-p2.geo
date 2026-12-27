@version 2
@writeup "## USA TSTST 2016 P2\n\nLet $ABC$ be a scalene triangle with orthocenter $H$ and circumcenter $O$. Denote by $M, N$ the midpoints of $\\overline{AH}, \\overline{BC}$. Suppose the circle $\\gamma$ with diameter $\\overline{AH}$ meets the circumcircle of $ABC$ at $G \\neq A$, and meets line $AN$ at a point $Q \\neq A$. The tangent to $\\gamma$ at $G$ meets line $OM$ at $P$. Show that the circumcircles of $\\triangle GNQ$ and $\\triangle MBC$ intersect at a point $T$ on $PN$.\n"
@title "USA TSTST 2016 P2"
# A tangent to the circle on the segment from a vertex to the orthocenter
# Source: https://web.evanchen.cc/exams/TSTST-2016.pdf

# Keep Q distinct from A and G distinct from A.

A = (-2.25, 8.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
O = circumcenter(A, B, C) [label_angle=90]
M = midpoint(A, H) [label_angle=295, label_dist=14]
N = midpoint(B, C)
ah = segment(A, H) [color=gray]
an = segment(A, N) [color=gray]
γ = diameter_circle(A, H) [color=teal, label="γ"]
w = circle(O, A) [color=gray]
G = intersect(γ, w, other(A))
Q = foot(H, A, N)
P = intersect(tangent(G, γ), line(O, M))
gp = segment(G, P) [color=teal]
op = segment(O, P)
u = circumcircle(G, N, Q) [color=blue]
v = circumcircle(M, B, C) [color=blue]
pn = segment(P, N) [color=purple]
T = intersect(u, line(P, N), other(N))

claim T on v
