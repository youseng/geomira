@version 2
@writeup "## Iran TST 2016 P7\n\nLet $ABC$ be an acute triangle and let $M$ be the midpoint of $AC$. A circle $\\omega$ passing through $B$ and $M$ meets the sides $AB$ and $BC$ at points $P$ and $Q$ respectively. Let $T$ be the point such that $BPTQ$ is a parallelogram. Suppose that $T$ lies on the circumcircle of $ABC$. Determine all possible values of $\\frac{BT}{BM}$.\n"
@title "Iran TST 2016 P7"
# Other choice of T
# Use the other cut of the circumcircle only when P and Q remain on the sides and the triangle is acute.
# Source: https://artofproblemsolving.com/community/c6h1268843p6622159

B = (0, 0)
C = (3, -2)
A = (3, 2)
abc = polygon(A, B, C)

M = midpoint(A, C)
w = circumcircle(A, B, C) [color=gray]
O = center(w) [hidden]
N = apply(inversion(circle(B, M)), O) [hidden]
T = intersect(w, perp(N, line(B, O)), far_from(C))
P = intersect(parallel(T, line(B, C)), segment(A, B)) [label_angle=240, label_dist=12]
Q = intersect(parallel(T, line(B, A)), segment(B, C))
u = circumcircle(B, P, Q) [color=blue, label="ω", label_angle=180, label_dist=16]
pt = segment(P, T) [color=teal]
qt = segment(Q, T) [color=teal]
bt = segment(B, T) [color=purple]
bm = segment(B, M) [color=purple]
claim M on u
