@version 2
@writeup "## ISL 2006 G3\n\nLet $ABCDE$ be a convex pentagon such that $\\angle BAC=\\angle CAD=\\angle DAE$ and $\\angle ABC=\\angle ACD=\\angle ADE$. The diagonals $BD$ and $CE$ meet at $P$.\n\nProve that the line $AP$ bisects the side $CD$.\n"
@title "ISL 2006 G3"
# Three equal angles at a pentagon vertex

A = (0, 0)
B = (5, 0)
C = (5, 3)
D = spiral(C, A, B, A, C)
E = spiral(D, A, B, A, C)
q = polygon(A, B, C, D, E)
s_1 = segment(A, C) [color=gray]
s_2 = segment(A, D) [color=gray]
P = intersect(line(B, D), line(C, E))
s_3 = segment(B, D) [color=teal]
s_4 = segment(C, E) [color=teal]
m = line(A, P) [color=purple]

claim on(midpoint(C, D), AP)
