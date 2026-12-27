@version 2
@writeup "## Iran TST 2016 P7\n\nLet $ABC$ be an acute triangle and let $M$ be the midpoint of $AC$. A circle $\\omega$ passing through $B$ and $M$ meets the sides $AB$ and $BC$ at points $P$ and $Q$ respectively. Let $T$ be the point such that $BPTQ$ is a parallelogram. Suppose that $T$ lies on the circumcircle of $ABC$. Determine all possible values of $\\frac{BT}{BM}$.\n"
@title "Iran TST 2016 P7"
# Free center on the bisector
# Slide J while keeping both side cuts interior and check the ratio only when the power of T is zero.
# Source: https://artofproblemsolving.com/community/c6h1268843p6622159

B = (-4, 0)
C = (4, 0)
A = (2.625, 11.625)
abc = polygon(A, B, C)

M = midpoint(A, C)
w = circumcircle(A, B, C) [color=gray]
J = on(perp_bisector(B, M), 0.2229660433932934) [color=purple]
u = circle(J, B) [color=blue, label="ω"]
P = intersect(line(A, B), u, other(B)) [label_angle=110, label_dist=11]
Q = intersect(line(B, C), u, other(B))
T = translate(P, B, Q)
s = ratio(B, P, B, A)
t = ratio(B, Q, B, C)
gap = power(T, w)
answer = ratio(B, T, B, M)
pt = segment(P, T) [color=teal]
qt = segment(Q, T) [color=teal]
bt = segment(B, T) [color=purple]
bm = segment(B, M) [color=purple]
