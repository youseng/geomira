@version 2
@writeup "## IGO 2022 Intermediate P3\n\nLet $O$ be the circumcenter of triangle $ABC$. Arbitrary points $M$ and $N$ lie on the sides $AC$ and $BC$, respectively. Points $P$ and $Q$ lie in the same half-plane as point $C$ with respect to the line $MN$, and satisfy $\\triangle CMN \\sim \\triangle PAN \\sim \\triangle QMB$ (in this exact order). Prove that $OP=OQ$.\n"
@title "IGO 2022 Intermediate P3"
# Three similar triangles on the same side of a line

A = (-4, 0)
B = (4, 0)
C = (-1.2, 6.5)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
M = on(segment(A, C), 7/10)
N = on(segment(B, C), 3/4)
P = spiral(C, M, N, A, N)
Q = spiral(C, M, N, M, B)
u = polygon(C, M, N) [color=purple]
v = polygon(P, A, N) [color=blue]
w = polygon(Q, M, B) [color=teal]
op = segment(O, P) [color=gray]
oq = segment(O, Q) [color=gray]

claim OP = OQ
