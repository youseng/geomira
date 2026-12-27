@version 2
@writeup "## ISL 2008 G6\n\nThere is given a convex quadrilateral $ABCD$.\n\nProve that there exists a point $P$ inside the quadrilateral such that $\\angle PAB+\\angle PDC$ $=\\angle PBC+\\angle PAD$ $=\\angle PCD+\\angle PBA$ $=\\angle PDA+\\angle PCB=90^\\circ$ if and only if the diagonals $AC$ and $BD$ are perpendicular.\n"
@title "ISL 2008 G6"
# Intersection trial
# Keep ABCD convex with P inside. Compare all four sums with the diagonal test.

A = (-4, 0)
B = (0, -3)
C = (3, 0)
D = (0, 6)
q = polygon(A, B, C, D)
# Keep ABCD free and convex. The first two sums determine two circles through A.
# Use their other intersection as a candidate and test all five conditions below.
# The final two sums should track perpendicularity. A false individual flag after
# moving a diagonal is compatible with the stated equivalence. Require P interior.
r = spiral(line(D, A), D, C, A, B) [hidden]
s = spiral(line(B, A), B, C, A, D) [hidden]
U = intersect(r, perp_bisector(A, D)) [hidden]
V = intersect(s, perp_bisector(A, B)) [hidden]
P = intersect(circle(U, A), circle(V, A), other(A))
R = intersect(line(A, C), line(B, D)) [hidden]
s_1 = segment(P, A) [color=teal]
s_2 = segment(P, B) [color=teal]
s_3 = segment(P, C) [color=teal]
s_4 = segment(P, D) [color=teal]
s_5 = segment(A, C) [color=gray, dash=dashed]
s_6 = segment(B, D) [color=gray, dash=dashed]

claim ∠PAB + ∠PDC = 90°
claim ∠PBC + ∠PAD = 90°
claim ∠PCD + ∠PBA = 90°
claim ∠PDA + ∠PCB = 90°
claim ∠ARB = 90°
