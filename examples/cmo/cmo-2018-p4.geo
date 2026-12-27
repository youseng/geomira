@version 2
@writeup "## CMO 2018 P4\n\nAs shown in the figure, the diagonals of cyclic quadrilateral $ABCD$ intersect at $P$. The circumcircle of $\\triangle APD$ meets segment $AB$ at $A$ and $E$, and the circumcircle of $\\triangle BPC$ meets segment $AB$ at $B$ and $F$. The points $I$ and $J$ are the incenters of $\\triangle ADE$ and $\\triangle BCF$, respectively. Segments $IJ$ and $AC$ meet at $K$. Prove that $A,I,K,E$ are concyclic.\n"
@title "CMO 2018 P4"
# Two incenters in a cyclic quadrilateral
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=61
# 33rd CMO, held in 2017. English translation from Chinese.

# Keep E and F inside the named side AB.

@layer incircles
O = (0, 0) [hidden]
γ = circle(O, 5) [color=gray]
A = on(γ, 18) [label_angle=0]
B = on(γ, 157)
C = on(γ, 202)
D = on(γ, 322)
p = polygon(A, B, C, D)
ac = segment(A, C)
bd = segment(B, D)
P = intersect(ac, bd)
u = circumcircle(A, P, D) [color=blue]
v = circumcircle(B, P, C) [color=teal]
ab = segment(A, B) [hidden]
E = intersect(u, ab, other(A)) [color=blue, label_angle=70, label_dist=11]
F = intersect(v, ab, other(B)) [color=teal]
de = segment(D, E) [color=blue]
cf = segment(C, F) [color=teal]
I = incenter(A, D, E) [color=blue]
J = incenter(B, C, F) [color=teal]
s = incircle(A, D, E) [color=blue, dash=dashed, layers=incircles]
t = incircle(B, C, F) [color=teal, dash=dashed, layers=incircles]
ij = segment(I, J) [color=purple, width=1.9]
K = intersect(ij, ac) [color=purple]

claim AIKE cyclic
