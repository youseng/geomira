@version 2
@writeup "## IGO 2018 Advanced P2\n\nIn acute triangle $ABC, \\angle A = 45^\\circ$. Points $O,H$ are the circumcenter and the orthocenter of $ABC$, respectively. $D$ is the foot of altitude from $B$. Point $X$ is the midpoint of arc $AH$ of the circumcircle of triangle $ADH$ that contains $D$. Prove that $DX = DO$.\n"
@title "IGO 2018 Advanced P2"
# An arc through the foot of an altitude
# Use 1/√2 < k < √2. The endpoints give right triangles.

A = (-1.8, 7)
B = (-4, 0)
k = param(1 / sqrt(2), sqrt(2), 1.08)
C = homothety(rotate(B, A, 45), A, k)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
w = circumcircle(A, B, C) [color=gray, dash=dashed]
H = orthocenter(A, B, C)
D = foot(B, A, C)
s = segment(B, D) [color=gray]
u = circumcircle(A, D, H) [color=blue]
X = arc_midpoint(A, D, H)
s_1 = segment(D, X) [color=purple]
s_2 = segment(D, O) [color=purple]
r = mark_right(B, D, C)
a = angle(B, A, C) [show, digits=0, label_dist=37]

claim DX = DO

assume acute(A, B, C)
