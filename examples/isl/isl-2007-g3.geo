@version 2
@writeup "## ISL 2007 G3\n\nThe diagonals of a trapezoid $ABCD$ intersect at point $P$. Point $Q$ lies between the parallel lines $BC$ and $AD$ such that $\\angle AQD=\\angle CQB$, and line $CD$ separates points $P$ and $Q$.\n\nProve that $\\angle BQP=\\angle DAQ$.\n"
@title "ISL 2007 G3"
# An exterior point between the parallel sides

A = (-3, 4)
B = (-4, 0)
C = (2, 0)
D = on(parallel(A, line(B, C)), 26/37)
q = polygon(A, B, C, D)
P = intersect(line(A, C), line(B, D))
s_1 = segment(A, C) [color=gray]
s_2 = segment(B, D) [color=gray]
# Q starts at an exact position. Recheck the conditions after dragging.
# After a new snap, rounding can make the exact claim read False.
# Move Q such that angle(A, Q, D) = angle(C, Q, B)
Q = (24/5, 7/5)
s_3 = segment(Q, A) [color=teal]
s_4 = segment(Q, D) [color=teal]
s_5 = segment(Q, B) [color=teal]
s_6 = segment(Q, C) [color=teal]
s_7 = segment(Q, P) [color=purple]

claim ∠BQP = ∠DAQ
