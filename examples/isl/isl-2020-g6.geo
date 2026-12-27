@version 2
@writeup "## ISL 2020 G6\n\nLet $I$ and $I_A$ be the incenter and the $A$-excenter of an acute-angled triangle $ABC$ with $AB<AC$. Let the incircle meet $BC$ at $D$. The line $AD$ meets $BI_A$ and $CI_A$ at $E$ and $F$, respectively.\n\nProve that the circumcircles of triangles $AID$ and $I_AEF$ are tangent to each other.\n"
@title "ISL 2020 G6"
# The incircle contact and an excentre

A = (-3.5, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
w = incircle(A, B, C) [color=gray]
I = center(w)
I_A = excenter(A, B, C)
D = foot(I, B, C)
h_0 = line(A, D) [hidden]
E = intersect(h_0, line(B, I_A))
F = intersect(h_0, line(C, I_A))
s_1 = segment(A, F) [color=gray]
s_2 = segment(B, I_A) [color=gray]
s_3 = segment(C, I_A) [color=gray]
s_4 = segment(I_A, F) [color=gray]
u = circumcircle(A, I, D) [color=blue]
v = circumcircle(I_A, E, F) [color=teal]

claim tangent(u, v)
