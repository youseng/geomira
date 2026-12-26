@version 2
@writeup "## IGO 2024 Advanced P3\n\nIn the triangle $\\bigtriangleup ABC$ let $D$ be the foot of the altitude from $A$ to the side $BC$ and $I$, $I_A$, $I_C$ be the incenter, $A$-excenter, and $C$-excenter, respectively. Denote by $P\\neq B$ and $Q\\neq D$ the other intersection points of the circle $\\bigtriangleup BDI_C$ with the lines $BI$ and $DI_A$, respectively. Prove that $AP=AQ$.\n"
@title "IGO 2024 Advanced P3"
# The incenter, two excenters and a circle through an altitude foot

A = (-2, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = foot(A, B, C)
ad = segment(A, D) [color=gray]
r = mark_right(A, D, C)
I = incenter(A, B, C) [label_angle=75]
I_A = excenter(A, B, C)
I_C = excenter(C, A, B)
ai = segment(A, I_A) [color=gray, dash=dashed]
ci = segment(C, I_C) [color=gray, dash=dashed]
u = circumcircle(B, D, I_C) [color=teal]
P = intersect(line(B, I), u, other(B))
Q = intersect(line(D, I_A), u, other(D))
bp = segment(B, P) [color=blue]
iq = segment(I_A, Q) [color=blue]
ap = segment(A, P) [color=purple]
aq = segment(A, Q) [color=purple]

claim AP = AQ
