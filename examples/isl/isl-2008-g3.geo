@version 2
@writeup "## ISL 2008 G3\n\nLet $ABCD$ be a convex quadrilateral and let $P$ and $Q$ be points in $ABCD$ such that $PQDA$ and $QPBC$ are cyclic quadrilaterals. Suppose that there exists a point $E$ on the line segment $PQ$ such that $\\angle PAE=\\angle QDE$ and $\\angle PBE=\\angle QCE$.\n\nShow that the quadrilateral $ABCD$ is cyclic.\n"
@title "ISL 2008 G3"
# Two cyclic quadrilaterals sharing an interior segment

P = (-2, 0)
Q = (2, 0)
E = on(segment(P, Q), 0.56)
A = (-3, 4)
B = (-3.5, -3)
u = circumcircle(P, Q, A) [color=blue]
v = circumcircle(Q, P, B) [color=teal]
# The orders PQDA and QPBC put D on the arc through A and C on the arc through B.
D on arc(P, A, Q) such that angle QDE = angle PAE, closest to Q
C on arc(Q, B, P) such that angle QCE = angle PBE, closest to Q
q = polygon(A, B, C, D)
s_1 = segment(A, P) [color=gray]
s_2 = segment(D, Q) [color=gray]
s_3 = segment(B, P) [color=gray]
s_4 = segment(C, Q) [color=gray]
s_5 = segment(P, Q) [color=gray]
s_6 = segment(A, E) [color=purple]
s_7 = segment(D, E) [color=purple]
s_8 = segment(B, E) [color=purple]
s_9 = segment(C, E) [color=purple]

claim ABCD cyclic
