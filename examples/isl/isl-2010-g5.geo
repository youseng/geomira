@version 2
@writeup "## ISL 2010 G5\n\nLet $ABCDE$ be a convex pentagon such that $BC\\parallel AE$, $AB=BC+AE$, and $\\angle ABC=\\angle CDE$. Let $M$ be the midpoint of $CE$, and let $O$ be the circumcenter of triangle $BCD$. Given that $\\angle DMO=90^\\circ$, prove that $2\\angle BDA=\\angle CDE$.\n"
@title "ISL 2010 G5"
# A pentagon with parallel sides and a right angle

A = (0, 0)
E = (3, 0)
B = rotate((8, 0), A, 70)
C = translate(B, A, homothety(E, A, (dist(A, B)-dist(A, E))/dist(A, E)))
M = midpoint(C, E)
# D is a numerical placement. Recheck after dragging.
# Move D such that angle(A, B, C) = angle(C, D, E) and angle(D, M, O) = 90
D = (8.70119457356614, 4.12121612918193)
q = polygon(A, B, C, D, E)
O = circumcenter(B, C, D)
s_1 = segment(C, E) [color=teal]
s_2 = segment(D, M) [color=teal]
s_3 = segment(M, O) [color=teal]
s_4 = segment(B, D) [color=blue]
s_5 = segment(A, D) [color=blue]

claim ∠BDA = ∠(C, D, incenter(C, D, E))
