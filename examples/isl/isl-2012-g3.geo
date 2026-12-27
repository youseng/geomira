@version 2
@writeup "## ISL 2012 G3\n\nIn an acute triangle $ABC$ the points $D$, $E$ and $F$ are the feet of the altitudes through $A$, $B$ and $C$ respectively. The incenters of the triangles $AEF$ and $BDF$ are $I_1$ and $I_2$ respectively; the circumcenters of the triangles $ACI_1$ and $BCI_2$ are $O_1$ and $O_2$ respectively.\n\nProve that $I_1I_2$ and $O_1O_2$ are parallel.\n"
@title "ISL 2012 G3"
# Two incentres in an orthic configuration

A = (1.6, 7.6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = foot(A, B, C)
E = foot(B, C, A)
F = foot(C, A, B)
s_1 = segment(A, D) [color=gray, dash=dashed]
s_2 = segment(B, E) [color=gray, dash=dashed]
s_3 = segment(C, F) [color=gray, dash=dashed]
s_4 = segment(E, F) [color=gray]
s_5 = segment(D, F) [color=gray]
I_1 = incenter(A, E, F) [color=blue]
I_2 = incenter(B, D, F) [color=teal, label_angle=0, label_dist=9]
u = circumcircle(A, C, I_1) [color=blue, dash=dashed]
v = circumcircle(B, C, I_2) [color=teal, dash=dashed]
O_1 = center(u) [color=blue]
O_2 = center(v) [color=teal]
s_6 = segment(I_1, I_2) [color=purple]
s_7 = segment(O_1, O_2) [color=purple]

claim I_1I_2 ∥ O_1O_2
