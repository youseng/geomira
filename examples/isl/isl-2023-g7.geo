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
B_1 = reflect(B, line(C, H)) [color=blue]
C_1 = reflect(C, line(B, H)) [color=blue]
C_2 = reflect(C, line(A, H)) [color=teal]
A_2 = reflect(A, line(C, H)) [color=teal]
A_3 = reflect(A, line(B, H)) [color=purple]
B_3 = reflect(B, line(A, H)) [color=purple]
l_a = line(B_1, C_1) [color=blue]
l_b = line(C_2, A_2) [color=teal]
l_c = line(A_3, B_3) [color=purple]
X = intersect(l_b, l_c)
Y = intersect(l_c, l_a)
Z = intersect(l_a, l_b)
O = circumcenter(X, Y, Z)
K = orthocenter(X, Y, Z)

claim K, O, H collinear
