@version 2
@writeup "## Iran TST 2017 P14\n\nSuppose that $P$ is a point in the interior of quadrilateral $ABCD$ such that $$\\angle BPC=2\\angle BAC,\\qquad \\angle PCA=\\angle PAD,\\qquad \\angle PDA=\\angle PAC.$$\n\nProve that $$\\angle PBD=\\left|\\angle PCA-\\angle BCA\\right|.$$\n"
@title "Iran TST 2017 P14"
# An interior point and three angle conditions
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Keep ABCD convex, P strictly inside and the prescribed double angle at P.

# Test 3, day 1, problem 2.

# 2017 Team Selection Test, p. 16.

A = (-8, 7.5)
B = (-4, 0)
C = (4, 0)
O = circumcenter(A, B, C) [hidden]
P = on(circumcircle(B, C, O), 126)
D = spiral(A, P, C, P, A)
abcd = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=purple]
ap = segment(A, P) [color=teal]
dp = segment(D, P) [color=teal]
bp = segment(B, P) [color=blue]
cp = segment(C, P) [color=blue]
