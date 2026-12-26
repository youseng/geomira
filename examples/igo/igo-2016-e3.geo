@version 2
@writeup "## IGO 2016 Elementary P3\n\nSuppose that $ABCD$ is a convex quadrilateral with no parallel sides. Make a parallelogram on each two consecutive sides. Show that among these $4$ new points, there is only one point inside the quadrilateral $ABCD$.\n"
@title "IGO 2016 Elementary P3"
# Four parallelograms on pairs of consecutive sides

A = (-4, 4)
B = (3, 4)
C = (3, 1)
D = (-1.4, -0.3)
q = polygon(A, B, C, D) [color=blue, width=2]
P = translate(A, B, C)
Q = translate(B, C, D)
R = translate(C, D, A)
S = translate(D, A, B)
s_1 = segment(A, P) [color=teal]
s_2 = segment(C, P) [color=teal]
s_3 = segment(B, Q) [color=purple]
s_4 = segment(D, Q) [color=purple]
s_5 = segment(C, R) [color=teal]
s_6 = segment(A, R) [color=teal]
s_7 = segment(D, S) [color=purple]
s_8 = segment(B, S) [color=purple]
