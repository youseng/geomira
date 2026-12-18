@version 2
@writeup "## ISL 2009 G5\n\nLet $P$ be a polygon that is convex and symmetric to some point $O$.\n\nProve that for some parallelogram $R$ satisfying $P\\subset R$ we have $\\frac{|R|}{|P|}\\le\\sqrt{2}$ where $|R|$ and $|P|$ denote the area of the sets $R$ and $P$, respectively.\n"
@title "ISL 2009 G5"
# A centrally symmetric polygon in a parallelogram

O = (0, 0)
A = (-4, -2)
B = (-1.5, -3)
C = (3, -2)
D = reflect(A, O)
E = reflect(B, O)
F = reflect(C, O)
P = polygon(A, B, C, D, E, F) [color=blue]
U = (-4.4, -3.1)
V = (3.2, -3.1)
W = reflect(U, O)
X = reflect(V, O)
R = polygon(U, V, W, X) [color=teal]
