@version 2
@writeup "## RMM 2015 P4\n\nLet $ABC$ be a triangle, let $D$ be the touchpoint of the side $BC$ and the incircle of the triangle $ABC$, and let $J_{b}$ and $J_{c}$ be the incentres of the triangles $ABD$ and $ACD$, respectively. Prove that the circumcentre of the triangle $AJ_{b}J_{c}$ lies on the bisectrix of the angle $BAC$.\n"
@title "RMM 2015 P4"
# Two incentres on opposite sides of AD

A = (-2, 5)
B = (-5, 0)
C = (5, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C) [hidden]
ω = incircle(A, B, C) [color=gray]
D = foot(I, B, C)
s = segment(A, D)
J_b = incenter(A, B, D)
J_c = incenter(A, C, D)
u = incircle(A, B, D) [color=teal, dash=dashed]
v = incircle(A, C, D) [color=teal, dash=dashed]
K = circumcenter(A, J_b, J_c) [color=blue]
k = circumcircle(A, J_b, J_c) [color=blue]
h = bisector(B, A, C) [color=purple]

claim K on h
