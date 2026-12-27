@version 2
@writeup "## ISL 2023 G7\n\nLet $ABC$ be an acute, scalene triangle with orthocentre $H$. Let $\\ell_a$ be the line through the reflection of $B$ with respect to $CH$ and the reflection of $C$ with respect to $BH$. Lines $\\ell_b$ and $\\ell_c$ are defined similarly. Suppose lines $\\ell_a$, $\\ell_b$, and $\\ell_c$ determine a triangle $\\mathcal{T}$.\n\nProve that the orthocentre of $\\mathcal{T}$, the circumcentre of $\\mathcal{T}$ and $H$ are collinear.\n"
@title "ISL 2023 G7"
# A triangle formed by six reflections

A = (-1.5, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
s_1 = segment(A, H) [color=gray, dash=dashed]
s_2 = segment(B, H) [color=gray, dash=dashed]
s_3 = segment(C, H) [color=gray, dash=dashed]
h_a = line(A, H) [hidden]
h_b = line(B, H) [hidden]
h_c = line(C, H) [hidden]
B_1 = reflect(B, h_c) [color=blue]
C_1 = reflect(C, h_b) [color=blue]
C_2 = reflect(C, h_a) [color=teal]
A_2 = reflect(A, h_c) [color=teal]
A_3 = reflect(A, h_b) [color=purple]
B_3 = reflect(B, h_a) [color=purple]
l_a = line(B_1, C_1) [color=blue]
l_b = line(C_2, A_2) [color=teal]
l_c = line(A_3, B_3) [color=purple]
X = intersect(l_b, l_c)
Y = intersect(l_c, l_a)
Z = intersect(l_a, l_b) [label_angle=0, label_dist=10]
O = circumcenter(X, Y, Z) [label_angle=0, label_dist=10]
K = orthocenter(X, Y, Z) [label_angle=30, label_dist=10]

claim K, O, H collinear
