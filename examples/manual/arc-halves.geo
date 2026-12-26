@version 1
@title "Which arc of the circle?"
O = (0, 0)
c = circle(O, 5) [color=blue]
A = on(c, 216)
B = on(c, 324)
P = on(c, 48) [color=orange]
M = arc_midpoint(c, A, B) [color=teal]
N = arc_midpoint(c, A, B, P) [color=purple]
a = segment(A, B)
b = segment(A, M) [color=teal]
d = segment(B, M) [color=teal]
e = segment(A, N) [color=purple]
f = segment(B, N) [color=purple]
claim AM = BM
claim AN = BN
claim on(M, c)
claim on(N, c)
