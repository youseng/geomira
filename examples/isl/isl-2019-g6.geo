@version 2
@writeup "## ISL 2019 G6\n\nLet $I$ be the incentre of acute-angled triangle $ABC$. Let the incircle meet $BC$, $CA$, and $AB$ at $D$, $E$, and $F$, respectively. Let line $EF$ intersect the circumcircle of the triangle at $P$ and $Q$, such that $F$ lies between $E$ and $P$.\n\nProve that $\\angle DPA+\\angle AQD=\\angle QIP$.\n"
@title "ISL 2019 G6"
# Three contact points and a secant

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
w = incircle(A, B, C) [color=teal]
I = center(w)
D = foot(I, B, C)
E = foot(I, C, A)
F = foot(I, A, B)
u = circumcircle(A, B, C) [color=blue]
h_0 = line(E, F) [hidden]
P = intersect(h_0, u, along(+))
Q = intersect(h_0, u, other(P))
s_1 = segment(P, Q) [color=gray]
s_2 = segment(D, P) [color=blue]
s_3 = segment(P, A) [color=blue]
s_4 = segment(A, Q) [color=blue]
s_5 = segment(Q, D) [color=blue]
s_6 = segment(I, P) [color=teal]
s_7 = segment(I, Q) [color=teal]
