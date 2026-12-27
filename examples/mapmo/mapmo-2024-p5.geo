@version 2
@writeup "## Malaysian APMO Camp Selection Test 2024 P5\n\nLet $ABC$ be a scalene triangle and $D$ be the feet of altitude from $A$ to $BC$. Let $I_1$, $I_2$ be incenters of triangles $ABD$ and $ACD$ respectively, and let $H_1$, $H_2$ be orthocenters of triangles $ABI_1$ and $ACI_2$ respectively. The circles $(AI_1H_1)$ and $(AI_2H_2)$ meet again at $X$. The lines $AH_1$ and $XI_1$ meet at $Y$, and the lines $AH_2$ and $XI_2$ meet at $Z$.\n\nSuppose the external common tangents of circles $(BI_1H_1)$ and $(CI_2H_2)$ meet at $U$. Prove that $UY=UZ$.\n"
@title "Malaysian APMO Camp Selection Test 2024 P5"
# Incenters, orthocenters and common external tangents
# Source: https://artofproblemsolving.com/community/c6h3262793p29991283

A = (-3.25, 0.875)
B = (-3, -4)
C = (3, 4)
abc = polygon(A, B, C)
D = foot(A, B, C)
ad = segment(A, D) [color=gray]
d = mark_right(A, D, B) [color=gray]
I_1 = incenter(A, B, D) [label_angle=260, label_dist=6]
I_2 = incenter(A, C, D) [label_angle=25, label_dist=16]
H_1 = orthocenter(A, B, I_1)
H_2 = orthocenter(A, C, I_2) [label_angle=203, label_dist=11]
u = circumcircle(A, I_1, H_1) [color=blue, dash=dashed]
v = circumcircle(A, I_2, H_2) [color=teal, dash=dashed]
X = intersect(u, v, other(A))
Y = intersect(line(A, H_1), line(X, I_1))
Z = intersect(line(A, H_2), line(X, I_2))
ay = segment(A, Y) [color=blue]
iy = segment(I_1, Y) [color=blue]
hz = segment(H_2, Z) [color=teal]
xz = segment(X, Z) [color=teal]
g = circumcircle(B, I_1, H_1) [color=blue]
h = circumcircle(C, I_2, H_2) [color=teal]
l = tangent(g, h, along(-), orient(+)) [color=gray]
m = tangent(g, h, along(-), orient(-)) [color=gray]
U = exsimilicenter(g, h)
uy = segment(U, Y) [color=purple]
uz = segment(U, Z) [color=purple]

claim UY = UZ
