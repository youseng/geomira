@version 2
@writeup "## ISL 2017 G6\n\nLet $n\\ge3$ be an integer. Two regular $n$-gons $\\mathcal{A}$ and $\\mathcal{B}$ are given in the plane.\n\nProve that the vertices of $\\mathcal{A}$ that lie inside $\\mathcal{B}$ or on its boundary are consecutive.\n\n(That is, prove that there exists a line separating those vertices of $\\mathcal{A}$ that lie inside $\\mathcal{B}$ or on its boundary from the other vertices of $\\mathcal{A}$.)\n"
@title "ISL 2017 G6"
# Two overlapping regular polygons

# Two regular heptagons.
U = (-1.5, 0) [hidden]
V = (2, 1) [hidden]
A_1 = (-1, 4)
A_2 = rotate(A_1, U, 360/7)
A_3 = rotate(A_1, U, 720/7)
A_4 = rotate(A_1, U, 1080/7)
A_5 = rotate(A_1, U, 1440/7)
A_6 = rotate(A_1, U, 1800/7)
A_7 = rotate(A_1, U, 2160/7)
a = polygon(A_1, A_2, A_3, A_4, A_5, A_6, A_7) [color=blue]
B_1 = (6.3, 1.8)
B_2 = rotate(B_1, V, 360/7)
B_3 = rotate(B_1, V, 720/7)
B_4 = rotate(B_1, V, 1080/7)
B_5 = rotate(B_1, V, 1440/7)
B_6 = rotate(B_1, V, 1800/7)
B_7 = rotate(B_1, V, 2160/7)
b = polygon(B_1, B_2, B_3, B_4, B_5, B_6, B_7) [color=teal]
